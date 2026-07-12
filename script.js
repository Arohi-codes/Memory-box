// =======================================
// LOVE QUANTUM V10
// SCRIPT.JS - PART 1
// =======================================

// ===========================
// Screens
// ===========================

const screens = document.querySelectorAll(".screen");

let currentScreen = 0;

function showScreen(index){

    screens[currentScreen].classList.remove("active");

    currentScreen = index;

    screens[currentScreen].classList.add("active");

}



// ===========================
// Buttons
// ===========================

const startBtn = document.getElementById("startBtn");

const promiseBtn = document.getElementById("promiseBtn");

const maybeBtn = document.getElementById("maybeBtn");

const giftBtn = document.getElementById("giftBtn");

const continue1 = document.getElementById("continue1");



// ===========================
// Screen 1
// ===========================

startBtn.addEventListener("click",function(){

    showScreen(1);

});



// ===========================
// Screen 2
// ===========================

promiseBtn.addEventListener("click",function(){

    showScreen(2);

});



maybeBtn.addEventListener("mouseover",function(){

    maybeBtn.innerHTML="Pleaseee 🥺";

});



maybeBtn.addEventListener("click",function(){

    maybeBtn.innerHTML="You have no choice 😂";

});



// ===========================
// Screen 3
// ===========================

giftBtn.addEventListener("click",function(){

    giftBtn.innerHTML="🎉 Opened!";

    setTimeout(function(){

        showScreen(3);

    },1200);

});



// ===========================
// Screen 4
// ===========================

continue1.addEventListener("click",function(){

    showScreen(4);

    startHeartGame();

});



// ===========================
// HEART GAME
// ===========================

let hearts=document.querySelectorAll(".heart");

let heartCounter=document.getElementById("heartCounter");

let collected=0;

hearts.forEach(function(heart){

    heart.style.left=Math.random()*85+"%";

    heart.style.top=Math.random()*70+"%";

    heart.addEventListener("click",function(){

        if(heart.style.display!="none"){

            heart.style.display="none";

            collected++;

            heartCounter.innerHTML=

            "Hearts Collected : "+collected+" / 5";

        }

        if(collected==5){

            setTimeout(function(){

                showScreen(5);

            },1000);

        }

    });

});



// ===========================
// Random Heart Movement
// ===========================

function startHeartGame(){

    hearts.forEach(function(heart){

        setInterval(function(){

            heart.style.left=Math.random()*85+"%";

            heart.style.top=Math.random()*70+"%";

        },1800);

    });

}

// =======================================
// LOVE QUANTUM V10
// SCRIPT.JS - PART 2
// =======================================

// ===========================
// Buttons
// ===========================

const continue2 = document.getElementById("continue2");
const continue3 = document.getElementById("continue3");
const letterBtn = document.getElementById("letterBtn");

// ===========================
// Balloon Game 
// ===========================

let balloons = document.querySelectorAll(".balloon");

let balloonCounter =
document.getElementById("balloonCounter");

let popped = 0;


balloons.forEach(function(balloon){

    balloon.addEventListener("click", function(){

        if(balloon.classList.contains("popped")){
            return;
        }


        balloon.classList.add("popped");

        balloon.innerHTML = "💥";

        popped++;


        balloonCounter.innerHTML =
        "Balloons Popped : " + popped + " / 5";



        if(popped === 5){

            showPopup("🎈 Balloon Master Unlocked!");


            setTimeout(function(){

                showScreen(6);

            },1500);

        }

    });

});

// ===========================
// Achievement Continue
// ===========================

continue2.addEventListener("click",function(){

    showScreen(7);

});



// ===========================
// Lucky Gift
// ===========================

const gifts =
document.querySelectorAll(".gift");

const giftResult =
document.getElementById("giftResult");

let luckyGift =
Math.floor(Math.random()*3);

gifts.forEach(function(gift,index){

    gift.addEventListener("click",function(){

        if(index==luckyGift){

            gift.innerHTML="💖";

            giftResult.innerHTML=

            "🎉 Congratulations!<br>You found the lucky gift! ❤️";

        }

        else{

            gift.innerHTML="😂";

            giftResult.innerHTML=

            "Oops! Wrong gift 😂";

        }

        gifts.forEach(function(btn){

            btn.disabled=true;

        });

        setTimeout(function(){

            showScreen(8);

        },1800);

    });

});



// ===========================
// Letter
// ===========================

