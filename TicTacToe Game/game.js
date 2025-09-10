const boxes = document.querySelectorAll('#cell');
const disText = document.getElementById('dis-text');
let toastCont = document.querySelector(".toast-container");
let popup = document.querySelector('.popup');
let result = document.getElementById('result');
const wonConditions = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
]

let opt = ["","","","","","","","",""];
let currPlayer = "x";

let playingGame = false;

beginGame();

function beginGame() {
    boxes.forEach((box,index) =>{
        box.addEventListener('click', boxClicked);
        box.setAttribute("cellIndex", index);
        box.textContent = "";
    });
        disText.textContent = `${currPlayer}'s Turn!`;
        playingGame =true;
        opt = ["", "", "", "", "", "", "", "", ""];
}
function boxClicked() {
    const boxIndex = parseInt(this.getAttribute("cellIndex"));
    if(opt[boxIndex] != "" || !playingGame){
        let toast = document.createElement("div");
        toast.classList.add("toast");
        toast.innerHTML = `<i class="bi bi-x-circle-fill"></i> It's Already Filled Box`
        toastCont.appendChild(toast);

        setTimeout(()=>{
            toast.remove();
        }, 5000)
        return;
    }
    updateBox(this,boxIndex);
    checkWin();
}

function updateBox(box,index) {
    opt[index] = currPlayer;
    box.textContent = currPlayer;
}

function swapPlayer() {
    currPlayer = (currPlayer == "x") ? "o" : "x";
    disText.textContent = `${currPlayer}'s Turn!`;
}

function checkWin() {
    let roundWon = false;

    for(let i=0; i<wonConditions.length; i++){
        const cond = wonConditions[i];
        let boxA = opt[cond[0]];
        let boxB = opt[cond[1]];
        let boxC = opt[cond[2]];

        if(boxA == "" || boxB == "" || boxC == ""){
            continue;
        }
        if(boxA == boxB && boxB == boxC){
            roundWon = true;
            break;
        }
       }

    if(roundWon){
        result.innerHTML = `${currPlayer}`;
        popup.classList.add('show-popup')
        playingGame = false;
    }
    if(!opt.includes("")){
        disText.innerHTML = 'Match Draw';
        playingGame = false;
    }
    else{
        swapPlayer();
    }   
}

document.getElementById('reset-button').addEventListener('click', beginGame);
function resetGame() {
    let opt = ["","","","","","","","",""];
    let currPlayer = "x";
    let playingGame = true;
}

function clickOk() {
    popup.classList.remove('show-popup');
     opt = ["","","","","","","","",""];
     currPlayer = "x";
     playingGame = true;
}

function clickResult() {
    let rules = document.getElementById('game-rules');
    rules.style.transform = "translate(-120%)"
}

function rules() {
    console.log("rules clicked");
    let rules = document.getElementById('game-rules');
    rules.style.transform = "translate(-5%)";
}