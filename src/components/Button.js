import React from 'react';
import './Button.css';

const Button = ({collback, children}) => {
  return (
    <button onClick={() => collback()} className="Button">
        {children}
    </button>
  );
}

export default Button;
