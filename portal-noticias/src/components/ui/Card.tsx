import './ui.css';
import React from 'react';

export default function Card({ children }: { children: React.ReactNode }) {
  return <div className="ui-card">{children}</div>;
}