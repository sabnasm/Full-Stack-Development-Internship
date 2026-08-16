import { useState, useEffect } from 'react';
import './index.css';

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [userName, setUserName] = useState(localStorage.getItem('userName') || '');
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const endpoint = isLogin ? 'http://localhost:3000/login' : 'http://localhost:3000/signup';
    const payload = isLogin ? { email, password } : { name, email, password };

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      if (isLogin) {
        setToken(data.token);
        setUserName(data.name);
        localStorage.setItem('token', data.token);
        localStorage.setItem('userName', data.name);
      } else {
        setIsLogin(true);
      }
    } catch (err) { setError(err.message); }
  };

  useEffect(() => {
    if (token) {
      fetch('http://localhost:3000/users', { headers: { Authorization: `Bearer ${token}` } })
        .then(res => res.json())
        .then(data => setUsers(data))
        .catch(() => setError("Failed to load users"));
    }
  }, [token]);

  return (
    <div className="card">
      {!token ? (
        <div>
          <h1>{isLogin ? 'Welcome Back' : 'Create Account'}</h1>
          <form onSubmit={handleSubmit}>
            {!isLogin && <input placeholder="Full Name" onChange={e => setName(e.target.value)} required />}
            <input type="email" placeholder="Email Address" onChange={e => setEmail(e.target.value)} required />
            <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} required />
            <button className="primary" type="submit">{isLogin ? 'Login' : 'Sign Up'}</button>
          </form>
          <p className="switch-text" onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? "Don't have an account? <span>Sign up</span>" : "Already have an account? <span>Login</span>"}
          </p>
        </div>
      ) : (
        <div>
          <div className="header-flex">
            <h2>Hello, {userName}!</h2>
            <button className="logout" onClick={() => { setToken(''); localStorage.clear(); }}>Logout</button>
          </div>
          <h3 style={{ color: '#555', fontSize: '15px', marginBottom: '10px' }}>Registered Users:</h3>
          <div>
            {users.map(u => (
              <div key={u.id} className="user-item">
                <strong>{u.name}</strong>
                <span style={{ color: '#777', fontSize: '13px' }}>{u.email}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default App;