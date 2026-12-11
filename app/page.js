import Link from 'next/link';
import Image from 'next/image';
import advisor from '../assets/advisor-cutout-hd.png';
import BrandName from './brand-name';

export default function HomePage() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="hero-greeting">Hi, I’m</p>
          <h1 id="hero-title">Jasmin Jasmin</h1>
          <p className="role"><span>Financial advisor</span></p>
          <p className="intro">
            I help Filipino families understand <BrandName /> insurance and plan for the people who depend on them.
          </p>
          <div className="hero-actions">
            <Link className="button" href="/contact">Let’s talk <span aria-hidden="true">↗</span></Link>
            <Link className="text-link" href="/plans">Explore plans</Link>
          </div>
        </div>
        <div className="hero-portrait">
          <Image src={advisor} alt="Illustrative financial advisor portrait" sizes="(max-width: 720px) 80vw, (max-width: 1200px) 42vw, 672px" loading="eager" />
        </div>
      </div>
    </section>
  );
}
