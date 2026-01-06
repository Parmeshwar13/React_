import {useState} from "react";

function Increament(){
    const [count,setCount]=useState(0)
    const HandleClick=()=>{
        setCount(count+1)
    }

    return(
  <button onClick={HandleClick}> {count}</button>
    );
}

export default Increament