import Navigation from './navigation';
import SmoothScroll from './smooth-scroll';
import SocialRail from './social-rail';
import { motionBootstrap } from './motion-preference';
import '@radix-ui/themes/styles.css';
import './globals.css';

export const metadata = {
  title: 'Jasmin Jasmin | Financial Advisor',
  description: 'A sample financial advisor portfolio for Jasmin Jasmin, with insurance and financial planning information.',
};

export const viewport = {
  themeColor: '#c90030',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head><script id="motion-preference" dangerouslySetInnerHTML={{ __html: motionBootstrap }} /></head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Navigation />
        <SmoothScroll />
        <SocialRail />
        <main id="main" tabIndex={-1}>{children}</main>
      </body>
    </html>
  );
}
