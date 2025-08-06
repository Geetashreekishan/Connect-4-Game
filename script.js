const rows = 6;
const cols = 7;
let board = [];
let currentPlayer = 'red';
const statusText = document.getElementById('status');
const gameBoard = document.getElementById('gameBoard');

function createBoard() {
  board = [];
  gameBoard.innerHTML = '';
  for (let r = 0; r < rows; r++) {
    board[r] = [];
    for (let c = 0; c < cols; c++) {
      board[r][c] = '';
      const cell = document.createElement('div');
      cell.classList.add('cell');
      cell.dataset.row = r;
      cell.dataset.col = c;
      cell.addEventListener('click', handleClick);
      gameBoard.appendChild(cell);
    }
  }
}

function handleClick(event) {
  const col = parseInt(event.target.dataset.col);
  for (let r = rows - 1; r >= 0; r--) {
    if (board[r][col] === '') {
      board[r][col] = currentPlayer;
      const cell = document.querySelector(`.cell[data-row='${r}'][data-col='${col}']`);
      cell.classList.add(currentPlayer);
      if (checkWin(r, col)) {
        statusText.textContent = `Player ${currentPlayer === 'red' ? '1' : '2'} (${currentPlayer}) Wins!`;
        disableBoard();
      } else {
        currentPlayer = currentPlayer === 'red' ? 'yellow' : 'red';
        statusText.textContent = `Player ${currentPlayer === 'red' ? '1' : '2'}'s Turn (${currentPlayer})`;
      }
      break;
    }
  }
}

function checkWin(row, col) {
  const directions = [
    [[0, 1], [0, -1]],  // horizontal
    [[1, 0], [-1, 0]],  // vertical
    [[1, 1], [-1, -1]], // diagonal \
    [[1, -1], [-1, 1]]  // diagonal /
  ];

  for (let [dir1, dir2] of directions) {
    let count = 1;
    count += countInDirection(row, col, dir1[0], dir1[1]);
    count += countInDirection(row, col, dir2[0], dir2[1]);
    if (count >= 4) return true;
  }
  return false;
}

function countInDirection(row, col, rowDir, colDir) {
  let r = row + rowDir;
  let c = col + colDir;
  let count = 0;

  while (r >= 0 && r < rows && c >= 0 && c < cols && board[r][c] === currentPlayer) {
    count++;
    r += rowDir;
    c += colDir;
  }
  return count;
}

function disableBoard() {
  document.querySelectorAll('.cell').forEach(cell => {
    cell.removeEventListener('click', handleClick);
  });
}

function resetGame() {
  currentPlayer = 'red';
  statusText.textContent = "Player 1's Turn (Red)";
  createBoard();
}


createBoard();
