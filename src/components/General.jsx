import { useState } from "react";

function General({name,email,number}){
    const [details, setDetails] = useState({name:'',email:'',number:''})
    const [isEditing, setEditing] = useState(true)

    function onSubmit() {
        setEditing(false)
    }
    function onEdit() {
        setEditing(true)
    }

    return(
        <>
        <h1>General Information Section</h1>
        <label>
            Name: {isEditing ? <input type="text"
            value={details.name}
            aria-label="Name" 
            name="Name"
            onChange={(e) => setDetails({...details, name : e.target.value})}/> :
            <p>{details.name}</p>}
        </label>
        <hr/>
        <label>
            Email: {isEditing ? <input type="text"
            value={details.email}
            aria-label="Email" 
            name="Email"
            onChange={(e) => setDetails({...details, email : e.target.value})}/>  :
            <p>{details.email}</p>}
        </label>
        <hr/>
        <label>
            Phone Number: {isEditing ? <input type="text"
            value={details.number}
            aria-label="Phone Number" 
            name="Phone Number"
            onChange={(e) => setDetails({...details, number : e.target.value})}/> :
            <p>{details.number}</p>}
        </label>
        <hr/>
        <button onClick={onSubmit}>Submit</button>
        <button onClick={onEdit}>Edit</button>
        </>

    )
}

export {General};