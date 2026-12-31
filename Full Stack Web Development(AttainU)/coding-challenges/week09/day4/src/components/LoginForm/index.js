import React, { Component } from 'react';
import validator from 'validator';
import Input from './../Input';
import Button from './../Button';
import styles from './LoginForm.module.scss';

class LoginForm extends Component{
    state = {
        name: null,
        email: null,
        password: null,
        validationText: null
    }

    validate = (e)=> {
        e.preventDefault()
        let temp = ''
        temp = !validator.isLength(this.state.name, {min:3, max:40}) ? temp+'Invalid Name': null;
        temp = !validator.isEmail(this.state.email) ? temp+'Invalid Email': null;
        temp = !validator.isLength(this.state.password, {min:8, max:15}) ? temp+'Invalid password': null;
        this.setState({validationText: temp})
    }

    render() {
        return (
            <form action='#' className={styles['form']} onSubmit={this.validate} noValidate>
                <input type='text' placeholder='Name' name='name' value={this.state.name} 
                onChange={(e) => this.setState({name: e.target.value})}/>
                <input type='email' placeholder='Email' name='email' value={this.state.email} 
                onChange={(e) => this.setState({email: e.target.value})}/>
                <input type='password' placeholder='Password' name='pwd' value={this.state.password} 
                onChange={(e) => this.setState({password: e.target.value})}/>
                <button type='submit'>Login</button>
                <p>{this.state.validationText}</p>
            </form>
        )
    }
}

export default LoginForm;