import React from 'react';
import './home.css';

const RegistrationForm = ({
  name,
  city,
  password,
  email,
  handleChangePassword,
  handleChangeCity,
  handleChangeName,
  handleChangeEmail,
  OnSubmitForm,
}) => {
  const checkPass = pass => {
    const beginWithoutDigit = /^\D.*$/;
    const withoutSpecialChars = /^[^-()/]*$/;
    const containsLetters = /^.*[a-zA-Z]+.*$/;

    return (
      beginWithoutDigit.test(pass) &&
      withoutSpecialChars.test(pass) &&
      containsLetters.test(pass)
    );
  };

  const checkEmail = email => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
  };

  const ValidForm = () => {
    return checkEmail(email) && checkPass(password);
  };

  return (
    <div className='block'>
      <p>Registration Form</p>
      <form>
        <div className='formInput'>
          <label>Name</label>
          <input
            value={name}
            onChange={event => handleChangeName(event)}
          ></input>
        </div>
        <div className='formInput'>
          <label>City</label>
          <input
            value={city}
            onChange={event => handleChangeCity(event)}
          ></input>
        </div>
        <div className='formInput'>
          <label>Email</label>
          <input
            value={email}
            onChange={event => handleChangeEmail(event)}
          ></input>
        </div>
        <div className='formInput'>
          <label>Password</label>
          <input
            value={password}
            onChange={event => handleChangePassword(event)}
          ></input>
        </div>
        {ValidForm() && <button onClick={OnSubmitForm}>Save</button>}
      </form>
    </div>
  );
};

export default RegistrationForm;
