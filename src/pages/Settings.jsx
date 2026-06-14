import React, { useContext } from 'react';
import Layout from '../components/Layout';
import { AppContext } from '../context/AppContext';

const AVAILABLE_CATS = ['Teknologi', 'Olahraga', 'Kesehatan', 'Travel'];

const Settings = () => {
  const { theme, setTheme, preferences, setPreferences } = useContext(AppContext);

  const togglePref = (cat) => {
    setPreferences(prev => prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]);
  };

  return (
    <Layout title="Pengaturan">
      <div style={{ fontSize: '12px', fontWeight: '700', color: '#9ca3af', textTransform: 'uppercase', marginBottom: '8px' }}>Tema Aplikasi</div>
      <div className="setting-row" onClick={() => setTheme(theme === 'light' ? 'dark' : theme === 'dark' ? 'system' : 'light')}>
        <span style={{ fontSize: '13px', fontWeight: '500' }}>Mode Tampilan</span>
        <span style={{ textTransform: 'capitalize', fontSize: '13px', fontWeight: '700', color: '#3b82f6' }}>{theme}</span>
      </div>

      <div style={{ fontSize: '12px', fontWeight: '700', color: '#9ca3af', textTransform: 'uppercase', marginTop: '24px', marginBottom: '8px' }}>Minat Kategori</div>
      {AVAILABLE_CATS.map(cat => (
        <div key={cat} className="setting-row" onClick={() => togglePref(cat)}>
          <span style={{ fontSize: '13px', fontWeight: '500' }}>{cat}</span>
          <input type="checkbox" checked={preferences.includes(cat)} readOnly style={{ cursor: 'pointer' }} />
        </div>
      ))}
    </Layout>
  );
};

export default Settings;