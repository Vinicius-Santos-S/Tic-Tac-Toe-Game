import { useState } from 'react'
import './App.css'

const area = [
  [null, null, null],
  [null, null, null],
  [null, null, null]
]

function App() {
  const [board, setBoard] = useState(area)
  const [moves, setMoves] = useState(0)
  const [currentPlayer, setCurrentPlayer] = useState('X')


  // Function to handle cell click
  function handleClick(columnIndex, cellIndex) {
    // creating a new board to avoid mutating the state directly
    if (board[columnIndex][cellIndex] !== null || checkWinnerOrTie()) {
      return console.log('cant do that')
    }
    setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X')
    const newBoard = [...board]
    newBoard[columnIndex][cellIndex] = currentPlayer
    setBoard(newBoard)

    const possibleWinner = checkWinnerOrTie()
    if (possibleWinner) {
      drawLine(possibleWinner)
      return console.log(`Player ${possibleWinner} wins!`)
    }
    setMoves(moves + 1)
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

    return null
  }

  function drawLine(winner) {
    let winnerPositions = []
    const canvas = document.querySelector('.canvas')
    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.strokeStyle = 'red'
    ctx.lineWidth = 5

    // defining the starting position of the line
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (board[i][j] === winner) {
          console.log(`Winner position found at column ${i}, row ${j}`) 
          winnerPositions.push({ i, j })
        }
      }
    }
    
    let lineStartX = winnerPositions[0].i * (canvas.width / 3) + ((canvas.width / 3/ 2))
    let lineStartY = winnerPositions[0].j  * (canvas.height / 3) + ((canvas.height / 3/ 2))
    let lineEndX = winnerPositions[2].i * (canvas.width / 3) + ((canvas.width / 3/ 2))
    let lineEndY = winnerPositions[2].j  * (canvas.height / 3) + ((canvas.height / 3/ 2))
    let progress = 0;
    
    // console.log(`Line start X: ${lineStartX}, Line start Y: ${lineStartY}`)
    console.log(`Line end X: ${lineEndX}, Line end Y: ${lineEndY}`)

    function drawLineOnCanvas() {
      progress = Math.min(progress + 0.03, 1);
      const currentX = lineStartX + (lineEndX - lineStartX) * progress;
      const currentY = lineStartY + (lineEndY - lineStartY) * progress;

      ctx.beginPath()
      ctx.moveTo(lineStartX, lineStartY)
      ctx.lineTo(currentX, currentY)
      ctx.stroke()

      if (progress < 1) {
        requestAnimationFrame(drawLineOnCanvas);
      }
    }
    requestAnimationFrame(drawLineOnCanvas);
  }

  return (
    <div className="app">
      <div className="container">
        <h1>Tic-Tac-Toe</h1>
        <h1>
          {checkWinnerOrTie() ? (checkWinnerOrTie() === 'Tie' ? 
            "It's a tie!" : 
            `Player ${checkWinnerOrTie()} wins!`) :
            `Current Player: ${currentPlayer}`}
        </h1>
        <div className="board-container">
          <div className="board">
            {board.map((row, columnIndex) => (
              <div key={columnIndex} className="row">
                  {row.map((cell, cellIndex) => (
                    <div onClick={() => handleClick(columnIndex, cellIndex)} key={cellIndex} className="cell">
                        {cell}
                      </div>
                    ))
                  }
                </div>
              ))
            }
          </div>      
          <canvas className="canvas"/>
        </div>
      </div>
    </div>
  )
}

export default App
