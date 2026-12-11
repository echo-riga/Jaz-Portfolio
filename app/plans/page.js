import PlanGallery from './plan-gallery';

export const metadata = { title: 'Plans and Solutions | Isabel Reyes' };

export default function PlansPage() {
  return (
    <section className="band scroll-story plans-page" id="plans" aria-labelledby="plans-title">
      <PlanGallery />
    </section>
  );
}
