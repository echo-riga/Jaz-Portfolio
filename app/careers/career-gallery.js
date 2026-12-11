'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import mentorship from '../../assets/careers/mentorship.jpg';
import learning from '../../assets/careers/team-learning.jpg';
import events from '../../assets/careers/client-events.jpg';
import celebration from '../../assets/careers/team-celebration.jpg';

const photos = [
  { image: mentorship, caption: 'Hands-on mentorship' },
  { image: learning, caption: 'Learning together' },
  { image: events, caption: 'Client conversations' },
  { image: celebration, caption: 'Team celebrations' },
];

export default function CareerGallery() {
  const dialog = useRef(null);
  const [selected, setSelected] = useState(0);
  return (
    <section className="career-gallery" aria-labelledby="career-gallery-title">
      <h2 id="career-gallery-title">Life at Pru Life UK</h2>
      <div className="career-gallery-grid">
        {photos.map((photo, index) => (
          <button key={photo.caption} type="button" onClick={() => { setSelected(index); dialog.current.showModal(); }} aria-label={`View ${photo.caption.toLowerCase()} photo`}>
            <Image src={photo.image} alt={photo.caption} sizes="(max-width: 720px) 45vw, 25vw" />
            <span>{photo.caption} <span aria-hidden="true">↗</span></span>
          </button>
        ))}
      </div>
      <p className="career-gallery-credit">Photos from <a href="https://agnesmatienzo.vercel.app/" target="_blank" rel="noopener noreferrer">Agnes Matienzo’s portfolio</a>.</p>
      <dialog ref={dialog} className="career-photo-dialog" aria-label={photos[selected].caption} onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
        <button type="button" className="plan-dialog-close" aria-label="Close photo" onClick={() => dialog.current.close()}>×</button>
        <Image src={photos[selected].image} alt={photos[selected].caption} sizes="90vw" />
        <p>{photos[selected].caption}</p>
      </dialog>
    </section>
  );
}
