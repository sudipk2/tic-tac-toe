let boxes = document.querySelectorAll(".box");
let reset = document.querySelector(".reset");
let newbutton = document.querySelector("#new-button");

let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let turnO = true;

const winPatterns = [
    [0,1,2], [0,3,6], [0,4,8], [1,4,7],
    [2,5,8], [2,4,6], [3,4,5], [6,7,8]
];

// Enable all boxes and clear them
const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
};

const disableBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};

const showWinner = (winner) => {
    msg.innerText = `Congratulations, Winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disableBoxes();
};

const checkDraw = () => {
    let count = 0;
    for (let box of boxes) {
        if (box.innerText !== "") count++;
    }
    if (count === 9) {
        msg.innerText = "It's a Draw!";
        msgcontainer.classList.remove("hide");
    }
};

const checkWinner = () => {
    for (let pattern of winPatterns) {
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if (pos1 !== "" && pos2 !== "" && pos3 !== "") {
            if (pos1 === pos2 && pos2 === pos3) {
                console.log("winner", pos1);
                showWinner(pos1);
                return; // Stop checking once winner found
            }
        }
    }
    checkDraw(); // Check for draw if no winner
};

// Reset game function
const resetGame = () => {
    turnO = true;
    enableBoxes();
    msgcontainer.classList.add("hide");
};

// Event Listeners
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO) {
            box.innerText = "O";
            turnO = false;
        } else {
            box.innerText = "X";
            turnO = true;
        }
        box.disabled = true;
        checkWinner();  // ✅ NOW CALLED!
    });
});

reset.addEventListener("click", resetGame);
newbutton.addEventListener("click", resetGame);