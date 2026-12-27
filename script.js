console.log("my nickname is JJ");
const name = "Jane";
const hobby = "music";
// score += 10;
console.log(`我是${name}, 我有三個興趣，第一個是${hobby}`);
// console.log(name, score);

const title = document.querySelector("#title");
const button = document.querySelector("#myButton");
const input = document.querySelector("#myInput");
console.log(title, button);

title.textContent = "Best Festival Ever";
title.style.color = "pink";

button.addEventListener("click", function() {
    title.textContent = "Button Clicked!";
});

button.addEventListener("mouseover", function() {
    title.style.color = "red";
});

input.addEventListener("input", function() {
    title.textContent = "typing...";
});

input.addEventListener("input", function() {
    if (input.value.length > 0) title.textContent = "typing...";
    else title.textContent = "Best Festival Ever!"
})

const changeThemeButton = document.querySelector("#change-theme");
changeThemeButton.addEventListener("click", function() {
    document.body.classList.toggle("dark");
});
let count = 0;
const countValue= document.querySelector("#count-value");
const incrementButton = document.querySelector("#increment");
incrementButton.addEventListener("click", function() {
    count++;
    countValue.textContent = count;
});
