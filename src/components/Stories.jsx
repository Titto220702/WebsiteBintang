import React from 'react';
import './Stories.css';
import j7shsardis from '../assets/images/j7shsardis.jpg';
import j7awdardis from '../assets/images/j7awdardis.jpg';
import j5ev from '../assets/images/j5ev.jpg';

const Stories = () => {
  const stories = [
    {
      id: 1,
      title: 'Urban Elegance',
      description: 'Pengalaman berkendara di perkotaan yang stylish dan nyaman bersama JAECOO.',
      image: j7shsardis,
      author: 'Ahmad Fahrudin'
    },
    {
      id: 2,
      title: 'Adventure Awaits',
      description: 'Menaklukkan berbagai medan dengan performa JAECOO yang tangguh.',
      image: j7awdardis,
      author: 'Siti Nurhaliza'
    },
    {
      id: 3,
      title: 'Family Journey',
      description: 'Perjalanan keluarga menjadi lebih menyenangkan dengan ruang kabin yang luas.',
      image: j5ev,
      author: 'Budi Santoso'
    }
  ];

  return (
    <section className="stories">
      <div className="container">
        <h2 className="section-title">JAECOO Stories</h2>
        <p className="section-subtitle">
          Kisah inspiratif dari para pemilik JAECOO yang telah merasakan pengalaman berkendara premium
        </p>
        
        <div className="stories-grid">
          {stories.map((story) => (
            <div key={story.id} className="story-card">
              <div className="story-image">
                <img src={story.image} alt={story.title} />
              </div>
              <div className="story-content">
                <h3>{story.title}</h3>
                <p>{story.description}</p>
                <div className="story-author">
                  <span>— {story.author}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stories;