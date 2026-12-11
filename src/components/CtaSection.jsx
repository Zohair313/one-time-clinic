import React from 'react'
import journeyImage from '../../pictures/600_serv2.webp'
import ctaBackground from '../../pictures/clinic-lounge-corridor-sm.jpg'

export default function CtaSection() {
  return (
    <section data-wf-component-id="e87b4952-ad5e-44ce-0cf0-ee20c0885c3e" data-wf-variant-state="base" className="section-cta_component">
      <div className="section-cta_container">
        {/* Background image that scales up from center on scroll */}
        <div className="section-cta_image-wrapper">
          <img sizes="100vw" src={ctaBackground} alt="Calm, modern corridor at Now Hair Time." loading="lazy" className="section-cta_image" />
          <div className="image-overlay-dark"></div>
        </div>

        {/* Center Headline that fades out as you scroll */}
        <div className="section-cta_headline-wrapper">
          <div className="section-cta_headline">
            <h2>A better hair restoration <span className="text-style-serif">begins here.</span></h2>
          </div>
        </div>

        {/* Card that reveals on top of the image */}
        <div className="section-cta_card-wrapper">
          <div className="section-cta_card">
            <div className="section-cta_card-image-wrapper">
              <img
                sizes="100vw"
                src={journeyImage}
                alt="Hair transplant service at Now Hair Time."
                loading="lazy"
                className="section-cta_card-image"
              />
            </div>
            <div className="section-cta_card-content">
              <div className="section-cta_card-heading">
                <div className="section-cta_card-headline">
                  <h3>Start Your Journey <br />to Natural Confidence</h3>
                </div>
                <div className="section-cta_card-subheadline">
                  <p>Experience hair restoration designed around precision, care, and real-world results.</p>
                </div>
              </div>
              <div className="section-cta_card-cta">
                <a
                  data-wf--button--variant="primary"
                  data-wf-component-id="8a4fc2d7-ec1c-4c7d-2018-717fb3f38790"
                  data-wf-variant-state="base"
                  href="https://api.whatsapp.com/send/?phone=905398417553"
                  className="button is-button w-inline-block"
                >
                  <div className="button_text-wrapper">
                    <div className="button_text is-static"><div>Book Consultation</div></div>
                    <div className="button_text is-absolute"><div>Book Consultation</div></div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
