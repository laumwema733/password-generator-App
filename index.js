const characters = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "~",
  "`",
  "!",
  "@",
  "#",
  "$",
  "%",
  "^",
  "&",
  "*",
  "(",
  ")",
  "_",
  "-",
  "+",
  "=",
  "{",
  "[",
  "}",
  "]",
  ",",
  "|",
  ":",
  ";",
  "<",
  ">",
  ".",
  "?",
  "/",
];
const btnGenerator = document.getElementById("btn--el");
const passwordFields = document.querySelectorAll(".password");
const clearBtn = document.querySelector(".btn-clear");
letisExisting = false;
let length = 15;

const numbers = characters.filter((c) => Number(c));

function passwordGenerator(chars) {
  let randomPassword = "";
  for (let i = 0; i < length; i++) {
    randomPassword += chars.at(Math.floor(Math.random() * chars.length));
  }

  return randomPassword;
}

btnGenerator.addEventListener("click", () => {
  passwordFields.forEach(
    (el) => (el.textContent = passwordGenerator(characters))
  );
  isExisting = true;

  isExisting && clearBtn.classList.remove("hidden");
});

// Source - https://stackoverflow.com/a/75721119
// Posted by Abdulla Patva
// Retrieved 2025-12-11, License - CC BY-SA 4.0

// document.addEventListener("click", function (event) {
//   if (event.target.tagName === "SPAN") {
//     let copyText = event.target.textContent;
//     navigator.clipboard.writeText(copyText);
//   }
// });

passwordFields.forEach((el) =>
  el.addEventListener("click", () => {
    if (!el.textContent) return;
    navigator.clipboard.writeText(el.textContent);
    alert("copied");
  })
);

clearBtn.addEventListener("click", () => {
  passwordFields.forEach((el) => {
    if (el.textContent) {
      el.textContent = "";
      isExisting = false;
      clearBtn.classList.add("hidden");
    }
  });
});
