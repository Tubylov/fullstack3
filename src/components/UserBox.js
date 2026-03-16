import React, {useState} from 'react';
import UserImg from '../media/user.svg'
import ArrowImg from '../media/arrow.svg'
import './UserBox.css';

import { connect } from 'react-redux';
import setModalBoxAction from '../store/actions/actionModalBox'

const UserBox = ({setModalBox, currentUser, setCurrentUser}) => {

  const[isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="UserBox">
        { currentUser.login !== '' ?
            <>
                <div className="UserBox__avatar">
                    <img src='' alt='' />
                </div>
                <p>{ currentUser.login }</p>
                { isMenuOpen ?
                    <ul>
                        <li>Личный кабинет</li>
                        <li onClick={() => setCurrentUser({
                            login: '',
                            password: '',
                            email: ''
                        })}>Выход</li>
                    </ul>
                    : null
                }
            </>
            :
            <>
                <div className="UserBox__avatar">
                    <img src={UserImg} alt='' />
                </div>
                <p>Гость</p>
                { isMenuOpen ?
                    <ul>
                        <li onClick={() => setModalBox('Login')}>Вход</li>
                        <li onClick={() => setModalBox('Registration')}>Регистрация</li>
                    </ul>
                    : null
                }
            </>
        }
        <div 
            className={
                isMenuOpen ?
                    "UserBox__toggle UserBox__toggle_active"
                :   "UserBox__toggle"
            } 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
            <img src={ArrowImg} alt='' />
        </div>
    </div>
  );
}

function mapDispatchToProps(dispatch){
    return {
        setModalBox: modalBox => {
            dispatch(setModalBoxAction(modalBox))
        }
    }
}

export default connect(null, mapDispatchToProps)(UserBox);
