let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset");

let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let turnO = true;

const showWinner = (winner) =>{
    msg.innerText = winner + " wins the game!";
    msgContainer.classList.remove("hide");
};

const winpatterns= [ 
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6] 
];

boxes.forEach((box)=>{
    box.addEventListener("click", () =>{
        console.log("box was clicked");
        if(turnO){
            box.innerText="O";
            turnO = false;
        }
        else{
            box.innerText="X";
            turnO = true;
        }
    box.disabled = true;
    checkWinner();
    });
    
});

const disableBtns = () =>{
    boxes.forEach((box) => {
        box.disabled = true;
    });
};

const enableBtns = () =>{
    boxes.forEach((box) => {
        box.disabled = false;
    });
};

checkWinner = () =>{
    for(let pattern of winpatterns){
        let posVal1 = boxes[pattern[0]].innerText;
        let posVal2 = boxes[pattern[1]].innerText;
        let posVal3 = boxes[pattern[2]].innerText; 

        if(posVal1 !== "" && posVal1 === posVal2 && posVal2 === posVal3){
            console.log(posVal1 + " wins the game");
            disableBtns();
            showWinner(posVal1);

        }
    }
};


const resetGame = () => {

    turnO = true;
    boxes.forEach((box) => {
        box.innerText = "";
    });
    enableBtns();
    msgContainer.classList.add("hide");
};

resetBtn.addEventListener("click", resetGame);
newGameBtn.addEventListener("click", resetGame);




