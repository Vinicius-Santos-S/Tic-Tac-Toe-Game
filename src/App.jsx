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
  const [moves, setMoves] = useState(1)
  const [currentPlayer, setCurrentPlayer] = useState('X')
  const [wink, setWink] = useState(":")
  const [winner, setWinner] = useState(null)  

  // Function to handle cell click  
  function handleClick(columnIndex, cellIndex) {
    handleWink()
    if (board[columnIndex][cellIndex] !== null) {
      return console.log('cant do that')
    }
    const newBoard = [...board]
    newBoard[columnIndex][cellIndex] = currentPlayer
    setBoard(newBoard)
    setCurrentPlayer(currentPlayer ===  'X' ? 'O' : 'X')

    let currentWinner = checkWinnerOrTie(newBoard)
    if(currentWinner.whoWin) {
      setWinner(currentWinner.whoWin)
      currentWinner.whoWin &&  drawLine(currentWinner.position)
    }
    setMoves(moves + 1)
  }

  function handleWink() {
    setWink(";")
    setTimeout(setWink, 500, ":");
  }

  function resetGame() {
    handleWink()
    setBoard(createBoard())
    setMoves(0)
    setWinner(null)
    setCurrentPlayer('X')
    const canvas = document.querySelector('.canvas')
    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, canvas.width, canvas.height)
  }

  function checkWinnerOrTie(boardToCheck = board) {

    //checking rows and columns
    for (let i = 0; i < 3; i++) {
      if (boardToCheck[i][0] && boardToCheck[i][0] === boardToCheck[i][1] && boardToCheck[i][1] === boardToCheck[i][2]) {
        return { 
          "whoWin" : boardToCheck[i][0], 
          "position" : {
            start: { "x" : 0, "y" : i },
            end: { "x" : 2 , "y" : i }
          }
        }
      }
      if (boardToCheck[0][i] && boardToCheck[0][i] === boardToCheck[1][i] && boardToCheck[1][i] === boardToCheck[2][i]) {
        return { 
          "whoWin" : boardToCheck[0][i], 
          "position" : {
            start: { "x" : i, "y" : 0 },
            end: { "x" : i , "y" : 2 }
          }
        }
      }
    }

    // checking diagonals
    if (boardToCheck[0][0] && boardToCheck[0][0] === boardToCheck[1][1] && boardToCheck[1][1] === boardToCheck[2][2]) {
      return { 
        "whoWin" : boardToCheck[0][0], 
        "position" : {
            start: { "x" : 0, "y" : 0 },
            end: { "x" : 2 , "y" : 2 }
        }
      }
    }
    if (boardToCheck[0][2] && boardToCheck[0][2] === boardToCheck[1][1] && boardToCheck[1][1] === boardToCheck[2][0]) {
      return { 
        "whoWin" : boardToCheck[0][2], 
        "position" : {
            start: { "x" : 2, "y" : 0 },
            end: { "x" : 0 , "y" : 2 }
        }
      }
    }

    // if tail
    if(moves === 9) {
      return { 
        "whoWin" : "Tie", 
        "position" : null
      }
    }

    return { 
      "whoWin" : null, 
      "position" : null}
  }

  function drawLine(position) {
    const canvas = document.querySelector('.canvas')
    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.lineWidth = 10
    ctx.strokeStyle = '#050401'


    // Defining the starting and ending positions of the line based on the winner's positions
    // it calculates the center of the cells where the winner's marks are located to draw the line through them
    let lineStartX = position.start.x * (canvas.width / 3) + ((canvas.width / 3 / 2) - (ctx.lineWidth/8) )
    let lineStartY = position.start.y * (canvas.height / 3) + ((canvas.height / 3 / 2))
    let lineEndX = position.end.x * (canvas.width / 3) + ((canvas.width / 3 / 2) - (ctx.lineWidth/8))
    let lineEndY = position.end.y * (canvas.height / 3) + ((canvas.height / 3 / 2))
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
        <h1 className="title">{`Tic-Tac-Toe Game ${">"}${wink}3`} </h1>
        <h1 className="current-player">
          {winner ? (winner === 'Tie' ?
            "It's a tie!" :
            `Player ${winner} wins!`) :
            `Current Player: ${currentPlayer}`}
        </h1>
        <motion.div 
          className="reset-button" 
          onClick={winner ? () => resetGame() : null}
          whileHover={{ scale: winner ? 1.05 : 1 }}
          whileTap={{ scale: 0.95 }}
          animate={{ 
            opacity: winner ? 1 : 0.5,
            cursor: winner ? 'pointer' : 'auto'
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
                  // whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {cell}
                </motion.div>
              ))
            ))
          }
          </div>
          <canvas 
            className={"canvas" + (winner ? " infront-board" : "")} 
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
