import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { AppContext } from '../context/AppContext';

const DUMMY_LATEST = [
  { id: '1', title: 'Kecerdasan Buatan Generatif 2026 Mampu Mengubah Pola Kerja Software Engineer', category: 'Teknologi' },
  { id: '2', title: 'Laga Final Semalam Berakhir Dramatis Melalui Adu Penalti Menegangkan', category: 'Olahraga' }
];

const DUMMY_RECOMMENDED = [
  { id: '3', title: 'Panduan Mengatur Pola Makan Sehat di Sela Kesibukan Kantor', category: 'Kesehatan', author: 'Dr. Hana', thumbnail: 'https://picsum.photos/id/102/100/100' },
  { id: '4', title: '5 Rekomendasi Gadget Terbaru yang Wajib Dimiliki Tahun Ini', category: 'Teknologi', author: 'Rian Tech', thumbnail: 'https://picsum.photos/id/160/100/100' },
  { id: '5', title: 'Keindahan Destinasi Wisata Tersembunyi di Indonesia Timur', category: 'Travel', author: 'Siti Rahma', thumbnail: 'https://picsum.photos/id/15/100/100' }
];

const Home = () => {
  const { preferences } = useContext(AppContext);
  const filteredList = DUMMY_RECOMMENDED.filter(item => preferences.includes(item.category));

  return (
    <Layout title="Beranda">
      <div className="section-title" style={{ color: '#ef4444' }}>🔴 Berita Terkini</div>
      <div className="horizontal-scroll">
        {DUMMY_LATEST.map(news => (
          <Link to={`/article/${news.id}`} key={news.id} className="card-breaking">
            <span style={{ fontSize: '9px', fontWeight: '700', backgroundColor: 'rgba(255,255,255,0.2)', padding: '4px 8px', borderRadius: '20px', width: 'max-content' }}>{news.category}</span>
            <p>{news.title}</p>
          </Link>
        ))}
      </div>

      <div className="section-title" style={{ marginTop: '24px' }}>✨ Rekomendasi Untuk Anda</div>
      {filteredList.map(item => (
        <Link to={`/article/${item.id}`} key={item.id} className="card-feed">
          <img src={item.thumbnail} alt="" />
          <div className="card-text">
            <span className="category-tag">{item.category}</span>
            <h3>{item.title}</h3>
            <span style={{ fontSize: '10px', color: '#9ca3af' }}>Oleh {item.author}</span>
          </div>
        </Link>
      ))}
    </Layout>
  );
};

export default Home;