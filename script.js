let turn = 'X';
let gameOver = false;
let count = 0;
function reset(){
    const boxes = document.querySelectorAll('.box');
    boxes.forEach(box => {
        box.textContent = '';
    });
    gameOver = false;
    turn = 'X';
    count = 0;
    document.getElementById('turn').textContent = "X's Turn";
}
function fill(boxid){
    const box = document.getElementById(boxid);
    if(box.textContent !== ''){
        alert('This box is already filled. Please select another box.');
        return;
    }
    if(gameOver){
        alert('The game is over. Please reset to start a new game.');
        return;
    }
    box.textContent = turn;
    turn = (turn === 'X') ? 'O' : 'X';
    count++;
    document.getElementById('turn').textContent = `${turn}'s Turn`;
    checkWinner();
    checkDraw();
}
function checkWinner(){
    const boxes = document.querySelectorAll('.box');
    const winningCombinations = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];
    for(const combination of winningCombinations){
        const [a, b, c] = combination;
        if(boxes[a].textContent && boxes[a].textContent === boxes[b].textContent && boxes[a].textContent === boxes[c].textContent){
            document.getElementById('turn').textContent = `${boxes[a].textContent} wins!`;
            alert(`${boxes[a].textContent} wins!`);
            gameOver = true;
            return;
        }
    }
    if([...boxes].every(box => box.textContent)){
        alert("It's a tie!");
        gameOver = true;
    }
}
function checkDraw(){
    if(count === 9 && !gameOver){
        document.getElementById('turn').textContent = "It's a tie!";
        alert("It's a tie!");
        gameOver = true;
    }
}