import { useState } from 'react'
import { motion } from 'framer-motion'
import './App.css'

// Create a fresh 3x3 board whenever a new game starts
const createBoard = () => [
  [null, null, null],
  [null, null, null],
  [null, null, null]
]

const boardsize = {
  height: 300,
  width: 300
}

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
    const newBoard = [...board]
    newBoard[columnIndex][cellIndex] = currentPlayer
    setBoard(newBoard)

    let possibleWinner = checkWinnerOrTie()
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
          console.log(`Winner position: (${i}, ${j})`)
        }
      }
    }

    // Defining the starting and ending positions of the line based on the winner's positions
    // it calculates the center of the cells where the winner's marks are located to draw the line through them
    let lineStartX = winnerPositions[0].j * (canvas.width / 3) + ((canvas.width / 3 / 2))
    let lineStartY = winnerPositions[0].i * (canvas.height / 3) + ((canvas.height / 3 / 2))
    let lineEndX = winnerPositions[winnerPositions.length - 1].j * (canvas.width / 3) + ((canvas.width / 3 / 2))
    let lineEndY = winnerPositions[winnerPositions.length - 1].i * (canvas.height / 3) + ((canvas.height / 3 / 2))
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
        <h1 className="title">Tic-Tac-Toe Game :3</h1>
        <h1 className="current-player">
          {checkWinnerOrTie() ? (checkWinnerOrTie() === 'Tie' ?
            "It's a tie!" :
            `Player ${checkWinnerOrTie()} wins!`) :
            `Current Player: ${currentPlayer}`}
        </h1>
        <motion.div 
          className="reset-button" 
          onClick={checkWinnerOrTie() ? () => resetGame() : null}
          whileHover={{ scale: checkWinnerOrTie() ? 1.05 : 1 }}
          whileTap={{ scale: 0.95 }}
          animate={{ 
            opacity: checkWinnerOrTie() ? 1 : 0.5,
            cursor: checkWinnerOrTie() ? 'pointer' : 'auto'
          }}
        >
          Reset Game
        </motion.div>
        <div className="board-container">
          <div 
            className="board"
            style={{
              height: `${boardsize.height}px`,
              width: `${boardsize.width}px`
            }}
          >
            {board.map((row, columnIndex) => (
              row.map((cell, cellIndex) => (
                <motion.div 
                  className="cell"
                  key={cellIndex}
                  onClick={() => handleClick(columnIndex, cellIndex)}

                >
                  {cell}
                </motion.div>
              ))
            ))
          }
          </div>
          <canvas 
            className={"canvas" + (checkWinnerOrTie() ? " infront-board" : "")} 
            style={{
              height: `${boardsize.height}px`,
              width: `${boardsize.width}px`
            }}
          />
        </div>
      </div>
    </div>
  )
}

export default App