letterBtn.addEventListener("click",function(){

    showScreen(9);

});



// ===========================
// Continue
// ===========================

continue3.addEventListener("click",function(){

    showScreen(10);

});



// ===========================
// Popup Function
// ===========================

function showPopup(text){

    let popup =
    document.createElement("div");

    popup.className="popup";

    popup.innerHTML=text;

    document.body.appendChild(popup);

    setTimeout(function(){

        popup.remove();

    },2200);

}



// ===========================
// Achievement Popup
// ===========================

setTimeout(function(){

    showPopup("🏆 Welcome to Love Quantum ❤️");

},1000);

// =======================================
// LOVE QUANTUM V10
// SCRIPT.JS - PART 3
// =======================================

// ===========================
// Screen 11 - Find The Cat
// ===========================

const catBoxes = document.querySelectorAll(".catBox");
const catResult = document.getElementById("catResult");

const hiddenCat = Math.floor(Math.random() * catBoxes.length);

catBoxes.forEach(function(box, index){

    box.addEventListener("click", function(){

        catBoxes.forEach(function(btn){

            btn.disabled = true;

        });

        if(index === hiddenCat){

            box.innerHTML = "🐱";

            catResult.innerHTML =
            "🎉 Meow!! You found the hidden cat! ❤️";

            showPopup("🏆 Achievement Unlocked : Cat Finder");

        }

        else{

            box.innerHTML = "❌";

            catBoxes[hiddenCat].innerHTML = "🐱";

            catResult.innerHTML =
            "Oops 😂 The cat was hiding here!";

        }

        setTimeout(function(){

            showScreen(11);

        },2500);

    });

});



// ===========================
// Screen 12 - Lucky Wheel
// ===========================

const spinBtn = document.getElementById("spinBtn");
const spinResult = document.getElementById("spinResult");

const rewards = [

    "❤️ +100 Love",
    "🌸 +50 Happiness",
    "😂 Unlimited Smiles",
    "🐱 Cute Human Award",
    "✨ Lucky Day",
    "🎁 Mystery Gift"

];

spinBtn.addEventListener("click", function(){

    spinBtn.disabled = true;

    spinBtn.innerHTML = "🎡 Spinning...";

    setTimeout(function(){

        const reward =
        rewards[Math.floor(Math.random()*rewards.length)];

        spinResult.innerHTML = reward;

        showPopup(reward);

        setTimeout(function(){

            showScreen(12);

        },2200);

    },2000);

});



// ===========================
// Screen 13 - Puzzle
// ===========================

const puzzlePieces =
document.querySelectorAll(".piece");

const checkPuzzle =
document.getElementById("checkPuzzle");

const puzzleResult =
document.getElementById("puzzleResult");

let selectedNumbers = [];

puzzlePieces.forEach(function(piece){

    piece.addEventListener("click", function(){

        if(selectedNumbers.length < 4){

            selectedNumbers.push(piece.innerHTML);

            piece.style.background = "#ffb3cf";

            piece.disabled = true;

        }

    });

});

checkPuzzle.addEventListener("click", function(){

    if(selectedNumbers.join("") === "1234"){

        puzzleResult.innerHTML =
        "🎉 Perfect! Puzzle Solved ❤️";

        showPopup("🏆 Puzzle Master");

    }

    else{

        puzzleResult.innerHTML =
        "😂 Nice Try!";

    }

    setTimeout(function(){

        showScreen(13);

    },2200);

});



// ===========================
// Screen 14
// ===========================

const continue4 =
document.getElementById("continue4");

continue4.addEventListener("click", function(){

    showScreen(14);

});



// ===========================
// Screen 15
// ===========================

const continue5 =
document.getElementById("continue5");

continue5.addEventListener("click", function(){

    showScreen(15);

});

// =======================================
// LOVE QUANTUM V10
// SCRIPT.JS - PART 4 (FIXED FINAL)
// =======================================


// ===========================
// Screen 16
// ===========================

const questionBtn = document.getElementById("questionBtn");

questionBtn.addEventListener("click", function(){

    showScreen(16);

});




// ===========================
// Screen 17 - Love Question
// ===========================

const yesBtn = document.getElementById("yesBtn");

const noBtn = document.getElementById("noBtn");


let noMessages = [

    "Really? 🥺",

    "Think again 😂",

    "Nice Try 😏",

    "Catch Me First ❤️",

    "Too Slow 🏃",

    "Impossible 😂",

    "Still Trying? 🤭",

    "Nope 😆"

];


