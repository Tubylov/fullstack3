import React, {useState} from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import MainPage from './pages/MainPage';
import ContactPage from './pages/ContactPage';
import ModalBox from './components/ModalBox';
import Login from './components/Login';
import Registration from './components/Registration';
import './App.css';

import { connect } from 'react-redux';

const App = ({modalBox}) => {

  const[currentUser, setCurrentUser] = useState(
    {
      login: '',
      password: '',
      email: ''
    }
  )

  const modalBoxes = {
    'Login': <Login setCurrentUser={setCurrentUser}/>,
    'Registration': <Registration setCurrentUser={setCurrentUser}/>
  }

  return (
    <div className="App">
      <Header currentUser={currentUser} setCurrentUser={setCurrentUser} />
      <Routes>
        <Route path='/' element={<MainPage />} />
        <Route path='/contacts' element={<ContactPage />} />
      </Routes>
      {
        modalBox !== '' ? 
          <ModalBox>
            {modalBoxes[modalBox]}
          </ModalBox>
          : null
      }
    </div>
  );
}

function mapStateToProps(state){
  return {
    modalBox: state.getModalBox.modalBox
  }
}

export default connect(mapStateToProps)(App);
