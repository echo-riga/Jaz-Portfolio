import PlanGallery from './plan-gallery';

export const metadata = { title: 'Plans and Solutions | Jasmin Jasmin' };

export default function PlansPage() {
  return (
    <section className="band scroll-story plans-page" id="plans" aria-labelledby="plans-title">
      <PlanGallery />
    </section>
  );
}
