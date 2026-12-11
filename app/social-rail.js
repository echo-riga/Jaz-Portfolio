import { socialLinks } from './social-links';

function SocialIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true" focusable="false">
      {name === 'facebook' && <path d="M13.8 22v-8.9h3l.5-3.5h-3.5V7.4c0-1 .3-1.7 1.8-1.7h1.9V2.5a25 25 0 0 0-2.8-.2c-2.8 0-4.6 1.7-4.6 4.8v2.5H7v3.5h3.1V22z" />}
      {name === 'messenger' && <path d="M12 2C6.5 2 2 6.1 2 11.3c0 2.9 1.4 5.5 3.6 7.2V22l3.4-1.9c.9.3 1.9.4 3 .4 5.5 0 10-4.1 10-9.2S17.5 2 12 2zm1 12.5-2.6-2.8-5.1 2.8 5.6-6 2.7 2.8 5.1-2.8z" />}
      {name === 'linkedin' && <path d="M20.5 2h-17C2.7 2 2 2.7 2 3.5v17c0 .8.7 1.5 1.5 1.5h17c.8 0 1.5-.7 1.5-1.5v-17c0-.8-.7-1.5-1.5-1.5zM8 19H5V9.5h3zM6.5 8.2a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4zM19 19h-3v-4.6c0-1.1 0-2.5-1.5-2.5s-1.7 1.2-1.7 2.4V19h-3V9.5h2.9v1.3c.4-.8 1.4-1.6 2.8-1.6 3 0 3.5 2 3.5 4.5z" />}
      {name === 'email' && <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 6 9 7 9-7" /></g>}
    </svg>
  );
}

export default function SocialRail() {
  return (
    <aside className="social-rail" aria-label="Social profiles">
      {socialLinks.map(social => social.href ? (
        <a key={social.id} href={social.href} aria-label={social.label} title={social.label}
          target={social.href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer">
          <SocialIcon name={social.id} />
        </a>
      ) : (
        <span key={social.id} className="social-link-pending" role="img" aria-label={`${social.label} profile link to be added`} title={`${social.label} link to be added`}>
          <SocialIcon name={social.id} />
        </span>
      ))}
    </aside>
  );
}
