let gameSeq=[];
let userSeq=[];
let head=document.querySelector("h2");
let body=document.querySelector("body");
let h3=document.querySelector("h3");

let btns=["yellow","green","red","purple"];
let started=false;
let level=0;
let highestScore=0;

document.addEventListener("keydown",function start(){
    if(started==false){
        started=true;
        levelUp()
    }
});

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(()=>{
        btn.classList.remove("flash")
    },250)
}

function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(()=>{
        btn.classList.remove("userflash")
    },250)
}

function levelUp(){
    userSeq=[]
    level++;
    head.innerText=`Level ${level}`;
    let randIdx=Math.floor(Math.random()*4);
    let randColor=btns[randIdx]
    gameSeq.push(randColor);
    let delay=200
    for(let seq of gameSeq){
        let seq1=document.querySelector(`#${seq}`)
        setTimeout(()=>{gameFlash(seq1)},delay)
                delay+=500
    }
}

function checkAns(idx){
    if(userSeq[idx]==gameSeq[idx]){
        if(userSeq.length==gameSeq.length){
            setTimeout(levelUp,1000)
        }
    }else{
        let curLevel=level;
        head.innerText=`Game Over! Your score was: ${level}. Press any key to start.`
        if(curLevel>highestScore){
            highestScore=curLevel;
            h3.innerText=`Highest Score: ${highestScore}`
        }
        body.classList.add("lose");
        setTimeout(()=>{
            body.classList.remove("lose");
        },250)
       reset();
    }
}

function btnPress(){
    btn=this;
    userFlash(btn)

    userColor=btn.getAttribute("id");
    userSeq.push(userColor);
    checkAns(userSeq.length-1);
}

let allBtns=document.querySelectorAll(".btn");
for(butn of allBtns){
    butn.addEventListener("click",btnPress)
}

function reset(){
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0
}