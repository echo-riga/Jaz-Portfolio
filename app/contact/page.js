import { plans } from '../plans/plan-data';
import ContactForm from './contact-form';

export const metadata = { title: 'Get in Touch | Jasmin Jasmin' };

export default async function ContactPage({ searchParams }) {
  const query = await searchParams;
  const selectedPlan = plans.find(plan => plan.name === query?.plan);
  const serviceTopics = { family: 'Family protection', health: 'Health coverage', future: 'Education and retirement', careers: 'Careers and mentorship' };
  const selectedService = typeof query?.service === 'string' && Object.hasOwn(serviceTopics, query.service) ? serviceTopics[query.service] : '';
  const isCareerInquiry = !selectedPlan && query?.service === 'careers';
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
              <span className="eyebrow">{isCareerInquiry ? 'Your career conversation' : 'Your service inquiry'}</span>
              <strong>{selectedService}</strong>
            </div>
          )}
          <p>{isCareerInquiry
            ? 'Tell me a little about yourself, what interests you about financial advising, and the questions you’d like to ask. Let’s start there.'
            : 'Bring a question, a goal, or a policy you’d like to understand. Send me a message so we can talk through your options.'}</p>
          {!isCareerInquiry && <a className="text-link" href="https://www.prulifeuk.com.ph/en/customer-support/contact-us/">Contact an advisor directly <span aria-hidden="true">↗</span></a>}
        </div>
        </div>
        <ContactForm key={selectedPlan?.name || selectedService || 'general'} selectedPlan={selectedPlan?.name} inquiryTopic={selectedService} planNames={plans.map(plan => plan.name)} />
      </div>
    </section>
  );
}
