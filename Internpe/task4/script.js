document.addEventListener("DOMContentLoaded", () => {
    const ROWS = 6;
    const COLS = 7;
    let boardState = []; // 0 = empty, 1 = Player 1, 2 = Player 2
    let currentPlayer = 1;
    let gameActive = true;

    const boardElement = document.getElementById("board");
    const statusElement = document.getElementById("status");
    const resetBtn = document.getElementById("reset-btn");

    // Initialize/Reset Board Array and Dom elements
    function initGame() {
        boardState = Array(ROWS).fill(null).map(() => Array(COLS).fill(0));
        currentPlayer = 1;
        gameActive = true;
        
        statusElement.textContent = "Player 1's Turn (Red)";
        statusElement.className = "status p1-turn";
        
        boardElement.innerHTML = "";
        
        // Generate grid elements layout dynamically
        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                const cell = document.createElement("div");
                cell.classList.add("cell");
                cell.dataset.row = r;
                cell.dataset.col = c;
                cell.addEventListener("click", () => handleCellClick(c));
                boardElement.appendChild(cell);
            }
        }
    }

    function handleCellClick(col) {
        if (!gameActive) return;

        // Gravity physics: find the lowest empty row in the selected column
        let targetRow = -1;
        for (let r = ROWS - 1; r >= 0; r--) {
            if (boardState[r][col] === 0) {
                targetRow = r;
                break;
            }
        }

        // Ignore clicks if the column is full
        if (targetRow === -1) return;

        // Update structural state tracking data
        boardState[targetRow][col] = currentPlayer;
        
        // Update Visual Interface Graphic representation
        const targetCell = document.querySelector(`[data-row='${targetRow}'][data-col='${col}']`);
        targetCell.classList.add(currentPlayer === 1 ? "player1" : "player2");

        // Validate Game State Consequences
        if (checkWin(targetRow, col)) {
            statusElement.textContent = `Player ${currentPlayer} Wins! 🎉`;
            statusElement.className = `status p${currentPlayer}-turn`;
            gameActive = false;
            return;
        }

        if (checkDraw()) {
            statusElement.textContent = "It's a Draw! 🤝";
            statusElement.className = "status";
            gameActive = false;
            return;
        }

        // Toggle Player Alternations Switch Sequence
        currentPlayer = currentPlayer === 1 ? 2 : 1;
        if (currentPlayer === 1) {
            statusElement.textContent = "Player 1's Turn (Red)";
            statusElement.className = "status p1-turn";
        } else {
            statusElement.textContent = "Player 2's Turn (Yellow)";
            statusElement.className = "status p2-turn";
        }
    }

    function checkWin(r, c) {
        const player = boardState[r][c];
        
        // Directions to check: horizontal, vertical, diagonal up-right, diagonal down-right
        const directions = [
            [[0, 1], [0, -1]],  // Horizontal
            [[1, 0], [-1, 0]],  // Vertical
            [[1, 1], [-1, -1]], // Diagonal down-right
            [[1, -1], [-1, 1]]  // Diagonal up-right
        ];

        for (let dir of directions) {
            let count = 1; // Count current token
            
            for (let [dr, dc] of dir) {
                let row = r + dr;
                let col = c + dc;
                
                // Count continuous matching tokens in this direction layout path loop
                while (row >= 0 && row < ROWS && col >= 0 && col < COLS && boardState[row][col] === player) {
                    count++;
                    row += dr;
                    col += dc;
                }
            }
            
            if (count >= 4) return true;
        }
        return false;
    }

    function checkDraw() {
        return boardState.every(row => row.every(cell => cell !== 0));
    }

    resetBtn.addEventListener("click", initGame);
    
    // Initial Setup Fire Initialization Runtime
    initGame();
});
