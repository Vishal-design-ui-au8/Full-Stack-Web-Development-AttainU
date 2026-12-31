import React from 'react';
import './Input.css';

function Input(props) {
  return (
    <div className='form'>
    <label for={props.id}>{props.label}</label>
    <input type={props.type} placeholder={props.placeholder} name={props.name} id={props.id}/>
    </div>
  )
}

export default Input;