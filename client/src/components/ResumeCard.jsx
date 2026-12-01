function ResumeCard({ resume, onDelete, onEdit }) {

return (

<div
    style={{
    border: "1px solid black",
    padding: "15px",
    marginBottom: "15px",
    }}
>

    <h3>{resume.title}</h3>

    <p>{resume.summary}</p>

    <button onClick={() => onEdit(resume._id)}>
    Edit
    </button>

    {" "}

    <button onClick={() => onDelete(resume._id)}>
    Delete
    </button>

</div>

);

}

export default ResumeCard;