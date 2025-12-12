import React, { useEffect,useLayoutEffect} from "react"
import axios from "axios";


//useLayoutEffect hook
function App(){
        const handleSubmit = (e)=>{
            e.preventDefault();
            console.log("form submitted")
        }
        return <div>
                <form onSubmit={handleSubmit} autoComplete="off">
                <input type="text" name="email"></input><br></br>
                <input type="text" name="password"></input><br></br>
                <input type="text" name="address"></input><br></br>
                <input type="text" name="contact"></input>
                <input type="submit"></input>

            </form>
        </div>
}

export default App;
