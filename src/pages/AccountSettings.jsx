export default function AccountSettings() {
  return (
    <div style={{ backgroundColor: '#f7f8f9', minHeight: '667px' }}>
      <div style={{ padding: '20px', borderBottom: '1px solid #e0e0e0', backgroundColor: '#fff' }}>
        <h2 style={{ fontSize: '16px', fontWeight: '600' }}>Account Settings</h2>
      </div>

      <div style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px', borderBottom: '1px dashed #ccc', backgroundColor: '#fff' }}>
        <div style={{ position: 'relative' }}>
          <img
            src="https://randomuser.me/api/portraits/women/44.jpg"
            alt="profile"
            style={{ width: '60px', height: '60px', borderRadius: '50%', objectFit: 'cover' }}
          />
          <div style={{
            position: 'absolute', bottom: 0, right: 0,
            backgroundColor: '#6C25FF', borderRadius: '50%',
            width: '20px', height: '20px', display: 'flex',
            alignItems: 'center', justifyContent: 'center'
          }}>
            <span style={{ color: '#fff', fontSize: '10px' }}>📷</span>
          </div>
        </div>
        <div>
          <p style={{ fontWeight: '600', fontSize: '15px' }}>Marry Doe</p>
          <p style={{ color: '#666', fontSize: '13px' }}>Marry@Gmail.Com</p>
        </div>
      </div>

      <div style={{ padding: '20px', backgroundColor: '#fff' }}>
        <p style={{ fontSize: '13px', color: '#444', lineHeight: '1.6' }}>
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>
      </div>
    </div>
  );
}