import React, { useState } from 'react';
import './home.css';
import AccountCard from './AccountCard';
import RegistrationForm from './RegistrationFrom';

// const Home = () => {
//   const [value, useValue] = useState(0);

//1

//   const Change = () => {
//     useValue(value + 1);
//   };
//   return (
//     <div className='block'>
//       <p>Counter</p>
//       <p>{value}</p>
//       <button onClick={Change}>Click</button>
//     </div>
//   );
// };
// export default Home;

//2

const Home = () => {
  const [name, useName] = useState('');
  const [city, useCity] = useState('');
  const [email, useEmail] = useState('');
  const [password, usePassword] = useState('');
  const [acc, useAcc] = useState(false);

  const HandleChangeEmail = e => {
    useEmail(e.target.value);
  };

  const HandleChangeName = e => {
    useName(e.target.value);
  };

  const HandleChangeCity = e => {
    useCity(e.target.value);
  };

  const HandleChangePassword = e => {
    usePassword(e.target.value);
  };

  const OnSubmitForm = () => {
    useAcc(true);
  };

  return (
    <div className='block'>
      {acc ? (
        <AccountCard name={name} city={city} email={email} />
      ) : (
        <RegistrationForm
          handleChangePassword={HandleChangePassword}
          handleChangeCity={HandleChangeCity}
          handleChangeName={HandleChangeName}
          handleChangeEmail={HandleChangeEmail}
          OnSubmitForm={OnSubmitForm}
          name={name}
          city={city}
          password={password}
          email={email}
        />
      )}
    </div>
  );
};

export default Home;
