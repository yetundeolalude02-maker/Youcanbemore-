import React from 'react';
import SiteHeader from './components/SiteHeader';
import Button from './components/Button';
import OfferCard from './components/OfferCard';
import FrameworkSteps from './components/FrameworkSteps';
import TestimonialPanel from './components/TestimonialPanel';
import FounderPortrait from './components/FounderPortrait';
import { HeroRings, Squiggle } from './components/Decorative';
import SiteFooter from './components/SiteFooter';
import {
  hero,
  problem,
  belief,
  pathways,
  framework,
  benefits,
  testimonials,
  founder,
  finalCta,
} from './content/homepage';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      <SiteHeader />

      <main id="main">
        {/* Section 1 — Hero */}
        <section id="hero" className="hero" aria-labelledby="hero-title">
          <HeroRings />
          <div className="container hero__inner">
            <h1 className="hero__title" id="hero-title">
              THERE IS MORE <br className="hero__break" /> IN YOU...
            </h1>
            <Squiggle className="hero__squiggle" />
            <p className="hero__subhead">{hero.supportingLine}</p>

            <div className="hero__paragraphs">
              {hero.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <p className="hero__positioning">{hero.positioning}</p>
            <p className="hero__brandline">{hero.brandLine}</p>

            <div className="hero__actions">
              <Button href="#programmes" variant="primary">
                {hero.primaryCta}
              </Button>
              <Button href="#community" variant="secondary">
                {hero.secondaryCta}
              </Button>
            </div>
          </div>
        </section>

        {/* Section 2 — The problem */}
        <section
          id="problem"
          className="section section--cream problem"
          aria-labelledby="problem-title"
        >
          <div className="container">
            <div className="problem__head">
              <h2 className="section-title" id="problem-title">
                {problem.heading}
              </h2>
            </div>

            <div className="problem__grid">
              <ul className="problem__list" role="list">
                {problem.statements.map((statement) => (
                  <li className="problem__item" key={statement}>
                    <p>{statement}</p>
                  </li>
                ))}
              </ul>

              <div className="problem__aside" aria-labelledby="reassurance-title">
                <div className="problem__aside__rule" aria-hidden="true" />
                <h3 className="problem__aside__title" id="reassurance-title">
                  {problem.reassurance}
                </h3>
                <div className="problem__aside__copy">
                  {problem.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3 — Our belief */}
        <section
          id="belief"
          className="section section--dark belief"
          aria-labelledby="belief-title"
        >
          <div className="container belief__grid">
            <div className="belief__main">
              <h2 className="section-title section-title--light" id="belief-title">
                {belief.heading}
              </h2>
              <div className="belief__copy">
                {belief.intro.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="belief__aside">
              <p className="belief__bridge">{belief.bridge}</p>
              <div className="belief__copy">
                {belief.outro.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 4 — How we help you grow */}
        <section
          id="programmes"
          className="section section--cream programmes"
          aria-labelledby="programmes-title"
        >
          <div className="container">
            <div className="section-head programmes__head">
              <h2 className="section-title" id="programmes-title">
                {pathways.heading}
              </h2>
              <p className="section-intro">{pathways.intro}</p>
              <p className="section-intro">{pathways.lead}</p>
            </div>

            <div className="offer-grid">
              {pathways.offers.map((offer) => (
                <OfferCard key={offer.id} offer={offer} />
              ))}
            </div>
          </div>
        </section>

        {/* Section 5 — The B.E.M.O.R.E. framework */}
        <section
          id="framework"
          className="section section--dark framework"
          aria-labelledby="framework-title"
        >
          <div className="container">
            <div className="section-head framework__head">
              <h2 className="section-title section-title--light" id="framework-title">
                {framework.heading}
              </h2>
              <p className="section-intro">{framework.intro}</p>
              <p className="section-intro">{framework.description}</p>
            </div>

            <FrameworkSteps steps={framework.steps} />
            <p className="framework__closing">{framework.closing}</p>
          </div>
        </section>

        {/* Section 6 — What becoming more can look like */}
        <section
          id="benefits"
          className="section section--cream benefits"
          aria-labelledby="benefits-title"
        >
          <div className="container">
            <div className="benefits__head">
              <h2 className="section-title" id="benefits-title">
                {benefits.heading}
              </h2>
              <p className="section-intro">{benefits.intro}</p>
            </div>

            <div className="benefits__grid">
              <ul className="benefit-list" role="list">
                {benefits.items.map((item) => (
                  <li className="benefit-list__item" key={item}>
                    <span className="benefit-list__mark" aria-hidden="true" />
                    <p>{item}</p>
                  </li>
                ))}
              </ul>

              <div className="benefits__aside">
                <p className="benefits__closing">{benefits.closing}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 7 — Real people. Real growth. */}
        <section
          id="stories"
          className="section section--dark testimonials"
          aria-labelledby="stories-title"
        >
          <div className="container testimonials__grid">
            <div className="testimonials__intro">
              <h2 className="section-title section-title--light" id="stories-title">
                {testimonials.heading}
              </h2>
              {testimonials.intro.map((paragraph) => (
                <p className="section-intro" key={paragraph}>
                  {paragraph}
                </p>
              ))}
              <div className="testimonials__action">
                <Button placeholder variant="outline">
                  {testimonials.cta}
                </Button>
              </div>
            </div>

            <TestimonialPanel placeholder={testimonials.placeholder} />
          </div>
        </section>

        {/* Section 8 — A message from the founder */}
        <section
          id="founder"
          className="section section--cream founder"
          aria-labelledby="founder-title"
        >
          <div className="container">
            <div className="founder__head">
              <h2 className="section-title" id="founder-title">
                {founder.heading}
              </h2>
              <h3 className="founder__subheading">{founder.subheading}</h3>
            </div>

            <div className="founder__grid">
              <FounderPortrait label={founder.portraitPlaceholder} />

              <div className="founder__copy">
                {founder.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <div className="founder__action">
                  <Button placeholder variant="outline">
                    {founder.cta}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 9 — Final call to action */}
        <section
          id="next"
          className="section section--dark final"
          aria-labelledby="final-title"
        >
          <div className="container final__inner">
            <h2 className="final__opening" id="final-title">
              {finalCta.opening}
            </h2>

            <div className="final__paragraphs">
              {finalCta.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="final__question-block">
              <p className="final__question-lead">{finalCta.questionLead}</p>
              <p className="final__question">{finalCta.question}</p>
              <Squiggle className="final__squiggle" />
            </div>

            <div className="final__actions">
              <Button href="#programmes" variant="primary">
                {finalCta.primaryCta}
              </Button>
              <Button href="#community" variant="secondary">
                {finalCta.secondaryCta}
              </Button>
            </div>

            <p className="final__brandline">{finalCta.brandLine}</p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
