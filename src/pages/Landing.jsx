import { useNavigate } from 'react-router-dom';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: '40px 20px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', height: '667px' }}>
      <h1 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '12px' }}>Welcome to PopX</h1>
      <p style={{ color: '#666', fontSize: '14px', marginBottom: '32px', lineHeight: '1.5' }}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
      </p>
      <button
        onClick={() => navigate('/register')}
        style={{
          width: '100%', padding: '14px', backgroundColor: '#6C25FF',
          color: '#fff', border: 'none', borderRadius: '6px',
          fontSize: '16px', fontWeight: '500', cursor: 'pointer', marginBottom: '12px'
        }}
      >
        Create Account
      </button>
      <button
        onClick={() => navigate('/login')}
        style={{
          width: '100%', padding: '14px', backgroundColor: '#DDD6FF',
          color: '#000', border: 'none', borderRadius: '6px',
          fontSize: '16px', fontWeight: '500', cursor: 'pointer'
        }}
      >
        Already Registered? Login
      </button>
    </div>
  );
}