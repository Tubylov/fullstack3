import React from 'react';
import Button from './Button';

import { connect } from 'react-redux';
import setModalBoxAction from '../store/actions/actionModalBox'

const Registration = ({setCurrentUser, setModalBox}) => {

  function setUser(){

    const login = document.getElementById('login').value
    const password = document.getElementById('password').value
    const email = document.getElementById('email').value

    setCurrentUser({
      login: login,
      password: password,
      email: email
    })

    setModalBox('')
  }

  return (
    <>
        <h1>Регистрация</h1>
        <input id='login' type='text' placeholder='Введите логин' />
        <input id='password' type='password' placeholder='Введите пароль' />
        <input id='email' type='email' placeholder='Введите почту' />
        <Button collback={setUser}>Сохранить</Button>
    </>
  );
}

function mapDispatchToProps(dispatch){
    return {
        setModalBox: modalBox => {
            dispatch(setModalBoxAction(modalBox))
        }
    }
}

export default connect(null, mapDispatchToProps)(Registration);
