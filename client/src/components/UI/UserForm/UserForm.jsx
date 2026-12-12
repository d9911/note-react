import React, { useState, useContext } from 'react';
import { UserContext } from '../../../Context/User';
import '../PostForm/postForm.css';

function UserForm() {
  const { handleAuth } = useContext(UserContext);

  const [form, setForm] = useState({});
  const [loginToggle, setLoginToggle] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const switchTo = (login) => {
    setLoginToggle(login);
    setError('');
  };

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    // после входа AuthRoute сам переведет на заметки
    handleAuth(loginToggle, form).catch((err) => {
      setError(err.message);
      setBusy(false);
    });
  };

  return (
    <div className="auth">
      <form onSubmit={handleSubmit} className="post-form">
        <div className="tabs">
          <button type="button" aria-pressed={!loginToggle} onClick={() => switchTo(false)}>Create account</button>
          <button type="button" aria-pressed={loginToggle} onClick={() => switchTo(true)}>Sign in</button>
        </div>
        {!loginToggle && (
          <input type="text" value={form.name || ''} name="name" onChange={handleChange} placeholder="Name" aria-label="Name" autoComplete="name" required />
        )}
        <input type="email" value={form.email || ''} name="email" onChange={handleChange} placeholder="Email" aria-label="Email" autoComplete="email" required />
        <input
          type="password"
          value={form.password || ''}
          name="password"
          onChange={handleChange}
          placeholder="Password" aria-label="Password"
          autoComplete={loginToggle ? 'current-password' : 'new-password'}
          minLength={loginToggle ? undefined : 8}
          maxLength={loginToggle ? undefined : 72}
          required
        />
        {error && <p className="error" role="alert">{error}</p>}
        <button type="submit" className="primary" disabled={busy}>{loginToggle ? 'Sign in' : 'Create account'}</button>
      </form>
    </div>
  );
}

export default UserForm;
