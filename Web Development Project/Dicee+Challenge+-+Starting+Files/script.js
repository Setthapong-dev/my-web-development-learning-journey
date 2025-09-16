let diseIm1 = document.querySelector(".img1");
let diseIm2 = document.querySelector(".img2");
let title = document.querySelector("h1");

let randomNum1 = Math.random()*6;
let randomNum2 = Math.random()*6;

let randomDise1 = Math.floor(randomNum1) +1;
let randomDise2 = Math.floor(randomNum2) +1;


  if(randomDise1===1){
    diseIm1.setAttribute("src", "./images/dice1.png");
  }else if(randomDise1===2){
    diseIm1.setAttribute("src", "./images/dice2.png");
  }else if(randomDise1===3){
    diseIm1.setAttribute("src", "./images/dice3.png");
  }else if(randomDise1===4){
    diseIm1.setAttribute("src", "./images/dice4.png");
  }else if(randomDise1===5){
    diseIm1.setAttribute("src", "./images/dice5.png");
  }else if(randomDise1===6){
    diseIm1.setAttribute("src", "./images/dice6.png");
  }
    if(randomDise2===1){
    diseIm2.setAttribute("src", "./images/dice1.png");
  }else if(randomDise2===2){
    diseIm2.setAttribute("src", "./images/dice2.png");
  }else if(randomDise2===3){
    diseIm2.setAttribute("src", "./images/dice3.png");
  }else if(randomDise2===4){
    diseIm2.setAttribute("src", "./images/dice4.png");
  }else if(randomDise2===5){
    diseIm2.setAttribute("src", "./images/dice5.png");
  }else if(randomDise2===6){
    diseIm2.setAttribute("src", "./images/dice6.png");
  }
  if(randomDise1===randomDise2){
    title.innerHTML="DRAW";
  }else if(randomDise1>randomDise2){
    title.innerHTML="PLAYER 1 Win";
  }else if(randomDise1<randomDise2){
    title.innerHTML="PLAYER 2 Win";
  }

  console.log(randomDise1);
  console.log(randomDise2);

