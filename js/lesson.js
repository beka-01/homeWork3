const tabsParent = document.querySelector(".tab_content_items");
const tabBtns = document.querySelectorAll(".tab_content_item");
const tabBlocks = document.querySelectorAll(".tab_content_block");

// const headBlocks = () => {
//   tabBtns.forEach((tab) => {
//     tab.classList.remove("tab_content_item_active");
//   });

//   tabBlocks.forEach((block) => {
//     block.style.display = "none";
//   });
// };

// const showBlock = (index = 0) => {
//   tabBtns[index].classList.add("tab_content_item_active");
//   tabBlocks[index].style.display = "block";
// };
// headBlocks();
// showBlock();
// tabsParent.addEventListener("click", (event) => {
//   if (event.target.tagName.toLowerCase() === "button") {
//     tabBtns.forEach((btn, index) => {
//       if (event.target === btn) {
//         headBlocks();

//         showBlock(index);
//       }
//     });
//   }
// });

// const interval = null;
const sec = 5;
let elemId = 0;
let timer = sec;

const selectTab = (index = 0) => {
  tabBlocks.forEach((block, i) => {
    block.classList.toggle("active", index == i);
  });
  tabBtns.forEach((btn, i) => {
    btn.classList.toggle("active", index === i);
  });
};

tabsParent.addEventListener("click", (event) => {
  const select = event.target.closest(".tab_content_item");
  if (!select) return;

  const selectIndex = [...tabBtns].indexOf(select);
  selectTab(selectIndex);
});

const resetTime = () => {
  timer = sec;
};

const startTimer2 = () => {
  setInterval(() => {
    if (timer > 1) {
      timer--;
    } else if (timer === 1) {
      tabBtns[elemId].classList.remove("active");
      tabBlocks[elemId].classList.remove("active");
      elemId = (elemId + 1) % tabBtns.length;
      tabBtns[elemId].classList.add("active");
      tabBlocks[elemId].classList.add("active");

      resetTime();
    }

    // console.log(timer);
  }, 1000);

  tabBtns.forEach((btn, idx) => {
    btn.onclick = () => {
      tabBtns[elemId].classList.remove("active");
      tabBlocks[elemId].classList.remove("active");
      elemId = idx;
      tabBtns[elemId].classList.add("active");
      tabBlocks[elemId].classList.add("active");
      resetTime();
    };
  });
};

startTimer2();
const modal = document.querySelector(".modal");
const openBtn = document.querySelector("#btn-get");
const closeBtn = document.querySelector(".modal_close");

const lookModal = () => {
  modal.style.display = "block";
  document.body.style.overflow = "hidden";
};

const deletModalList = () => {
  const scrollT = window.scrollY;
  const windowHeight = window.innerHeight;
  const documentHeight = document.documentElement.scrollHeight;

  if (scrollT + windowHeight >= documentHeight - 1) {
    lookModal();
    window.removeEventListener("scroll", deletModalList);
  }
};

window.addEventListener("scroll", deletModalList);

const showModal = () => {
  modal.style.display = "block";
  document.body.style.overflow = "hidden";
};
const closeModal = () => {
  modal.style.display = "none";
  document.body.style.overflow = "";
};

modal.onclick = (event) => {
  if (event.target === modal) {
    closeModal();
  }
};
openBtn.onclick = showModal;
closeBtn.onclick = closeModal;

const secModal = 10;
let secM = secModal;

const intervalModal = () => {
  const setinterModal = setInterval(() => {
    if (secM > 1) {
      secM--;
    } else if (secM === 1) {
      modal.style.display = "block";
      document.body.style.overflow = "hidden";
      clearInterval(setinterModal);
    }
    // console.log(secM);
  }, 1000);
};
intervalModal();

const somInput = document.querySelector("#som");
const usdInput = document.querySelector("#usd");
const eurInput = document.querySelector("#eur");
const errorText = document.querySelector("#error");

// somInput.addEventListener("input", () => {
//   const reqestSom = new XMLHttpRequest();
//   reqestSom.open("GET", "../data/converter.json");
//   reqestSom.setRequestHeader("Contend-type", "application-json");
//   reqestSom.send();
//   reqestSom.onload = () => {
//     const { usd } = JSON.parse(reqestSom.response);
//     usdInput.value = (somInput.value / usd).toFixed(2);
//   };
// });
// usdInput.addEventListener("input", () => {
//   const reqestSom = new XMLHttpRequest();
//   reqestSom.open("GET", "../data/converter.json");
//   reqestSom.setRequestHeader("Contend-type", "application-json");
//   reqestSom.send();
//   reqestSom.onload = () => {
//     const { usd } = JSON.parse(reqestSom.response);
//     somInput.value = (usdInput.value * usd).toFixed(2);
//   };
// });

const converter = (elementConverter, otherElement, eurElement) => {
  elementConverter.addEventListener("input", () => {
    const reqestSom = new XMLHttpRequest();
    reqestSom.open("GET", "../data/converter.json");
    reqestSom.setRequestHeader("Contend-type", "application-json");
    reqestSom.send();
    reqestSom.onload = () => {
      const { usd, eur } = JSON.parse(reqestSom.response);
      if (reqestSom.status >= 200 && reqestSom.status < 300) {
        if (elementConverter.value == "") {
          otherElement.value = "";
          eurElement.value = "";
          return;
        }
        if (elementConverter.id === "som") {
          otherElement.value = (elementConverter.value / usd).toFixed(2);
          eurElement.value = (elementConverter.value / eur).toFixed(2);
        } else if (elementConverter.id === "usd") {
          otherElement.value = (elementConverter.value * (usd / eur)).toFixed(
            2,
          );
          eurElement.value = (elementConverter.value * usd).toFixed(2);
        } else if (elementConverter.id === "eur") {
          eurElement.value = (elementConverter.value * eur).toFixed(2);
          otherElement.value = (elementConverter.value * (eur / usd)).toFixed(
            2,
          );
        }
      } else {
        errorText.style.color = "red";
        errorText.textContent = "Ошибка на серевере!";
      }
    };
  });
};
converter(somInput, usdInput, eurInput);
converter(usdInput, somInput, eurInput);
converter(eurInput, usdInput, somInput);
converter(usdInput, eurInput, somInput);

const cardBtnNext = document.querySelector("#btn-next");
const cardBtnPrev = document.querySelector("#btn-prev");
const cardTodo = document.querySelector(".card");

let cardID = 0;

cardBtnNext.addEventListener("click", () => {
  if (cardID === 200) {
    cardID = 1;
  } else {
    cardID++;
  }
  fetch(`https://jsonplaceholder.typicode.com/todos/${cardID}`)
    .then((response) => response.json())
    .then((data) => {
      const { title, id, completed } = data;
      cardTodo.innerHTML = `
      <p>${id}</p>
      <p>${title}</p>
      <p>${completed}</p>
      `;
      if (completed === true) {
        cardTodo.style.border = "1px solid green";
      } else {
        cardTodo.style.border = "1px solid red";
      }
    });
});
cardBtnPrev.addEventListener("click", () => {
  if (cardID === 0) {
    cardID = 200;
    
  } else {
    cardID--;
  }
  fetch(`https://jsonplaceholder.typicode.com/todos/${cardID}`)
    .then((response) => response.json())
    .then((data) => {
      const { title, id, completed } = data;
      cardTodo.innerHTML = `
      <p>${id}</p>
      <p>${title}</p>
      <p>${completed}</p>
      `;
      if (completed === true) {
        cardTodo.style.border = "1px solid green";
      } else {
        cardTodo.style.border = "1px solid red";
      }
    });
});

