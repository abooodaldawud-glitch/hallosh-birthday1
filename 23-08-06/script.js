// LOADING FIX (هذا أهم إصلاح)
window.addEventListener("load", () => {

setTimeout(() => {

document.getElementById("loading-screen").style.display = "none";
document.getElementById("login-page").classList.add("active");

}, 2000);

});

// PASSWORD
function checkPassword(){
let pass = document.getElementById("password").value;

if(pass === "230806"){
nextPage("welcome-page");
}else{
document.getElementById("error-message").innerText =
"That's not the secret code";
}
}

// NAVIGATION
function nextPage(id){
document.querySelectorAll(".page")
.forEach(p => p.classList.remove("active"));

document.getElementById(id).classList.add("active");

updateProgress();
}

// PROGRESS
let pages = [
"login-page",
"welcome-page",
"question1-page",
"songs-page",
"question2-page",
"gifts-page",
"question3-page",
"letter-page",
"video-page"
];

function updateProgress(){
let active = document.querySelector(".page.active")?.id;
let index = pages.indexOf(active);

let percent = ((index+1)/pages.length)*100;

document.getElementById("progress-bar")
.style.width = percent + "%";
}

// LETTER
function openLetter(){
document.getElementById("letter-content").style.display = "block";
}

// END
function showEnding(){
document.getElementById("final-message").style.display = "block";
}

// HEARTS
setInterval(() => {
let heart = document.createElement("div");
heart.innerHTML = "❤";
heart.classList.add("heart");
heart.style.left = Math.random()*100 + "vw";
document.querySelector(".hearts-container").appendChild(heart);

setTimeout(()=>heart.remove(),6000);
},500);