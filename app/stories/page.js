export const metadata = { title: 'Client Stories | Jasmin Jasmin' };

const reviews = [
  { name: 'Mara L.', initials: 'ML', topic: 'Family protection', comment: 'With our first child on the way, I wanted to know which bills my salary covered. Writing them down together made our next steps clearer.' },
  { name: 'Paolo S.', initials: 'PS', topic: 'Health coverage', comment: 'I brought my employee benefits booklet. It helped to go through the terms one at a time and leave with questions I could take back to HR.' },
  { name: 'Lina R.', initials: 'LR', topic: 'Education planning', comment: 'We worked backward from the year my daughter starts college. Having a date in mind made the conversation much easier.' },
  { name: 'Carlo D.', initials: 'CD', topic: 'OFW family planning', comment: 'Working overseas, I wanted a clearer picture of what my family would need if I could no longer send money home. We started with their monthly expenses and the coverage I already had.' },
  { name: 'Bea M.', initials: 'BM', topic: 'First-time insurance', comment: 'I had never compared insurance plans before. Having the payment terms, benefits, and exclusions explained in plain language helped me know what to ask before making a decision.' },
  { name: 'Ramon V.', initials: 'RV', topic: 'Retirement planning', comment: 'Retirement always felt far away until we put my goals on a timeline. We talked about everyday expenses, existing savings, and what I still needed to prepare for.' },
  { name: 'Andrea C.', initials: 'AC', topic: 'Freelancer protection', comment: 'My income changes from month to month. I appreciated starting with a realistic budget and discussing payments I could keep up with during quieter months.' },
  { name: 'Nico T.', initials: 'NT', topic: 'Coverage review', comment: 'I already had a policy but could not remember what it covered. Going through the documents together helped me understand the benefits and spot questions to clarify with the insurer.' },
  { name: 'Joy P.', initials: 'JP', topic: 'Growing family', comment: 'With a second child on the way, our priorities had changed. We reviewed who depended on our income and talked through how our protection needs might have changed too.' },
];

export default function StoriesPage() {
  return (
    <section className="band stories-page" aria-labelledby="stories-title">
      <div className="wrap stories-layout">
        <header className="stories-heading">
          <h1 id="stories-title">Client Stories</h1>
          <p className="review-note">Illustrative client stories. The people, experiences, and ratings shown here are fictional.</p>
        </header>
        <div className="stories-grid">
          {reviews.map(({ name, initials, topic, comment }) => (
            <article key={name} className="story-review" aria-label={`A story about ${topic.toLowerCase()}`}>
              <span className="stars" role="img" aria-label="5 out of 5 stars">★★★★★</span>
              <blockquote>{comment}</blockquote>
              <footer className="story-review-person">
                <span className="avatar" aria-hidden="true">{initials}</span>
                <div>
                  <strong>{name}</strong>
                  <span className="review-topic">{topic}</span>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
