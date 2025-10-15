
import React from 'react';
import Slider from 'react-slick';
const videos = [
  { id: "e0P_ZvcuEFo", title: "Cristiano Skills & Goals", thumbnail: `https://img.youtube.com/vi/e0P_ZvcuEFo/hqdefault.jpg` },
  { id: "EH6p_9wXq1M", title: "Cristiano – Goals Compilation", thumbnail: `https://img.youtube.com/vi/EH6p_9wXq1M/hqdefault.jpg` },
  { id: "Lrfl6iaO9vs", title: "Cristiano Ronaldo Full Life", thumbnail: `https://img.youtube.com/vi/Lrfl6iaO9vs/hqdefault.jpg` },
  { id: "OUKGsb8CFO0", title: "Cristiano Best Moments", thumbnail: `https://www.youtube.com/watch?v=LtsdrdtgvF0` },
  { id: "WKuc6w3Z1MA", title: "Ronaldo Ultimate Skills", thumbnail: `https://i.ytimg.com/vi/WKuc6w3Z1MA/hqdefault.jpghttps://youtu.be/teQwr1QwPWg?si=GVIH0VRfBSkzQRc6` },
];

function VideoCarousel() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        }
      }
    ]
  };

  const handleVideoClick = (videoId) => {
    // Optionnel: Ouvrir dans un modal ou nouvelle fenêtre
    window.open(`https://www.youtube.com/watch?v=${videoId}`, '_blank');
  };

  return (
    <div className="video-carousel-container">
      <h2 className="carousel-title">🎥 Vidéos Cristiano Ronaldo</h2>
      <Slider {...settings}>
        {videos.map((video) => (
          <div key={video.id} className="video-card">
            <div 
              className="video-thumbnail"
              onClick={() => handleVideoClick(video.id)}
            >
              <img
                src={video.thumbnail}
                alt={video.title}
                className="thumbnail-image"
              />
              <div className="play-overlay">
                <span className="play-icon">▶</span>
              </div>
            </div>
            <div className="video-info">
              <h3 className="video-title">{video.title}</h3>
              <button 
                className="watch-btn"
                onClick={() => handleVideoClick(video.id)}
              >
                Regarder
              </button>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default VideoCarousel;