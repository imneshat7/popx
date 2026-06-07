import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

const Field = ({ label, name, type = 'text', required, value, onChange }) => (
  <div style={{ position: 'relative', marginBottom: '20px' }}>
    <label style={{ position: 'absolute', top: '-10px', left: '12px', fontSize: '12px', color: '#6C25FF', backgroundColor: '#f7f8f9', padding: '0 4px' }}>
      {label}{required && '*'}
    </label>
    <input
      name={name} value={value} onChange={onChange} type={type}
      placeholder="Marry Doe"
      style={{ width: '100%', padding: '14px 12px', border: '1px solid #ccc', borderRadius: '6px', fontSize: '14px', backgroundColor: '#f7f8f9' }}
    />
  </div>
);

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: '', phone: '', email: '', password: '', company: '', isAgency: 'yes'
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div style={{ padding: '40px 20px', backgroundColor: '#f7f8f9', minHeight: '667px' }}>
      <h1 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '24px' }}>
        Create your<br />PopX account
      </h1>

      <Field label="Full Name" name="fullName" value={form.fullName} onChange={handleChange} required />
      <Field label="Phone number" name="phone" value={form.phone} onChange={handleChange} required />
      <Field label="Email address" name="email" value={form.email} onChange={handleChange} required />
      <Field label="Password" name="password" type="password" value={form.password} onChange={handleChange} required />
      <Field label="Company name" name="company" value={form.company} onChange={handleChange} />

      <p style={{ fontSize: '13px', marginBottom: '10px' }}>Are you an Agency?*</p>
      <div style={{ display: 'flex', gap: '20px', marginBottom: '32px' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px' }}>
          <input type="radio" name="isAgency" value="yes" checked={form.isAgency === 'yes'} onChange={handleChange} style={{ accentColor: '#6C25FF' }} />
          Yes
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px' }}>
          <input type="radio" name="isAgency" value="no" checked={form.isAgency === 'no'} onChange={handleChange} style={{ accentColor: '#6C25FF' }} />
          No
        </label>
      </div>

      <button
        onClick={() => navigate('/account')}
        style={{
          width: '100%', padding: '14px', backgroundColor: '#6C25FF',
          color: '#fff', border: 'none', borderRadius: '6px',
          fontSize: '16px', fontWeight: '500', cursor: 'pointer'
        }}
      >
        Create Account
      </button>
    </div>
  );
}