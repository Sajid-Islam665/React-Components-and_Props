import React from 'react';
import Header from './components/Header';
import UserCard from './components/UserCard';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <UserCard name="Sajid Islam" role="Frontend Developer" />
      <UserCard name="Alii Khan" role="Backend Developer" />
    </div>
  );
}

export default App;