import React from 'react';
import { Link } from 'react-router-dom';
import './Button.css';

const Button = ({ text, to, onClick, variant = 'primary', type = 'button' }) => {
  if (to) {
    return (
      <Link to={to} className={`btn btn-${variant} gold-glow`}>
        {text}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={`btn btn-${variant} gold-glow`}>
      {text}
    </button>
  );
};

export default Button;