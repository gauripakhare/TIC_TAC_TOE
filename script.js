let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset");
let newGameBtn = document.querySelector("#new");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turn0 = true; // true for player 1, false for player 2
const winpatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
const resetGame = () => {
  turn0 = true; // Reset turn to player 1
  enableBoxes(); // Enable all boxes
  msgContainer.classList.add("hide"); // Hide the message container
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turn0 === true) {
      box.innerText = "O";
      box.style.color = "#b0413e";
      turn0 = false;
    }
    else {
      box.innerText = "X";
      box.style.color = "blue";
      turn0 = true;
    }
    box.disabled=true
    checkWinner();
  });
});
const disableBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};
const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = ""; // Clear the text in the boxes
    }
};
const showWinner = (winner) => {
    msg.innerText= `Congratulations! Player ${winner} wins!`;
    msgContainer.classList.remove("hide");
};
const showLooser = () => {
    msg.innerText= `It's a draw!`;
    msgContainer.classList.remove("hide");
};

const checkWinner = () => {
    for (let pattern of winpatterns)  {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText; 
        let pos3Val = boxes[pattern[2]].innerText;

        if(pos1Val != "" && pos2Val!= "" && pos3Val != "") {
            if (pos1Val === pos2Val && pos2Val === pos3Val) {
                console.log("Player wins!");
                showWinner(pos1Val);
                disableBoxeS();
                
            }
            
        }
        if(boxes !== undefined && boxes[0].innerText !== "" && boxes[1].innerText !== "" && boxes[2].innerText !== "" && boxes[3].innerText !== "" && boxes[4].innerText !== "" && boxes[5].innerText !== "" && boxes[6].innerText !== "" && boxes[7].innerText !== "" && boxes[8].innerText !== "") {
                showLooser();
            }
    }

};

newGameBtn.addEventListener("click", resetGame);
resetbtn.addEventListener("click", resetGame);