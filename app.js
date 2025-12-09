let gameSeq=[];
let userSeq=[];
let btns = ["yellow","red","purpel","green"];
let started = false;
let level = 0;
let h2= document.querySelector("h2");
    document.addEventListener("keypress",function(){
    if(started==false){
       console.log("game started");
       started = true;
       levelup();
    }
});
function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function() {
        btn.classList.remove("flash");
    },250);
}

function levelup(){
    userSeq = [];
   level++;
   h2.innerText = `Level ${level}`;
   let randIndex = Math.floor(Math.random()*3);
   let randColor = btns[randIndex];
   let randbtn = document.querySelector(`.${randColor}`);//yaha us color ki class ke through bhej diya
//    yaha color choose kiya color se choose karke button bana  di  fir bhej diya
   gameSeq.push(randColor);
   console.log(gameSeq);
   gameFlash(randbtn);
}


function userFlash(btn){
    btn.classList.add("userGreen");
    setTimeout(function() {
        btn.classList.remove("userGreen");
    },250);
}
function checkAns(index){
    //  console.log("current level:",level);
     //level ki value dono array ki length ban jayegi
     
     if(userSeq[index]==gameSeq[index]){
        // console.log("same value");
        if(userSeq.length==gameSeq.length){
           setTimeout(levelup,1000);
        }
     }
     else{
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function(){
     document.querySelector("body").style.backgroundColor = "white";
        },150);
        h2.innerHTML = `game over! <b>your score was ${level}</b> <br>Press any key to start`;
        reset();
     }
}


function btnPress(){
  let btn = this;
  userFlash(btn);
  userColor = btn.getAttribute("id");//hamare user ne kon se color ka button enter kiya hai

  userSeq.push(userColor);
  checkAns(userSeq.length-1); 
}


let allBtns =document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}

function reset(){
    started=false;
    level=0;
    gameSeq=[];
    userSeq=[];
}