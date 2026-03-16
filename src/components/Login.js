import React from 'react';
import Button from './Button';

const Login = ({setCurrentUser}) => {
  return (
    <>
        <h1>Вход</h1>
        <input id='login' type='text' placeholder='Введите логин' />
        <input id='password' type='password' placeholder='Введите пароль' />
        <Button>Войти</Button>
    </>
  );
}

export default Login;
