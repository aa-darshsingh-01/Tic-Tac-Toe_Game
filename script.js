let box = document.querySelectorAll(".box"); // returns a nodeList and we can use forEach() loop 

let playerX = true;
let count = 0;

let resetBtn = document.querySelector(".reset-btn");
let newGameBtn = document.querySelector(".new-game-btn");
let win = document.querySelector(".win");

resetBtn.addEventListener("click", () => {
    box.forEach((btn) => {
        btn.innerText = "";
        btn.disabled = false;
    });
    count = 0;
    playerX = true;
});

newGameBtn.addEventListener("click", () => {
    box.forEach((btn) => {
        btn.style.cursor = "pointer";
        btn.innerText = "";
        btn.disabled = false;
        btn.classList.remove("win-box");
    });
    count = 0;
    playerX = true;
    win.innerText = "";
    resetBtn.style.visibility = "visible";
    newGameBtn.style.visibility = "hidden";
    win.style.visibility = "hidden";
});

box.forEach((btn) => {
    btn.addEventListener("click", () => {
        if(playerX){
            btn.innerText = "X";
            playerX = false;
            btn.disabled = true;
            check();
        }
        else{
            btn.innerText = "O";
            playerX = true;
            btn.disabled = true;
            check();
        }
    })
});

let arr = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], 
    [0, 3, 6], [1, 4, 7], [2, 5, 8], 
    [0, 4, 8], [2, 4, 6]
];

const check = () => {
    let isWinner = false;
    arr.forEach((posn) => {
        let firstVal = box[posn[0]].innerText;
        let secVal = box[posn[1]].innerText;
        let thirdVal = box[posn[2]].innerText;

        if(firstVal !== "" && secVal !== "" && thirdVal !== ""){
            if(firstVal === secVal && secVal === thirdVal){
                isWinner = true;
                let winner = firstVal;
                console.log(winner);
                finalWinner(winner);
                box[posn[0]].classList.add("win-box");
                box[posn[1]].classList.add("win-box");
                box[posn[2]].classList.add("win-box");
            }
        }
    });
    count++;
    if(count === 9 && !isWinner){
        draw();
    }
}

const finalWinner = (winner) => {
    win.innerText = `Yay, '${winner}' won`;
    win.style.visibility = "visible";
    box.forEach((btn) => {
        btn.disabled = true;
        btn.style.cursor = "default";
    });
    resetBtn.style.visibility = "hidden";
    newGameBtn.style.visibility = "visible";
}

const draw = () => {
    win.innerHTML = `<p>It's a Draw !</p>`; 
    win.style.visibility = "visible";
    resetBtn.style.visibility = "hidden";
    newGameBtn.style.visibility = "visible";
    box.forEach((btn) => {
        btn.style.cursor = "default";
    });
}