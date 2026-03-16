import React from 'react';
import Menu from './Menu';
import BasketBox from './BasketBox';
import UserBox from './UserBox';
import './Header.css';

const Header = ({currentUser, setCurrentUser}) => {
  return (
    <div className="Header">
      <div className="Logo"></div>
      <Menu />
      { currentUser.login !== '' ? <BasketBox /> : null }
      <UserBox currentUser={currentUser} setCurrentUser={setCurrentUser} />
    </div>
  );
}

export default Header;
