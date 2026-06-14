import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { AppContext } from '../context/AppContext';

const Bookmarks = () => {
  const { bookmarks, toggleBookmark } = useContext(AppContext);

  return (
    <Layout title="Simpanan">
      {bookmarks.length === 0 ? (
        <div style={{ textAlign: 'center', color: '#9ca3af', padding: '40px 0', fontSize: '13px' }}>
          <p style={{ fontSize: '30px', marginBottom: '8px' }}>🔖</p>
          Belum ada artikel berita yang Anda simpan.
        </div>
      ) : (
        bookmarks.map(item => (
          <div key={item.id} style={{ position: 'relative' }}>
            <Link to={`/article/${item.id}`} className="card-feed">
              <img src={item.thumbnail || 'https://picsum.photos/id/10/100/100'} alt="" />
              <div className="card-text" style={{ paddingRight: '24px' }}>
                <span className="category-tag">{item.category}</span>
                <h3>{item.title}</h3>
              </div>
            </Link>
            <button 
              onClick={() => toggleBookmark(item)} 
              style={{ position: 'absolute', right: '12px', top: '36px', background: 'none', border: 'none', fontSize: '14px', cursor: 'pointer' }}
            >
              ❌
            </button>
          </div>
        ))
      )}
    </Layout>
  );
};

export default Bookmarks;