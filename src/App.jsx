import { useState } from 'react'
import './App.css'

function App() {
  const BOARD_SIZE = 52
  const WINNING_POSITION = 57
  const PLAYERS = [
    { id: 0, name: 'Red', color: '#FF6B6B', gradient: 'linear-gradient(135deg, #FF6B6B 0%, #FF5252 50%, #E63946 100%)', startPos: 0, icon: '�‍🦰' },
    { id: 1, name: 'Yellow', color: '#FFE66D', gradient: 'linear-gradient(135deg, #FFE66D 0%, #FFD43B 50%, #FFC300 100%)', startPos: 13, icon: '👨‍🦱' },
    { id: 2, name: 'Green', gradient: 'linear-gradient(135deg, #4ECDC4 0%, #45A29E 50%, #2D9D78 100%)', color: '#4ECDC4', startPos: 26, icon: '👩‍🦱' },
    { id: 3, name: 'Blue', color: '#45B7D1', gradient: 'linear-gradient(135deg, #45B7D1 0%, #4ECDC4 50%, #2E86AB 100%)', startPos: 39, icon: '👨‍🦳' }
  ]

  const [gameState, setGameState] = useState({
    currentPlayer: 0,
    diceValue: 0,
    positions: [0, 0, 0, 0],
    winner: null,           // index of the first player to reach end
    gameOver: false
  })

  const rollDice = () => {
    if (gameState.gameOver) return
    
    const newDiceValue = Math.floor(Math.random() * 6) + 1
    const currentPos = gameState.positions[gameState.currentPlayer]
    const newPos = currentPos + newDiceValue

    setGameState(prev => {
      const newPositions = [...prev.positions]
      let newWinner = prev.winner

      if (newPos <= BOARD_SIZE) {
        newPositions[prev.currentPlayer] = newPos
      }

      // first player to hit the winning position becomes the lone winner
      if (newPos === WINNING_POSITION && newWinner === null) {
        newWinner = prev.currentPlayer
      }

      const nextPlayer = (prev.currentPlayer + 1) % 4
      const gameOver = newWinner !== null

      return {
        currentPlayer: gameOver ? prev.currentPlayer : nextPlayer,
        diceValue: newDiceValue,
        positions: newPositions,
        winner: newWinner,
        gameOver
      }
    })
  }

  const resetGame = () => {
    setGameState({
      currentPlayer: 0,
      diceValue: 0,
      positions: [0, 0, 0, 0],
      winner: null,
      gameOver: false
    })
  }

  return (
    <div className="ludo-container">
      <h1>🎲 Ludo Game</h1>
      
      <div className="main-content">
        <div className="game-board">
          <div className="board-grid">
            {[...Array(BOARD_SIZE + 1)].map((_, i) => (
              <div key={i} className="board-cell">
                <span className="cell-number">{i}</span>
                {gameState.positions.map((pos, playerIdx) => 
                  pos === i ? (
                    <div
                      key={playerIdx}
                      className="piece"
                      style={{ background: PLAYERS[playerIdx].gradient }}
                      title={PLAYERS[playerIdx].name}
                    >
                      <span role="img" aria-label="player">
                        {PLAYERS[playerIdx].icon}
                      </span>
                    </div>
                  ) : null
                )}
              </div>
            ))}
            <div className="board-cell winning-cell">
              <span className="cell-number">🏁</span>
              {gameState.winner !== null && (
                  <div
                    className="piece winner-piece"
                    style={{ background: PLAYERS[gameState.winner].gradient }}
                    title={`${PLAYERS[gameState.winner].name} - Winner!`}
                  >
                    🏆
                  </div>
              )}
            </div>
          </div>
        </div>

        <div className="game-controls">
          <div className="dice-section">
            <div className="dice-display">
              <h2>Dice: {gameState.diceValue || '?'}</h2>
            </div>
            <button 
              onClick={rollDice} 
              className="roll-button"
              disabled={gameState.gameOver}
            >
              🎲 Roll the Dice
            </button>
          </div>

          <div className="status-section">
            {gameState.gameOver ? (
              <div className="game-over">
                <h2 className="winner-banner">
                  🏆 {PLAYERS[gameState.winner].name} Wins!
                </h2>
              </div>
            ) : (
              <div className="current-player">
                <h2>Current Player:</h2>
                <div 
                  className="player-info"
                  style={{ backgroundColor: PLAYERS[gameState.currentPlayer].color }}
                >
                  {PLAYERS[gameState.currentPlayer].name}
                </div>
              </div>
            )}
          </div>

          <div className="player-positions">
            <h3>Positions:</h3>
            {PLAYERS.map((player, idx) => (
              <div key={idx} className="position-row">
                <span style={{ color: player.color }} className="player-name">
                  {player.name}:
                </span>
                <span className="position-value">{gameState.positions[idx]}</span>
              </div>
            ))}
          </div>

          <button 
            onClick={resetGame} 
            className="reset-button"
          >
            ↻ Reset Game
          </button>
        </div>
      </div>
    </div>
  )
}

export default App