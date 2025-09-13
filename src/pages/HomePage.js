import { useState } from 'react';
import Button from '../component/Button';
import Header from '../component/Header';

function HomePage({ dispatch }) {
  const [name, setName] = useState('');
  const [mail, setMail] = useState('');
  const [number, setNumber] = useState('');

  return (
    <div className="page">
      <Header
        head={'Personal info'}
        info={'Please provide your name, email address, and phone number.'}
      />
      <form
        className="data"
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        <label htmlFor="Name">Name</label>
        <input
          type="text"
          value={name}
          id="Name"
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Stephen King"
          required
        />
        <label htmlFor="email">Email Address </label>
        <input
          type="email"
          value={mail}
          onChange={(e) => setMail(e.target.value)}
          id="email"
          placeholder="e.g. stephenking@lorem.com"
        />
        <label htmlFor="number">Phone Number</label>
        <input
          type="text"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          id="number"
          placeholder="e.g. +1 234 567 890"
        />

        <Button
          onClick={(e) => {
            e.preventDefault();
            dispatch({ type: 'selectPlan', payload: 1 });
          }}
        >
          Next Step
        </Button>
      </form>
    </div>
  );
}

export default HomePage;