let noCount = 0;



// NO Button Escape

function moveNoButton(){

    let x =
    Math.random() * (window.innerWidth - 200);

    let y =
    Math.random() * (window.innerHeight - 120);


    noBtn.style.position = "fixed";

    noBtn.style.left = x + "px";

    noBtn.style.top = y + "px";

}



noBtn.addEventListener("mouseover", function(){

    moveNoButton();


    noBtn.innerHTML =
    noMessages[noCount % noMessages.length];


    noCount++;

});



noBtn.addEventListener("touchstart", function(e){

    e.preventDefault();

    moveNoButton();

});




// YES Button

yesBtn.addEventListener("click", function(){

    createConfetti();

    createHeartBurst();


    showPopup("❤️ YAYYYYY!! ❤️");


    setTimeout(function(){

        showScreen(17);

    },2000);


});





// ===========================
// Screen 18 - Celebrate
// ===========================


const celebrateBtn =
document.getElementById("celebrateBtn");



celebrateBtn.addEventListener("click", function(){


    createConfetti();

    createHeartBurst();


    showPopup("🎊 Celebration Started ❤️");


    setTimeout(function(){

        showScreen(18);

    },1500);


});





// ===========================
// Screen 19 - Final Surprise
// ===========================


const finishBtn =
document.getElementById("finishBtn");



finishBtn.addEventListener("click", function(){


    createConfetti();


    showPopup("✨ One Last Surprise ❤️");


    setTimeout(function(){

        showScreen(19);

    },1800);


});





// ===========================
// Screen 20 - Restart
// ===========================


const restartBtn =
document.getElementById("restartBtn");



restartBtn.addEventListener("click", function(){


    location.reload();


});





// ===========================
// Confetti Effect
// ===========================


function createConfetti(){


    for(let i=0;i<80;i++){


        let confetti =
        document.createElement("div");


        confetti.className =
        "confetti";


        confetti.style.left =
        Math.random()*100 + "%";


        confetti.style.top =
        "-20px";


        confetti.style.background =
        "hsl("+
        (Math.random()*360)+
        ",100%,70%)";



        confetti.style.animationDuration =
        (Math.random()*3+2)+"s";



        document.body.appendChild(confetti);



        setTimeout(function(){

            confetti.remove();

        },5000);


    }


}





// ===========================
// Heart Burst Effect
// ===========================


function createHeartBurst(){


    for(let i=0;i<35;i++){


        let heart =
        document.createElement("div");


        heart.className =
        "burstHeart";


        heart.innerHTML =
        "❤️";



        heart.style.left =
        window.innerWidth/2+"px";


        heart.style.top =
        window.innerHeight/2+"px";



        heart.style.transform =
        "translate("+

        ((Math.random()*400)-200)

        +"px,"+

        ((Math.random()*400)-200)

        +"px)";



        document.body.appendChild(heart);



        setTimeout(function(){

            heart.remove();

        },2000);


    }


}





// ===========================
// Secret Cat 🐱
// ===========================


setTimeout(function(){


    let cat =
    document.createElement("div");


    cat.className =
    "secretCat";


    cat.innerHTML =
    "🐱";



    document.body.appendChild(cat);



    setTimeout(function(){

        cat.classList.add("show");

    },1000);



    cat.addEventListener("click",function(){


        showPopup(
        "🐱 Secret Achievement Unlocked!"
        );


        cat.remove();


    });



},15000);





// ===========================
// Mouse Sparkles ✨
// ===========================


document.addEventListener("mousemove",function(e){


    if(Math.random()>0.8){


        let sparkle =
        document.createElement("div");



        sparkle.className =
        "sparkle";



        sparkle.innerHTML =
        "✨";



        sparkle.style.left =
        e.pageX+"px";


        sparkle.style.top =
        e.pageY+"px";



        document.body.appendChild(sparkle);



        setTimeout(function(){

            sparkle.remove();

        },1200);


    }


});





// ===========================
// Keyboard Secret 😈
// ===========================


document.addEventListener("keydown",function(e){


    if(e.key==="L" || e.key==="l"){


        showPopup(
        "😎 Developer Secret Found!"
        );


    }


});





// ===========================
// Welcome Popup
// ===========================


showPopup(
"💖 Welcome To Love Quantum 💖"
);