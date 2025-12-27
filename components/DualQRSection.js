'use client';

import Image from 'next/image';

export default function DualQRSection() {
  return (
    <div className="qr-section-dual">
      <div className="qr-card">
        <h3 className="qr-heading qr-heading-pulse">Scan to Indulge into Byte-Verse</h3>
        <div className="qr-placeholder">
          <div className="qr-placeholder-content">
            <Image src="/Images/Qr Code.svg" alt="QR Code for Social Media" width={150} height={150} />
          </div>
        </div>
      </div>

      <div className="qr-card">
        <h3 className="qr-heading qr-heading-rotate">Meet Maximux!</h3>
        <div className="qr-placeholder">
          <div className="qr-placeholder-content">
            <Image src="/Images/Maximus Qr Code.svg" alt="QR Code for Maximux" width={150} height={150} />
          </div>
        </div>
      </div>
    </div>
  );
}
