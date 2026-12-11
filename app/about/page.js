import Link from 'next/link';
import { advisorProfile } from './profile';

export const metadata = { title: 'About Me | Jasmin Jasmin' };

export default function AboutPage() {
  return (
    <section className="band about-page" id="about" aria-labelledby="about-title">
      <div className="wrap about-layout">
        <div className="about-overview">
          <div className="about-introduction">
            <h1 id="about-title">About Me</h1>
            {advisorProfile.isSample && <p className="about-sample-note">Sample profile: figures, background, and recognition shown are for demonstration.</p>}
            <p className="about-profile-role"><span>Jasmin Jasmin · Financial advisor</span></p>
            <div className="about-copy">
              <p>I help families, OFWs, and professionals understand their options and prepare for the people and goals that matter most.</p>
              <p>I start by asking who depends on you, what you want to protect, and what you can comfortably set aside. Then we review your existing coverage and talk through the terms and costs at your pace.</p>
            </div>
            <Link className="text-link" href="/contact">Let’s talk <span aria-hidden="true">↗</span></Link>
          </div>

          <div className="about-milestones">
            <dl className="about-stats">
              <div>
                <dt>Years of Experience</dt>
                <dd>{advisorProfile.yearsExperience ?? '—'}</dd>
              </div>
              <div>
                <dt>Families, OFWs &amp;<br />Professionals Protected</dt>
                <dd>{advisorProfile.clientsProtected ?? '—'}</dd>
              </div>
            </dl>
            {(advisorProfile.yearsExperience === null || advisorProfile.clientsProtected === null) && (
              <p className="about-pending about-stats-note">Experience and client figures to be added.</p>
            )}
          </div>
        </div>

        <figure className="about-quote">
          <blockquote>A good financial plan starts with understanding the life you want to protect.</blockquote>
          <figcaption>My approach to financial planning</figcaption>
        </figure>

        <section className="about-section" aria-labelledby="credentials-title">
          <div className="about-section-heading">
            <h2 id="credentials-title">Background &amp;<br />Professional Credentials</h2>
          </div>
          <div className="about-credentials">
            {advisorProfile.credentials.map(credential => (
              <article className="about-credential" key={credential.title}>
                <h3>{credential.title}</h3>
                <p className={credential.detail ? undefined : 'about-pending'}>{credential.detail ?? credential.placeholder}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section" aria-labelledby="recognition-title">
          <div className="about-section-heading">
            <h2 id="recognition-title">Awards &amp; Recognition</h2>
          </div>
          <div className="about-awards">
            {advisorProfile.awards.length ? advisorProfile.awards.map(award => (
              <article className="about-award" key={`${award.title}-${award.year}`}>
                <span className="about-award-year">{award.year}</span>
                <h3>{award.title}</h3>
                <p>{award.organization}</p>
              </article>
            )) : (
              <div className="about-awards-placeholder">
                <div>
                  <h3>Recognition details to be added</h3>
                  <p>Add the award name, awarding organization, and year.</p>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </section>
  );
}
