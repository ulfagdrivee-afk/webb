import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';

const CATEGORIES = ['Semua', 'Teknologi', 'Olahraga', 'Kesehatan', 'Travel'];

const Discover = () => {
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [activeCat, setActiveCat] = useState('Semua');
  const [listData, setListData] = useState([]);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  // Fungsi Debounce Penggetikan
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 500);
    return () => clearTimeout(timer);
  }, [search]);

  // Reset list data jika kategori berubah
  useEffect(() => {
    setListData([]);
    loadMoreArticles(true);
  }, [debouncedSearch, activeCat]);

  const loadMoreArticles = async (isReset = false) => {
    setLoading(true);
    await new Promise(res => setTimeout(res, 600)); // Simulasi load data API

    const mockData = Array.from({ length: 4 }).map((_, i) => ({
      id: `disc-${Date.now()}-${i}`,
      title: `Kumpulan Berita Menarik Terkait ${activeCat} Seri Ke-${i + 1}`,
      category: activeCat === 'Semua' ? 'Umum' : activeCat,
      thumbnail: 'https://picsum.photos/id/20/100/100'
    }));

    setListData(prev => isReset ? mockData : [...prev, ...mockData]);
    setLoading(false);
  };

  // Mekanisme Pemicu Infinite Scroll Otomatis
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !loading) loadMoreArticles();
    }, { threshold: 0.5 });

    if (bottomRef.current) observer.observe(bottomRef.current);
    return () => observer.disconnect();
  }, [loading]);

  return (
    <Layout title="Temukan">
      <input 
        type="text" 
        className="search-box" 
        placeholder="🔍 Cari topik berita hangat hari ini..." 
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="category-bar">
        {CATEGORIES.map(cat => (
          <button 
            key={cat} 
            className={`btn-cat ${activeCat === cat ? 'active' : ''}`}
            onClick={() => setActiveCat(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {listData.map(item => (
        <Link to={`/article/${item.id}`} key={item.id} className="card-feed">
          <img src={item.thumbnail} alt="" />
          <div className="card-text">
            <span className="category-tag">{item.category}</span>
            <h3>{item.title}</h3>
          </div>
        </Link>
      ))}

      <div ref={bottomRef} style={{ textAlign: 'center', padding: '16px 0', fontSize: '11px', color: '#9ca3af' }}>
        {loading ? 'Sedang mengambil data...' : 'Gulingkan layar ke bawah'}
      </div>
    </Layout>
  );
};

export default Discover;