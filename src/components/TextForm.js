import React, {useState} from "react";



export default function TextForm(props){
    const handleUpClick = ()=>{
        //console.log("upper case was clicked " + state)
        let newState = state.toUpperCase()
        setState(newState)
    }
    const handleLowerClick = ()=>{
        //console.log("upper case was clicked " + state)
        let newState = state.toLowerCase()
        setState(newState)
    }
    const handeOnchange =(event)=>{
       // console.log("On change")
        setState(event.target.value)
    }
    const [state, setState] = useState('')
    return(
        <>
        <div className="container">
            <h1> {props.heading}</h1>
            <div className="mb-3">
                <textarea className="form-control" value= {state} onChange={handeOnchange} id="myBox" rows="8"></textarea>
            </div>
            <button className="btn btn-primary mx-1" onClick={handleUpClick}>
                convert to upper case
            </button>
            <button className="btn btn-primary mx-1" onClick={handleLowerClick}>
                convert to lower case
            </button>
        </div>
        <div className="container my-3">
             <h2> your text summry</h2>
             <p> {state.split().length} words, {state.length} characters</p>
             <p> {0.008 * state.split().length} Minutes to read</p>
             <h2> preview</h2>
             <p> {state}</p>
        </div>
        </>
    )
}