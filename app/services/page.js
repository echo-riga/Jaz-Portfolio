import Image from 'next/image';
import Link from 'next/link';
import family from '../../assets/family.jpg';
import health from '../../assets/health.jpg';
import education from '../../assets/education.jpg';

export const metadata = { title: 'My Services | Jasmin Jasmin' };

const services = [
  {
    title: 'Family protection',
    inquiry: 'family',
    description: 'Talk through who depends on your income and what life insurance could help cover.',
    image: family,
    alt: 'A family holding hands as they walk through a field.',
    credit: 'Jessica Rockowitz',
    source: 'https://unsplash.com/photos/a-family-walking-through-a-field-holding-hands-E2d9A3eoynk',
  },
  {
    title: 'Health coverage',
    inquiry: 'health',
    description: 'Review the benefits you already have and discuss where additional coverage may fit.',
    image: health,
    alt: 'A doctor talking with a patient during a consultation.',
    credit: 'National Cancer Institute',
    source: 'https://unsplash.com/photos/doctor-talking-to-patient-in-clinic-tl447mekwuQ',
  },
  {
    title: 'Education and retirement',
    inquiry: 'future',
    description: 'Put a timeline and budget around the milestones you want to prepare for.',
    image: education,
    alt: 'A person writing notes by hand.',
    credit: 'Julia Taubitz',
    source: 'https://unsplash.com/photos/a-person-writing-on-a-notepad-with-a-pen-ZBGANqQqHZQ',
  },
];

export default function ServicesPage() {
  return (
    <section className="band services-page" aria-labelledby="services-title">
      <div className="wrap services-layout">
        <header className="services-heading"><h1 id="services-title">My Services</h1></header>
        <div className="service-sections">
          {services.map(({ title, inquiry, description, image, alt, credit, source }, index) => (
            <article key={title} className="service-feature" aria-labelledby={`service-${inquiry}`}>
              <figure className="service-photo">
                <Image src={image} alt={alt} sizes="(max-width: 720px) 85vw, 45vw" />
                <figcaption><a className="photo-credit" href={source}>Photo by {credit}</a></figcaption>
              </figure>
              <div className="service-feature-copy">
                <span className="service-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <h2 id={`service-${inquiry}`}>{title}</h2>
                <p>{description}</p>
                <Link className="button" href={`/contact?service=${inquiry}`}>Let’s discuss your needs <span aria-hidden="true">↗</span></Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
