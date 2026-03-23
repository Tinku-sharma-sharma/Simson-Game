let gameSeq = [];
let userSeq = [];

let btns = ["yellow" ,"red","purple","green"];
let start = false;
let level = 0;


let h2 = document.querySelector('h2');

 document.addEventListener('keypress', function () {
    
    if(start == false){
        console.log("game Started");
        start = true;

        levelup();
    }
});

let btnFlash = (btn) => {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    },250);
}

let levelup = () => {
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;

    let random = Math.floor(Math.random()*3);
    let randColor = btns[random];

    let randbtn = document.querySelector(`.${randColor}`)
    // console.log(random);
    // console.log(randColor);
    // console.log(randbtn);
    gameSeq.push(randColor);
    //console.log(gameSeq);
    btnFlash(randbtn);
    
}

function checkAns(idx) {
    console.log(`cur level: ${level}`);
    if (userSeq[idx] === gameSeq[idx]) {
        if(userSeq.length == gameSeq.length) {
            setTimeout(levelup,800);
            
        }
    }else {
        h2.innerHTML = `Game Over! your score was <b>${level}<b> Press any key to satrt.`;
        document.querySelector("h2").style.color = "red";
        // let h3 = doucument.createElement("h3");
        // h3.innerCont
        setTimeout(function () {
            document.querySelector('h2').style.color = "black";
        },1500);
        reset();
    }
}

function btnPress() {
    console.log(this);
    let btn = this;
    btnFlash(btn);
    userColor =btn.getAttribute("id");
    //console.log(userColor);
    userSeq.push(userColor);
    checkAns(userSeq.length-1);

}

let allbtn = document.querySelectorAll('.btn');

for (b of allbtn) {
    b.addEventListener("click",btnPress);
}

function reset() {
    start = false;
    gameSeq = [];
    userSeq = [];
    level = 0;

}