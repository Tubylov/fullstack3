import React from 'react';
import './ModalBox.css';

import { connect } from 'react-redux';
import setModalBoxAction from '../store/actions/actionModalBox'

const ModalBox = ({setModalBox, children}) => {
  return (
    <>
        <div className="ModalBox__echo" onClick={() => setModalBox('')}></div>
        <div className="ModalBox">
            { children }
        </div>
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

export default connect(null, mapDispatchToProps)(ModalBox);
