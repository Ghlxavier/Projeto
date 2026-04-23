import './ui.css';
import React from 'react';

type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export default function Input(props: InputProps) {
  return <input className="ui-input" {...props} />;
}
