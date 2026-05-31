import Player from "./components/Player.jsx";
import GameBoard from "./components/GameBoard.jsx";
import { useState } from "react";
import Log from "./components/Log.jsx";  
import GameOver from "./components/GameOver.jsx";
function deriveActivePlayer(turns){
  let currentPlayer = 'X';
  if(turns.length > 0 && turns[0].player ==='X'){
    currentPlayer = 'O';   
  }
   return currentPlayer;
}
function App() { 
  console.log("Hello Yarin");
  const [players, setPlayers] = useState({
    'X': 'Player 1',
    'O': 'Player 2'
  })
  const [gameTurns, setGameTurns] = useState([]);
  const activePlayer = deriveActivePlayer(gameTurns);
  const [winner, setWinner] = useState(null);
  const [isDraw, setIsDraw] = useState(false);

  function handleClickSquare(rowIndex,colIndex){   
    setGameTurns((prevTurns)=>{
     const currentPlayer = deriveActivePlayer(prevTurns);
     
     const updatedTurns = [{square:{row:rowIndex,col:colIndex},player:currentPlayer},...prevTurns];
    if(rowWinner(currentPlayer,rowIndex,updatedTurns) || colWinner(currentPlayer,colIndex,updatedTurns) || leftDiagWinner(currentPlayer,updatedTurns) 
      || rightDiagWinner(currentPlayer,updatedTurns)){
      setWinner(currentPlayer);
      }
      if(isItDraw(updatedTurns)){
        setIsDraw(true);
      }
      return updatedTurns;
    } );
    
  }
  function rowWinner(player,rowIndex,gameTurns){
    return gameTurns.filter(turn=> turn.player === player && turn.square.row === rowIndex).length === 3;
  }
  function colWinner(player,colIndex,gameTurns){
    return gameTurns.filter(turn=> turn.player === player && turn.square.col === colIndex).length === 3;
  }
  function leftDiagWinner(player,gameTurns){
    return gameTurns.filter(turn=> turn.player === player && turn.square.row === turn.square.col).length === 3;
  }
  function rightDiagWinner(player,gameTurns){
    return gameTurns.filter(turn=> turn.player === player && (turn.square.row + turn.square.col) === 2).length === 3;
  }
  function isItDraw(gameTurns){
    if(gameTurns.length === 9 && winner === null){
      return true;
    }
    return false;
  }
  function resetGame(){
    setGameTurns([]);
    setWinner(null);
    setIsDraw(false);
  }
  function handlePlayerNameChange(playerSymbol,newName){
    setPlayers(prev=>{
      const updated = {...prev};
      updated[playerSymbol] = newName;
      return updated;
    })
  }
  return (
    <main>
      <div id="game-container">
      <ol id="players" className="highlight-player">
        <Player isActive={activePlayer === "X"} onNameChange={handlePlayerNameChange} initialName="Player 1" symbol="X" />
        <Player isActive={activePlayer === "O"} onNameChange={handlePlayerNameChange} initialName="Player 2" symbol="O" />
      </ol>
      {(winner || isDraw) && <GameOver  winner={players[winner]} onRestart={resetGame} />}
      <GameBoard turns={gameTurns} setSymbol={handleClickSquare} endOfGame={winner !== null} />
      </div>        
      <Log turns={gameTurns}/>  
     
    </main>
   

  )
}

export default App
