'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { plans, planCategories } from './plan-data';
import ScrollStages from '../scroll-stages';

export default function PlanGallery() {
  const [viewed, setViewed] = useState(0);
  const [category, setCategory] = useState('all');
  const dialog = useRef(null);
  const detail = plans[viewed];
  const visiblePlans = category === 'all' ? plans : plans.filter(plan => plan.group === category);

  function openPlan(index) {
    setViewed(index);
    dialog.current.showModal();
  }

  return (
    <>
      <ScrollStages resetKey={category} className="plans-carousel" label="Plans and solutions" intro={
        <header>
          <h1 id="plans-title">Plans and Solutions</h1>
          <div className="plan-categories" role="group" aria-label="Filter plans by category">
            {planCategories.map(option => (
              <button key={option.id} type="button" aria-pressed={category === option.id} onClick={() => setCategory(option.id)}>
                {option.label}
                <span>{option.id === 'all' ? plans.length : plans.filter(plan => plan.group === option.id).length}</span>
              </button>
            ))}
          </div>
        </header>
      }>
        {visiblePlans.map(item => (
          <article key={item.name} className="plan-preview" aria-label={item.name}>
            <button type="button" className="plan-preview-open" aria-label={`View ${item.name} overview`} onClick={() => openPlan(plans.indexOf(item))}>
              <span className="plan-preview-brand">{item.sample ? 'SAMPLE PACKAGE' : 'PLAN OVERVIEW'} <span>{String(plans.indexOf(item) + 1).padStart(2, '0')}</span></span>
              <Image src={item.image} alt={item.alt} sizes="(max-width: 720px) 80vw, 384px" />
              <span className="plan-preview-body">
                <span className="eyebrow">{item.category}</span>
                <strong>{item.name}</strong>
                <span className="plan-preview-description">{item.description}</span>
                <span className="plan-preview-foot">View full flyer <span aria-hidden="true">↗</span></span>
              </span>
            </button>
            <div className="plan-card-actions">
              <Link className="button" href={`/contact?plan=${encodeURIComponent(item.name)}`} aria-label={`Inquire about ${item.name}`}>
                Inquire about this plan <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>
        ))}
      </ScrollStages>
      <dialog className="plan-dialog" ref={dialog} aria-labelledby="plan-dialog-title" onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
        <div className="plan-dialog-content">
          <button className="plan-dialog-close" type="button" aria-label="Close plan overview" onClick={() => dialog.current.close()}>×</button>
          <Image src={detail.image} alt={detail.alt} unoptimized />
          <div className="plan-dialog-copy">
            <p className="eyebrow">{detail.category}</p>
            <h2 id="plan-dialog-title">{detail.name}</h2>
            <p>{detail.description}</p>
            {detail.sample && <p className="plan-sample-note">This is a sample budget from the reference gallery. It is not a guaranteed premium or a personal quotation.</p>}
            <ul>{detail.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
            <a className="button" href={detail.source} target="_blank" rel="noopener noreferrer">Official product details ↗</a>
            <Link className="button button-outline" href={`/contact?plan=${encodeURIComponent(detail.name)}`}>Inquire about this plan ↗</Link>
            <p className="plan-note">Benefits are subject to policy terms and conditions. Investment returns are not guaranteed.</p>
          </div>
        </div>
      </dialog>
    </>
  );
}
