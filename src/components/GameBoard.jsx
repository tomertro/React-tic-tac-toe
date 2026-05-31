import { useState } from "react";

export default function GameBoard({setSymbol,turns}) {
    const initialGameBoard = [
    [null,null,null],
    [null,null,null],
    [null,null,null],];
    let gameBoard = initialGameBoard;
    for(const turn of turns){
        const row = turn.square.row;
        const col = turn.square.col;
        gameBoard[row][col] = turn.player;
    }
    /* const [gameBoard, setGameBoard] = useState(initialGameBoard);
    function handleClick(rowIndex, colIndex) {
        setGameBoard(preState => {
             const copyBoard = [...preState].map(row=>[...row]) ;
             copyBoard[rowIndex][colIndex] = currentSymbol;
             return copyBoard;
        });
        setSymbol();
        
    } */
    return (
      <ol id="game-board">
        {gameBoard.map((row, rowIndex) =>(
            <li key={rowIndex}>
                <ol>{row.map((playerSymbol, colIndex)=>(
                    <li key={colIndex} >
                        <button  disabled={ playerSymbol !== null}
                        onClick={()=> setSymbol(rowIndex, colIndex)}>{playerSymbol}</button>
                    </li>
                ))}</ol>
            </li>
        ))}
      </ol>
    );
}