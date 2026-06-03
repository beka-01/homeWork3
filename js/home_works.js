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

  if(proverka(email)) {
    gmailResult.innerText = "Email введен верно";
    gmailResult.style.color = "green";
  } else {
    gmailResult.innerText = "Email введен неверно";
    gmailResult.style.color = "red";    
  }


});
