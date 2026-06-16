const parent = document.querySelector(".parent_block");
const child = parent.querySelector(".child_block");

let i = 0;
let t = 0;
let r = 0;
let d = 0;

// const moveBlock = () => {
//   if (i < 448) {
//     i++;
//     child.style.left = i + "px";
//     requestAnimationFrame(() => moveBlock());
//   } else if (t < 448) {
//     t++;
//     child.style.top = t + "px";
//     requestAnimationFrame(() => moveBlock());
//   } else if (r < 448) {
//     r++;
//     child.style.left = 448 - r + "px";
//     requestAnimationFrame(() => moveBlock());
//   } else if (d < 448) {
//     d++;
//     child.style.top = 448 - d + "px";
//     requestAnimationFrame(() => moveBlock());
//   }
// };

const offsetWidth = parent.clientWidth - child.clientWidth;
const offsetHeight = parent.clientHeight - child.clientHeight;

const moveBlock = () => {
  if (i < offsetWidth) {
    i++;
    child.style.left = i + "px";
    requestAnimationFrame(() => moveBlock());
  } else if (t < offsetHeight) {
    t++;
    child.style.top = t + "px";
    requestAnimationFrame(() => moveBlock());
  } else if (r < offsetWidth) {
    r++;
    child.style.left = offsetWidth - r + "px";
    requestAnimationFrame(() => moveBlock());
  } else if (d < offsetHeight) {
    d++;
    child.style.top = offsetHeight - d + "px";
    requestAnimationFrame(() => moveBlock());
  }
};
moveBlock();

const startBtn = document.querySelector("#start");
const stopBtn = document.querySelector("#stop");
const resetBtn = document.querySelector("#reset");
const second = document.querySelector("#seconds");

let interval = null;
let sec = 0;

const time = () => {
  second.innerText = sec;
};

startBtn.addEventListener("click", () => {
  if (interval) return null;
  interval = setInterval(() => {
    sec++;
    time();
  }, 1000);

  stopBtn.addEventListener("click", () => {
    clearInterval(interval);
    interval = null;
  });

  resetBtn.addEventListener("click", () => {
    if (interval !== null) {
      clearInterval(interval);
      interval = null;
    }
    sec = 0;
    time();
  });
});

const gmailInput = document.querySelector("#gmail_input");
const gmailBtn = document.querySelector("#gmail_button");
const gmailResult = document.querySelector("#gmail_result");

const pattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

let proverka = (email) => {
  return pattern.test(email);
};

gmailBtn.addEventListener("click", () => {
  let email = gmailInput.value;
  if (email === "") {
    gmailResult.innerText = "Пожалуйста, введите email";
    return;
  }

  if (proverka(email)) {
    gmailResult.innerText = "Email введен верно";
    gmailResult.style.color = "green";
  } else {
    gmailResult.innerText = "Email введен неверно";
    gmailResult.style.color = "red";
  }
});
const biograf = () => {
  const reqestBio = new XMLHttpRequest();
  reqestBio.open("GET", "../data/bio.json");
  reqestBio.setRequestHeader("Contend-type", "bio-json");
  reqestBio.send();
  reqestBio.onload = () => {
    const bioText = JSON.parse(reqestBio.response);
    console.log(bioText);
  };
};
setTimeout(() => {
  biograf();
}, 1000);

const caharacters_list = document.querySelector(".characters-list");

const DEFOULD_PHOTO =
  "https://th.bing.com/th?q=Default+User+Logo&w=120&h=120&c=1&rs=1&qlt=70&r=0&o=7&cb=1&dpr=1.3&pid=InlineBlock&rm=3&mkt=en-WW&cc=KG&setlang=ru&adlt=moderate&t=1&mw=247";

const caharacters_card = () => {
  const reqestList = new XMLHttpRequest();
  reqestList.open("GET", "../data/characters.json");
  reqestList.setRequestHeader("Contend-type", "application-json");
  reqestList.send();
  reqestList.onload = () => {
    const caharactersText = JSON.parse(reqestList.response);

    caharactersText.forEach((el, i) => {
      const charactersCardDiv = document.createElement("div");
      charactersCardDiv.setAttribute("class", "card");
      charactersCardDiv.innerHTML = `
      <div class = 'photo-characters'>
      <img src = '${caharactersText[i].photo ?? DEFOULD_PHOTO}' alt = ''>
      </div>
      <p>${caharactersText[i].name}</p>
      <p>${caharactersText[i].age}</p>
      `;

      caharacters_list.appendChild(charactersCardDiv);
    });
  };
};
setTimeout(() => {
  caharacters_card();
}, 1000);
