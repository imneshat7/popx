import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div style={{ padding: '40px 20px', height: '667px', backgroundColor: '#f7f8f9' }}>
      <h1 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '8px' }}>
        Signin to your<br />PopX account
      </h1>
      <p style={{ color: '#666', fontSize: '14px', marginBottom: '32px', lineHeight: '1.5' }}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
      </p>

      <div style={{ position: 'relative', marginBottom: '20px' }}>
        <label style={{ position: 'absolute', top: '-10px', left: '12px', fontSize: '12px', color: '#6C25FF', backgroundColor: '#f7f8f9', padding: '0 4px' }}>
          Email Address
        </label>
        <input
          name="email" value={form.email} onChange={handleChange}
          placeholder="Enter email address"
          style={{ width: '100%', padding: '14px 12px', border: '1px solid #ccc', borderRadius: '6px', fontSize: '14px', backgroundColor: '#f7f8f9' }}
        />
      </div>

      <div style={{ position: 'relative', marginBottom: '28px' }}>
        <label style={{ position: 'absolute', top: '-10px', left: '12px', fontSize: '12px', color: '#6C25FF', backgroundColor: '#f7f8f9', padding: '0 4px' }}>
          Password
        </label>
        <input
          name="password" value={form.password} onChange={handleChange}
          type="password" placeholder="Enter password"
          style={{ width: '100%', padding: '14px 12px', border: '1px solid #ccc', borderRadius: '6px', fontSize: '14px', backgroundColor: '#f7f8f9' }}
        />
      </div>

     <button
  onClick={() => navigate('/account')}
  style={{
    width: '100%', padding: '14px',
    backgroundColor: form.email && form.password ? '#6C25FF' : '#ccc',
    color: '#fff', border: 'none', borderRadius: '6px',
    fontSize: '16px', fontWeight: '500', cursor: 'pointer'
  }}
>
  Login
</button>
    </div>
  );
}