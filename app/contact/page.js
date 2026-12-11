import { plans } from '../plans/plan-data';
import ContactForm from './contact-form';

export const metadata = { title: 'Get in Touch | Isabel Reyes' };

export default async function ContactPage({ searchParams }) {
  const query = await searchParams;
  const selectedPlan = plans.find(plan => plan.name === query?.plan);
  const serviceTopics = { family: 'Family protection', health: 'Health coverage', future: 'Education and retirement' };
  const selectedService = typeof query?.service === 'string' && Object.hasOwn(serviceTopics, query.service) ? serviceTopics[query.service] : '';
  return (
    <section className="band contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap contact-layout">
        <div className="contact-introduction">
        <h1 id="contact-title">Get in Touch</h1>
        <div className="section-copy">
          {selectedPlan && (
            <div className="contact-plan">
              <span className="eyebrow">Your plan inquiry</span>
              <strong>{selectedPlan.name}</strong>
            </div>
          )}
          {!selectedPlan && selectedService && (
            <div className="contact-plan">
              <span className="eyebrow">Your service inquiry</span>
              <strong>{selectedService}</strong>
            </div>
          )}
          <p>Bring a question, a goal, or a policy you’d like to understand. Connect with an advisor to talk through your options.</p>
          <a className="text-link" href="https://www.prulifeuk.com.ph/en/customer-support/contact-us/">Contact an advisor directly <span aria-hidden="true">↗</span></a>
        </div>
        </div>
        <ContactForm key={selectedPlan?.name || selectedService || 'general'} selectedPlan={selectedPlan?.name} inquiryTopic={selectedService} planNames={plans.map(plan => plan.name)} />
      </div>
    </section>
  );
}
