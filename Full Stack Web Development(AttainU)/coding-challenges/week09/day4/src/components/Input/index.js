import React from 'react';

function Input(props) {
    return (
        <div className='form'>
            <label for={props.id}>{props.label}</label>
            <input type={props.type} placeholder={props.placeholder} name={props.name} id={props.id}
            onChange={(e) => props.sendValue(e.target.value)}/>
        </div>
    )
}

export default Input;