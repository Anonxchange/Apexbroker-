import React, { useRef, useState } from 'react';
import { usePageRuntime } from '../hooks/usePageRuntime';

const CONTACT_BODY_CLASS =
  'wp-singular page-template page-template-page-contact page-template-page-contact-php page page-id-8285 wp-theme-blueberry-excelprop-v3-13 theme-blueberry-excelprop-v3-13 woocommerce-js woocommerce-active elementor-default elementor-kit-339737';

export function ContactPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  usePageRuntime({
    title: 'Contact – Apexbridge Funded',
    bodyClass: CONTACT_BODY_CLASS,
    containerRef,
  });

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [status, setStatus] = useState<{ text: string; isError: boolean } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setStatus({ text: 'Please enter your full name.', isError: true });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus({ text: 'Please enter a valid email address.', isError: true });
      return;
    }
    if (!subject.trim()) {
      setStatus({ text: 'Please enter a subject.', isError: true });
      return;
    }
    if (!message.trim()) {
      setStatus({ text: 'Please enter your message.', isError: true });
      return;
    }
    if (!agreed) {
      setStatus({ text: 'Please agree to the privacy policy before submitting.', isError: true });
      return;
    }

    setStatus({
      text: 'Message received locally. Connect your backend endpoint when ready to process live submissions.',
      isError: false,
    });
    setFullName('');
    setEmail('');
    setPhone('');
    setSubject('');
    setMessage('');
    setAgreed(false);
  };

  return (
    <div ref={containerRef}>
      <div className="breadcumb-wrapper contact-hero" data-bg-src="/images/img_91fb4006b0b7.webp">
        <div className="container z-index-common">
          <div className="breadcumb-inner">
            <div className="breadcumb-content text-center">
              <h1 className="breadcumb-title text-white" data-cue="slideInUp" data-delay="10">
                Contact Us
              </h1>
              <p className="breadcumb-text mx-auto" data-cue="slideInUp" data-delay="50">
                Curious about Apexbridge Funded or ready to seize new opportunities? We&apos;re
                here to help. Our dedicated team is eager to assist you on your journey to prop
                trading success. Send us a message below, and we&apos;ll respond promptly. Your
                success is our priority, and we look forward to connecting with you soon.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-bottom contact-sec">
        <div className="container">
          <div className="contact-form-wrap" data-cue="slideInUp" data-delay="100">
            <div className="contact-form">
              <div className="wpcf7" id="wpcf7-f8290-o1" lang="en-US" dir="ltr">
                <form
                  onSubmit={handleSubmit}
                  className="wpcf7-form"
                  aria-label="Contact form"
                  noValidate
                >
                  <div className="row gx-0">
                    <div className="form-group col-md-12">
                      <p>
                        <label htmlFor="your-name">Full Name*</label>
                        <br />
                        <span className="wpcf7-form-control-wrap" data-name="your-name">
                          <input
                            id="your-name"
                            size={40}
                            maxLength={400}
                            className="wpcf7-form-control wpcf7-text wpcf7-validates-as-required form-control"
                            aria-required="true"
                            placeholder="Your full name"
                            type="text"
                            name="your-name"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                          />
                        </span>
                      </p>
                    </div>

                    <div className="form-group col-md-12">
                      <p>
                        <label htmlFor="your-email">Email*</label>
                        <br />
                        <span className="wpcf7-form-control-wrap" data-name="your-email">
                          <input
                            id="your-email"
                            size={40}
                            maxLength={400}
                            className="wpcf7-form-control wpcf7-email wpcf7-validates-as-required wpcf7-text wpcf7-validates-as-email form-control"
                            aria-required="true"
                            placeholder="Your email"
                            type="email"
                            name="your-email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                          />
                        </span>
                      </p>
                    </div>

                    <div className="form-group col-md-12">
                      <p>
                        <label htmlFor="your-phone">Phone*</label>
                        <br />
                        <span className="wpcf7-form-control-wrap" data-name="your-phone">
                          <input
                            id="your-phone"
                            size={40}
                            maxLength={400}
                            className="wpcf7-form-control wpcf7-tel wpcf7-text wpcf7-validates-as-tel form-control"
                            placeholder="Your phone number"
                            type="tel"
                            name="your-phone"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                          />
                        </span>
                      </p>
                    </div>

                    <div className="form-group col-md-12">
                      <p>
                        <label htmlFor="your-subject">Subject*</label>
                        <br />
                        <span className="wpcf7-form-control-wrap" data-name="your-subject">
                          <input
                            id="your-subject"
                            size={40}
                            maxLength={400}
                            className="wpcf7-form-control wpcf7-text wpcf7-validates-as-required form-control"
                            aria-required="true"
                            placeholder="Your subject"
                            type="text"
                            name="your-subject"
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                          />
                        </span>
                      </p>
                    </div>

                    <div className="form-group col-12">
                      <p>
                        <label htmlFor="message">Message*</label>
                        <br />
                        <span className="wpcf7-form-control-wrap" data-name="your-message">
                          <textarea
                            id="message"
                            cols={40}
                            rows={10}
                            maxLength={2000}
                            className="wpcf7-form-control wpcf7-textarea wpcf7-validates-as-required form-control textarea"
                            aria-required="true"
                            placeholder="Your message"
                            name="your-message"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                          />
                        </span>
                      </p>
                    </div>

                    <div className="form-check-new form-check col-12 mb-3">
                      <p>
                        <span className="wpcf7-form-control-wrap" data-name="gdpr">
                          <span className="wpcf7-form-control wpcf7-acceptance">
                            <span className="wpcf7-list-item">
                              <label>
                                <input
                                  type="checkbox"
                                  name="gdpr"
                                  className="gdpr-term"
                                  checked={agreed}
                                  onChange={(e) => setAgreed(e.target.checked)}
                                />
                                <span className="wpcf7-list-item-label">
                                  You agree to our{' '}
                                  <a
                                    href="https://blueberryfunded.com/wp-content/uploads/2024/08/BBF-Privacy-Policy.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    privacy policy
                                  </a>
                                </span>
                              </label>
                            </span>
                          </span>
                        </span>
                      </p>
                    </div>

                    <div className="form-btn text-center col-12">
                      <p>
                        <input
                          className="wpcf7-form-control wpcf7-submit has-spinner ot-btn style5 w-100"
                          type="submit"
                          value="Send message"
                        />
                      </p>
                    </div>
                  </div>

                  {status && (
                    <div
                      className={`apex-form-status${status.isError ? ' is-error' : ''}`}
                      role="status"
                    >
                      {status.text}
                    </div>
                  )}
                </form>
              </div>

              <a href="mailto:support@blueberryfunded.com" className="form-support">
                <span className="support-icon">
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 17 17"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M0.202358 4.74014L7.90792 0.118678C8.17183 -0.0396135 8.50158 -0.0395552 8.76542 0.118828L16.4644 4.74012C16.5899 4.81543 16.6667 4.95104 16.6667 5.09737V15.6948C16.6667 16.1551 16.2936 16.5282 15.8333 16.5282H0.833333C0.3731 16.5282 0 16.1551 0 15.6948V5.09747C0 4.95108 0.0768167 4.81544 0.202358 4.74014ZM13.6213 5.89804L8.38383 10.4306L3.03935 5.89292L1.96065 7.16343L8.39425 12.6258L14.712 7.1583L13.6213 5.89804Z"
                      fill="#9debff"
                    />
                  </svg>
                </span>
                support@Apexbridgefunded.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
