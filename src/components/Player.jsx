import { useState } from "react";

function Player({initialName, symbol,isActive,onNameChange}) {

    const [isEditing, setIsEditing] = useState(false);
    const [playerName, setPlayerName] = useState(initialName);
  
   function editButtonHandler() {
        setIsEditing(isEditing => !isEditing);
        if(isEditing){
           onNameChange(symbol,playerName);          
        }
   }
   
   function handleChange(event){
        setPlayerName(event.target.value);
   }
   let editablePlayerName = <span className="player-name">{playerName}</span>;
    if(isEditing) {            
        editablePlayerName = <input type="text" required value={playerName} onChange={handleChange}/>;  
    }
    return(<li className={ (isActive ? "active" : "")}>
         
         <span className="player">       
            {editablePlayerName}
            <span className="player-symbol">{symbol}</span>             
    </span>  
     <button onClick={ editButtonHandler}>{isEditing ? "Save" : "Edit"}</button>
        
        
    </li> 
    
    )
}

export default Player;