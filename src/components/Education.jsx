import { useState } from "react";

function Education({schoolName,title,date}){
    const [details, setDetails] = useState({schoolName:'',title:'',date:''})
    const [isEditing, setEditing] = useState(true)

    function onSubmit() {
        setEditing(false)
    }
    function onEdit() {
        setEditing(true)
    }

    return(
        <>
        <h1>Educational Information</h1>
        <label>
            School Name: {isEditing ? <input type="text"
            value={details.schoolName}
            aria-label="School Name" 
            name="School Name"
            onChange={(e) => setDetails({...details, schoolName : e.target.value})}/> :
            <p>{details.schoolName}</p>}
        </label>
        <hr/>
        <label>
            Title of Study: {isEditing ? <input type="text"
            value={details.title}
            aria-label="Title of Study" 
            name="Title of Study"
            onChange={(e) => setDetails({...details, title : e.target.value})}/>  :
            <p>{details.title}</p>}
        </label>
        <hr/>
        <label>
            Date of Study: {isEditing ? <input type="date"
            value={details.date}
            aria-label="Date of Study" 
            name="Date of Study"
            onChange={(e) => setDetails({...details, date : e.target.value})}/> :
            <p>{details.date}</p>}
        </label>
        <hr/>
        <button onClick={onSubmit}>Submit</button>
        <button onClick={onEdit}>Edit</button>
        </>

    )
}

export {Education};