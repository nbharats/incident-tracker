import { useState } from 'react';

const API = 'http://localhost:5000/api';
const NEXT = { Open: 'Investigating', Investigating: 'Resolved', Resolved: 'Investigating' };

export default function App() {
  const [token, setToken] = useState('');
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');

  async function call(path, method = 'GET', body, auth = token) {
    setError('');
    try {
      const res = await fetch(API + path, {
        method,
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${auth}` },
        body: body && JSON.stringify(body),
      });
      const data = res.status === 204 ? {} : await res.json();
      if (!res.ok) throw new Error(data.error);
      return data;
    } catch (e) {
      setError(e.message);
    }
  }

  const load = async (auth) => setItems((await call('/incidents', 'GET', null, auth)) || []);

  async function signIn(e) {
    e.preventDefault();
    const form = Object.fromEntries(new FormData(e.target));
    const data = await call(`/auth/${e.nativeEvent.submitter.value}`, 'POST', form);
    if (data) { setToken(data.token); load(data.token); }
  }

  async function create(e) {
    e.preventDefault();
    const form = e.target;
    if (await call('/incidents', 'POST', Object.fromEntries(new FormData(form)))) {
      form.reset();
      load();
    }
  }

  const change = async (id, method, body) => {
    await call(`/incidents/${id}`, method, body);
    load();
  };

  return (
    <main>
      <h1>Incident Tracker</h1>
      <p style={{ color: 'red' }}>{error}</p>
      {!token ? (
        <form onSubmit={signIn}>
          <input name="name" placeholder="Name (register only)" />
          <input name="email" type="email" placeholder="Email" required />
          <input name="password" type="password" placeholder="Password" required />
          <button value="login">Login</button>
          <button value="register">Register</button>
        </form>
      ) : (
        <>
          <form onSubmit={create}>
            <input name="title" placeholder="Incident title" required />
            <select name="severity">
              <option>Low</option><option>Medium</option><option>High</option><option>Critical</option>
            </select>
            <button>Add</button>
          </form>
          {items.map((i) => (
            <p key={i._id}>
              <b>{i.title}</b> | {i.severity} | {i.status}{' '}
              <button onClick={() => change(i._id, 'PATCH', { status: NEXT[i.status] })}>
                Move to {NEXT[i.status]}
              </button>
              <button onClick={() => change(i._id, 'DELETE')}>Delete</button>
            </p>
          ))}
        </>
      )}
    </main>
  );
}