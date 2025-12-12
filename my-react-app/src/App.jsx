import React, { useEffect,useLayoutEffect,useReducer} from "react"
import axios from "axios";
const initialState = { count: 0 };

function reducer(state,action){
    console.log(action)
    switch (action.type) {
    case "INCREMENT":
      return { count: state.count + 1 };
    case "DECREMENT":
      return { count: state.count - 1 };
    default:
      return state;
  }
}

function App(){
        const [state,dispatch] = useReducer(reducer,{count:0})
        return<div>
                {state.count}
                <button onClick={()=>dispatch({type :"INCREMENT"})}>increase</button>
                <button onClick={()=>dispatch({type :"DECREMENT"})}>decrease</button>
            </div>
} 
export default App;
