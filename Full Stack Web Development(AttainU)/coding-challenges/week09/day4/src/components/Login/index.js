import React, { Component } from 'react';
import Input from './../Input';
import Button from './../Button';
import validator from 'validator';

export default class Login extends Component {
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
            <form onSubmit={this.validate} noValidate>
                <Input type='email' label='Email' id='email' name='Email' 
                sendValue={(value) => this.setState({email: value})}/>
                <Input type='password' label='Pass' id='pwd' name='Pass'/>
                <Button type='submit' name='Login'/>
                <p>{this.state.validationText}</p>
            </form>
        ) 
    }
}