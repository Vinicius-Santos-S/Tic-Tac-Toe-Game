import { useState } from 'react'
import './App.css'

// Create a fresh 3x3 board whenever a new game starts
const createBoard = () => [
  [null, null, null],
  [null, null, null],
  [null, null, null]
]

function App() {
  const [board, setBoard] = useState(createBoard)
  const [moves, setMoves] = useState(0)
  const [currentPlayer, setCurrentPlayer] = useState('X')

  // Function to handle cell click
  function handleClick(columnIndex, cellIndex) {
    if (board[columnIndex][cellIndex] !== null || checkWinnerOrTie()) {
      return console.log('cant do that')
    }
    setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X')
    const newBoard = board.map(row => [...row])
    newBoard[columnIndex][cellIndex] = currentPlayer
    setBoard(newBoard)

    const possibleWinner = checkWinnerOrTie()
    if (possibleWinner) {
      drawLine(possibleWinner)
    }
    setMoves(moves + 1)
  }

  function resetGame() {
    setBoard(createBoard())
    setMoves(0)
    setCurrentPlayer('X')
    const canvas = document.querySelector('.canvas')
    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, canvas.width, canvas.height)
  }

  function checkWinnerOrTie() {
    //checking rows and columns
    for (let i = 0; i < 3; i++) {
      if (board[i][0] && board[i][0] === board[i][1] && board[i][1] === board[i][2]) {
        return board[i][0]
      }
      if (board[0][i] && board[0][i] === board[1][i] && board[1][i] === board[2][i]) {
        return board[0][i]
      }
    }

    //checking diagonals
    if (board[0][0] && board[0][0] === board[1][1] && board[1][1] === board[2][2]) {
      return board[0][0]
    }
    if (board[0][2] && board[0][2] === board[1][1] && board[1][1] === board[2][0]) {
      return board[0][2]
    }

    //checking for tie
    if (moves === 9) {
      return 'Tie'
    }
    // if no winner or tie, return null
    return null
  }

  function drawLine(winner) {
    let winnerPositions = []
    const canvas = document.querySelector('.canvas')
    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.strokeStyle = 'red'
    ctx.lineWidth = 5

    // Defining the starting position of the line
    // loops through the board to find the positions of the winner's marks
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (board[i][j] === winner) {
          winnerPositions.push({ i, j })
        }
      }
    }

    // Defining the starting and ending positions of the line based on the winner's positions
    // it calculates the center of the cells where the winner's marks are located to draw the line through them
    let lineStartX = winnerPositions[0].j * (canvas.width / 3) + ((canvas.width / 3 / 2))
    let lineStartY = winnerPositions[0].i * (canvas.height / 3) + ((canvas.height / 3 / 2))
    let lineEndX = winnerPositions[2].j * (canvas.width / 3) + ((canvas.width / 3 / 2))
    let lineEndY = winnerPositions[2].i * (canvas.height / 3) + ((canvas.height / 3 / 2))
    let progress = 0;

    // Function to animate the drawing of the line
    function drawLineOnCanvas() {
      // progress variable is used to control the animation speed and the current position of the line being drawn
      progress = Math.min(progress + 0.03, 1);
      const currentX = lineStartX + (lineEndX - lineStartX) * progress;
      const currentY = lineStartY + (lineEndY - lineStartY) * progress;

      ctx.beginPath()
      ctx.moveTo(lineStartX, lineStartY)
      ctx.lineTo(currentX, currentY)
      ctx.stroke()

      // Continue the animation until the line is fully drawn
      if (progress < 1) {
        requestAnimationFrame(drawLineOnCanvas);
      }
    }
    
    requestAnimationFrame(drawLineOnCanvas);
  }
  
  return (
    <div className="app">
      <div className="container">
        <h1>Tic-Tac-Toe Game :3</h1>
        <h1>
          {checkWinnerOrTie() ? (checkWinnerOrTie() === 'Tie' ?
            "It's a tie!" :
            `Player ${checkWinnerOrTie()} wins!`) :
            `Current Player: ${currentPlayer}`}
        </h1>
        <div className="reset-button" onClick={() => resetGame()}>
          Reset Game
        </div>
        <div className="board-container">
          <div className="board">
            {board.map((row, columnIndex) => (
              row.map((cell, cellIndex) => (
                <div onClick={() => handleClick(columnIndex, cellIndex)} key={cellIndex} className="cell">
                  {cell}
                </div>
              ))
            ))
            }
          </div>
          <canvas className="canvas" />
        </div>
      </div>
    </div>
  )
}

export default App
