const allButtons = document.querySelectorAll("button");
var crash = new Audio('./sounds/crash.mp3');
var kick_bass = new Audio('./sounds/kick-bass.mp3');
var snare = new Audio('./sounds/snare.mp3');
var tom_1 = new Audio('./sounds/tom-1.mp3');
var tom_2 = new Audio('./sounds/tom-2.mp3');
var tom_3 = new Audio('./sounds/tom-3.mp3');
var tom_4 = new Audio('./sounds/tom-4.mp3');

for (let i = 0; i < allButtons.length; i++) {
  allButtons[i].addEventListener("click", function () {
    var buttonTextContent = this.textContent;
    makeSound(this.textContent);
    buttonAnimation(this.textContent);
  });
}

document.addEventListener("keydown", function (event) {

  makeSound(event.key);
  buttonAnimation(event.key);
});

function makeSound(keyInput) {

  switch (keyInput) {
    case "w":
      crash.play();
      break;
    case "a":
      kick_bass.play();
      break;
    case "s":
      snare.play();
      break;
    case "d":
      tom_1.play();
      break;
    case "j":
      tom_2.play();
      break;
    case "k":
      tom_3.play();
      break;
    case "l":
      tom_4.play();
      break;
  }
}

function buttonAnimation(keyInput) {
  console.log(keyInput);
  var actionEl = document.querySelector("." + keyInput);
  actionEl.classList.add("pressed");
  setTimeout(function () {
    actionEl.classList.remove("pressed");
  }, 100);
}