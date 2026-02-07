import React, { useState } from 'react'

function FormHandling() {
    const [name, setName] = useState('');
    const handleName = (e) => {
        console.log(e.target.value);
    }
    return (
        <div>
            <input type="text" placeholder='Name' onChange={handleName} />
            <button>Add</button>
        </div>
    )
}

export default FormHandling