import React, { useContext } from 'react';
import { useParams } from 'react-router-dom';
import Layout from '../components/Layout';
import { AppContext } from '../context/AppContext';

const ArticleDetail = () => {
  const { id } = useParams();
  const { bookmarks, toggleBookmark } = useContext(AppContext);

  const articleData = {
    id,
    title: 'Perkembangan AI Generatif Merubah Konstruksi Pola Kerja Secara Drastis',
    category: 'Teknologi',
    author: 'Admin Redaksi',
    date: '14 Juni 2026',
    thumbnail: 'https://picsum.photos/id/180/400/250',
    content: 'Kecerdasan buatan terintegrasi penuh kini memasuki lini produksi perangkat lunak massal secara real-time. Kehadiran teknologi ini memangkas waktu kerja konvensional developer dari hitungan hari menjadi hanya hitungan menit untuk eksekusi logika backend dasar.'
  };

  const isSaved = bookmarks.some(b => b.id === articleData.id);

  return (
    <Layout title="Baca Berita" showBack={true}>
      <img src={articleData.thumbnail} className="detail-img" alt="" />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
        <h1 className="detail-title">{articleData.title}</h1>
      <button onClick={() => toggleBookmark(articleData)} style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer' }}>
          {isSaved ? '🔖' : '⬜'}
        </button>
      </div>
      <div className="detail-meta">
        <span style={{ color: '#3b82f6', fontWeight: '700', marginRight: '8px' }}>{articleData.category}</span> 
        Oleh {articleData.author} • {articleData.date}
      </div>
      <p className="detail-p">{articleData.content}</p>
    </Layout>
  );
};

export default ArticleDetail;