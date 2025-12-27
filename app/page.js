'use client';

import Countdown from '../components/Countdown';
import CanvasParticles from '../components/CanvasParticles';
import SocialLinks from '../components/SocialLinks';
import ProgressBar from '../components/ProgressBar';
import DualQRSection from '../components/DualQRSection';
import './globals.css';

export default function Home() {
  const targetDate = new Date('2026-02-01T00:00:00');

  return (
    <div className="main-layout">
      <div className="left-section">
        <CanvasParticles />
        <div className="coming-soon-container">
          <div className="content">
            <h1 className="logo">ByteTronic Experience Launching Soon!</h1>
            <p className="subtitle">Our Bytetrons are hard at work behind the scenes, building something truly byte-sized and brilliant. </p>

            <Countdown targetDate={targetDate} />

            <ProgressBar />

            <SocialLinks />
          </div>
        </div>
      </div>

      <div className="right-section">
        <div className="company-info">
          <h2 className="company-name">ByteTronic Tech Inc.</h2>
          <p className="company-tagline">Innovating Tomorrow, Today</p>
          <div className="company-description">
            <p>
              At ByteTronic Tech Inc., we are dedicated to pushing the boundaries
              of technology and innovation. Our mission is to create cutting-edge
              solutions that transform the way businesses operate and people connect.
            </p>
            <p>
              With a team of passionate experts and visionaries, we&apos;re building
              the future of digital experiences. Stay tuned as we prepare to
              unveil something extraordinary.
            </p>
          </div>

          <DualQRSection />
        </div>
      </div>
    </div>
  );
}
