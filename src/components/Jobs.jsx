import { useState } from "react";

function Jobs({companyName,positionTitle,responsibilities,date}){
    const [details, setDetails] = useState({companyName:'',positionTitle:'',responsibilities:'', date: ''})
    const [isEditing, setEditing] = useState(true)

    function onSubmit() {
        setEditing(false)
    }
    function onEdit() {
        setEditing(true)
    }

    return(
        <>
        <h1>Practical Experience</h1>
        <label>
            Company Name: {isEditing ? <input type="text"
            value={details.companyName}
            aria-label="Company Name" 
            name="Company Name"
            onChange={(e) => setDetails({...details, companyName : e.target.value})}/> :
            <p>{details.companyName}</p>}
        </label>
        <hr/>
        <label>
            Position Title: {isEditing ? <input type="text"
            value={details.positionTitle}
            aria-label="Position Title" 
            name="Position Title"
            onChange={(e) => setDetails({...details, positionTitle : e.target.value})}/>  :
            <p>{details.positionTitle}</p>}
        </label>
        <hr/>
        <label>
            Responsibilities: {isEditing ? <input type="text"
            value={details.responsibilities}
            aria-label="Responsibilities" 
            name="Responsibilities"
            onChange={(e) => setDetails({...details, responsibilities : e.target.value})}/> :
            <p>{details.responsibilities}</p>}
        </label>
        <hr/>
        <label>
            Duration of work: {isEditing ? <input type="date"
            value={details.date}
            aria-label="Duration of work" 
            name="Duration of work"
            onChange={(e) => setDetails({...details, date : e.target.value})}/> :
            <p>{details.date}</p>}
        </label>
        <hr/>
        <button onClick={onSubmit}>Submit</button>
        <button onClick={onEdit}>Edit</button>
        </>

    )
}

export {Jobs};