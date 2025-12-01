import React, {useState} from "react";



export default function TextForm(props){
    const handleUpClick = ()=>{
        //console.log("upper case was clicked " + state)
        let newState = state.toUpperCase()
        setState(newState)
    }
    const handeOnchange =(event)=>{
       // console.log("On change")
        setState(event.target.value)
    }
const [state, setState] = useState('Enter text here')
    return(
        <div>
            <h1> {props.heading}</h1>
            <div className="mb-3">
                <textarea className="form-control" value= {state} onChange={handeOnchange} id="myBox" rows="8"></textarea>
            </div>
            <button className="btn btn-primary" onClick={handleUpClick}>
                convert to upper case
            </button>
        </div>
    )
}