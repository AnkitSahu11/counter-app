import "./Counter.css";
import { useState } from "react"

function Counter(){
    const [counter,setCounter]=useState(0);
   function Increase(){
    setCounter(counter+1)
    }
    function decrease(){
    setCounter(counter-1)
    }
    function Reset(){
        setCounter(0)
    }
    return(<div className="container">
        {counter>0?
        <h2 onClick={decrease}>-</h2>:""}
<h1 >{counter}</h1>
<h2 onClick={Increase}>+</h2>

<button onClick={Reset}>reset</button></div>)}
export default Counter;