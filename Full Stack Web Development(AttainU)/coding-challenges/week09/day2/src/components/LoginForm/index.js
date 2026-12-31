import React from 'react';
import Input from './../Input';
import Button from './../Button';
import './LoginForm.css';
function LoginForm(props) {
   return (
     <form action={props.action} className='form'>
       <input id='email' type='email' name='email' placeholder='Email' label='Your email'/>
       <input id='password' type='password' name='pwd' placeholder='Password' label='Your password'/>
       <Button type='submit' name='Login'/>
     </form>   
   )
}
export default LoginForm;
