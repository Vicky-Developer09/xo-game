const board = document.getElementById("board");
    const winnerMsg = document.getElementById("winnerMsg");

    let currentPlayer = "X";
    let gameOver = false;

    // Create 3x3 grid
    let grid = [];

    for (let i = 0; i < 3; i++) {
      grid[i] = [];
      for (let j = 0; j < 3; j++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        cell.dataset.row = i;
        cell.dataset.col = j;

        cell.addEventListener("click", () => handleClick(cell, i, j));

        board.appendChild(cell);
        grid[i][j] = "";
      }
    }

    function handleClick(cell, row, col) {
      if (gameOver || grid[row][col] !== ""){ 

        return ;
      }

      cell.textContent = currentPlayer;
      grid[row][col] = currentPlayer;

      if (checkWinner(currentPlayer)) {
        winnerMsg.textContent = `${currentPlayer} Wins! 🎉`;
        gameOver = true;
        return;
      }

      currentPlayer = currentPlayer === "X" ? "O" : "X";
    }

    function checkWinner(player) {
      // Rows, Columns
      for (let i = 0; i < 3; i++) {
        if (grid[i][0] === player && grid[i][1] === player && grid[i][2] === player) return true;
        if (grid[0][i] === player && grid[1][i] === player && grid[2][i] === player) return true;
      }

      if (grid[0][0] === player && grid[1][1] === player && grid[2][2] === player) return true;
      if (grid[0][2] === player && grid[1][1] === player && grid[2][0] === player) return true;

      return false;
    }