import { useState } from "react";

function FORM(){
    const [email,SetEmail]=useState('')
    return (
     <input type='text' placeholder="Enter Your Email"/>
    )
}

export default FORM ;