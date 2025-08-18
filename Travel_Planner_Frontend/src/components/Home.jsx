import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Slider from 'react-slick';
import './Home.css';
import TrendingPlaces from './TrendingPlaces';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Custom Arrows
function NextArrow(props) {
  const { className, style, onClick } = props;
  
  return (
    <div
      className={className}
      style={{
        ...style,
        display: "flex",
        right: "15px",
        zIndex: 5,
        background: "rgba(255,255,255,0.2)",
        borderRadius: "50%",
        width: "80px",
        height: "80px",
        justifyContent: "center",
        alignItems: "center",
      }}
      onClick={onClick}
    />
  );
}

function PrevArrow(props) {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      style={{
        ...style,
        display: "flex",
        left: "15px",
        zIndex: 5,
        background: "rgba(255,255,255,0.2)",
        borderRadius: "50%",
        width: "80px",
        height: "80px",
        justifyContent: "center",
        alignItems: "center",
      }}
      onClick={onClick}
    />
  );
}

function Home() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('Traveler');
  const token = localStorage.getItem('token');


  useEffect(() => {
    const user = localStorage.getItem('username') || 'Traveler';
    setUsername(user);
  }, []);

  const settings = {
    dots: true,
    infinite: false,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    swipe: true,
    arrows: true,
    adaptiveHeight: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };

  return (
    <div className="home-slider-container">
      <Slider {...settings}>
        {/* Slide 1: Hero */}
       {/* Slide 1: Hero */}
<div className="slide">
  <div className="hero-section d-flex justify-content-center align-items-center text-white text-center">
    <div className="hero-overlay p-4 rounded">
      {token ? (
        <>
          <h1 className="display-4 fw-bold mb-3">Welcome back, {username}!</h1>
          <p className="lead mb-4">Let your journey begin — we plan it, you live it.</p>
        </>
      ) : (
        <>
          <h1 className="display-4 fw-bold mb-3">Welcome to Travel Planner</h1>
          <p className="lead mb-4">Please log in or register to start your journey.</p>
        </>
      )}
      <button
        className="btn btn-light px-4 py-2 fs-5 rounded-pill"
        onClick={() => navigate('/create-trip')}
        disabled={!token}
        title={token ? '' : 'Login required'}
      >
        Start Planning
      </button>
    </div>
  </div>
</div>


        {/* Slide 2: Trending Places */}
        <div className="slide full-slide-background">
          <TrendingPlaces />
        </div>
      </Slider>
    </div>
  );
}

export default Home;
