import React, { useState } from "react";
import axios from "axios";

function Create() {
    const [task, setTask] = useState();
    const handleAdd = () => {
        axios.post('http://localhost:3001/add', { task: task })
            // eslint-disable-next-line no-unused-vars
            .then(result => {
                location.reload(true);  
            })
            .catch(err => console.log(err));
    }
    return (
        <div className="create_form">
            <input placeholder="Enter Task" onChange={(e) => setTask(e.target.value)} />
            <button type="button" onClick={handleAdd}>Add</button>
        </div>
    )
}

export default Create
