import { useEffect, useState } from 'react';
import './App.css';
import { getContactsList } from './api/api';
import { useFetch } from './hooks/useFetch';
import axios from 'axios';

axios.defaults.baseURL = 'http://localhost:3030/';

function App() {
  const [data, setData] = useState([]);
  const [isPostLoading, setIsPostLoading] = useState([]);
  const { data: contacts, isLoading, error } = useFetch('contacts');

  useEffect(() => {
    setData(contacts);
  }, [contacts]);

  const addContact = async () => {
    setIsPostLoading(true);
    const payload = {
      name: 'Poly',
      lastName: 'Skywalker',
      about: 'lorem epsum dolor sit amet, consectetur adip',
    };
    const response = await axios.post('contacts', payload);
    console.log(response);
    setData(prev => [...prev, response.data]);
    setIsPostLoading(false);
  };

  if (error) {
    return <div>Something went wrong {error}</div>;
  }

  const deleteContact = async id => {
    await axios.delete(`contacts/${id}`);
    setData(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div>
      <header>
        <h1>Contacts</h1>
      </header>
      <main>
        <ul>
          {isLoading ? (
            <div>Loading...</div>
          ) : (
            data?.map(contact => (
              <li key={contact.id} style={{ display: 'flex', gap: '10px' }}>
                <p>
                  {contact.name} {contact.lastName}
                </p>
                <button
                  onClick={() => deleteContact(contact.id)}
                  style={{ height: '25px' }}
                >
                  Delete
                </button>
              </li>
            ))
          )}
        </ul>
        <button onClick={addContact}>Add</button>
      </main>
    </div>
  );
}

export default App;
