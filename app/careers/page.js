import Link from 'next/link';

export const metadata = { title: 'Careers and Mentorship | Isabel Reyes' };

export default function CareersPage() {
  return (
    <section className="band careers-page" id="careers" aria-labelledby="careers-title">
      <div className="wrap careers-layout">
        <div className="careers-opening">
          <h1 id="careers-title">Careers and Mentorship</h1>
          <div className="careers-introduction">
            <h2>Thinking about becoming a financial advisor? Let’s talk.</h2>
            <p>You don’t need to have every answer before reaching out. Tell me about your background, what you’re looking for, and what you’d like to understand about the role.</p>
            <p>We can start with a conversation about the work, the learning involved, and whether it fits your goals.</p>
            <Link className="button" href="/contact?service=careers">Talk to me about a career <span aria-hidden="true">↗</span></Link>
          </div>
        </div>

        <section className="career-conversation" aria-labelledby="career-conversation-title">
          <h2 id="career-conversation-title">What we can talk about</h2>
          <div className="career-topics">
            <article>
              <h3>The day-to-day role</h3>
              <p>Get a clearer picture of client conversations, understanding protection needs, explaining options, and providing ongoing support.</p>
            </article>
            <article>
              <h3>Getting started</h3>
              <p>Bring your questions about entry requirements, training, time commitments, and the steps involved in exploring the opportunity.</p>
            </article>
            <article>
              <h3>Learning and mentorship</h3>
              <p>Share the skills you want to build and the guidance you’re looking for, so we can discuss what support would be useful to you.</p>
            </article>
          </div>
          <Link className="text-link" href="/contact?service=careers">Ask me your first question <span aria-hidden="true">↗</span></Link>
        </section>
      </div>
    </section>
  );
}
