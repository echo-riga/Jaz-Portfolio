import Link from 'next/link';
import CareerGallery from './career-gallery';

export const metadata = { title: 'Careers and Mentorship | Jasmin Jasmin' };

const benefits = [
  'Performance-based income',
  'Flexible working hours',
  'One-on-one mentorship and coaching',
  'Leadership and recognition opportunities',
];
const qualifications = [
  '23 to 45 years old',
  'Four-year bachelor’s degree',
  'Coachable and goal-oriented',
  'Passionate about helping others',
];

export default function CareersPage() {
  return (
    <section className="band careers-page" id="careers" aria-labelledby="careers-title">
      <div className="wrap careers-layout">
        <header className="careers-opening">
          <h1 id="careers-title">Careers and Mentorship</h1>
          <div className="careers-introduction">
            <h2>Thinking about becoming a financial advisor? Let’s talk.</h2>
            <p>You don’t need to have every answer before reaching out. Tell me about your background, what you’re looking for, and what you’d like to understand about the role.</p>
            <p>We can start with a conversation about the work, the learning involved, and whether it fits your goals.</p>
            <Link className="button" href="/contact?service=careers">Talk to me about a career <span aria-hidden="true">↗</span></Link>
          </div>
        </header>
        <section className="career-conversation" aria-labelledby="career-conversation-title">
          <h2 id="career-conversation-title">What we can talk about</h2>
          <div className="career-topics">
            <article>
              <h3>The day-to-day role</h3>
              <p>Client conversations, understanding protection needs, explaining options, and ongoing support.</p>
            </article>
            <article>
              <h3>Getting started</h3>
              <p>Entry requirements, training, time commitments, and your first steps.</p>
            </article>
            <article>
              <h3>Learning and mentorship</h3>
              <p>The skills you want to build and the personal guidance to help you grow.</p>
            </article>
          </div>
        </section>
        <div className="career-requirements">
          <section aria-labelledby="career-benefits-title">
            <h2 id="career-benefits-title">Career benefits</h2>
            <ul>{benefits.map(benefit => <li key={benefit}>{benefit}</li>)}</ul>
          </section>
          <section aria-labelledby="career-qualifications-title">
            <h2 id="career-qualifications-title">Basic qualifications</h2>
            <ul>{qualifications.map(qualification => <li key={qualification}>{qualification}</li>)}</ul>
          </section>
        </div>
        <CareerGallery />
        <div className="career-footer">
          <p>Curious about the role? Let’s talk.</p>
          <Link className="button" href="/contact?service=careers">Talk to me about a career <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </section>
  );
}
