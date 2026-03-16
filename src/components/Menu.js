import React from 'react'
import { Link } from 'react-router-dom';
import './Menu.css';

const Menu = () => {
  return (
    <ul className="Menu">
      <Link to='/'><li>Главная</li></Link>
      <Link to='/news'><li>Новости</li></Link>
      <Link to='/contacts'><li>Контакты</li></Link>
      <Link to='/about'><li>О сайте</li></Link>
    </ul>
  );
}

export default Menu;
