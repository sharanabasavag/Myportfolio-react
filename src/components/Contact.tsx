import { useState } from 'react';
import emailjs from '@emailjs/browser';
import '../styles/Contact.css';

interface FormFields {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<FormFields>;

const INITIAL: FormFields = { name: '', email: '', subject: '', message: '' };

function validate(fields: FormFields): FormErrors {
  const errors: FormErrors = {};
  if (!fields.name.trim()) errors.name = 'Name is required.';
  if (!fields.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!fields.subject.trim()) errors.subject = 'Subject is required.';
  if (!fields.message.trim()) errors.message = 'Message is required.';
  else if (fields.message.trim().length < 20)
    errors.message = 'Message must be at least 20 characters.';
  return errors;
}

export default function Contact() {
  const [fields, setFields] = useState<FormFields>(INITIAL);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ): void => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    const validationErrors = validate(fields);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setLoading(true);
    setSendError(null);

    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID as string,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string,
        {
          from_name: fields.name,
          from_email: fields.email,
          subject: fields.subject,
          message: fields.message,
        },
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string,
        },
      )
      .then(() => {
        setLoading(false);
        setSubmitted(true);
      })
      .catch(() => {
        setLoading(false);
        setSendError(
          'Something went wrong. Please try again or email me directly.',
        );
      });
  };

  return (
    <section id='contact' className='contact section'>
      <div className='container'>
        <h2 className='section-title'>
          Get In <span>Touch</span>
        </h2>
        <div className='section-divider' />
        <p className='section-subtitle'>
          Have a project in mind? Let&apos;s talk.
        </p>

        <div className='contact-grid'>
          {/* Info column */}
          <div className='contact-info'>
            <h3>
              Let&apos;s <span>Connect</span>
            </h3>
            <p>
              Senior Software Engineer at Trelleborg (Full-time, Permanent).
              Open to opportunities, collaborations, and new challenges. Let’s
              connect!
            </p>

            <div className='contact-items'>
              <div className='contact-item'>
                <div className='contact-icon'>📧</div>
                <div>
                  <div className='contact-item-label'>Email</div>
                  <div className='contact-item-value'>sharan.402@gmail.com</div>
                </div>
              </div>
              <div className='contact-item'>
                <div className='contact-icon'>📍</div>
                <div>
                  <div className='contact-item-label'>Location</div>
                  <div className='contact-item-value'>
                    Singasandra, Bengaluru — Remote OK
                  </div>
                </div>
              </div>
              <div className='contact-item'>
                <div className='contact-icon'>📞</div>
                <div>
                  <div className='contact-item-label'>Phone</div>
                  <div className='contact-item-value'>+91 90089 78402</div>
                </div>
              </div>
            </div>

            <div className='social-links' aria-label='Social links'>
              {[
                { label: 'GitHub', icon: '🐙', href: 'https://github.com' },
                { label: 'LinkedIn', icon: '💼', href: 'https://linkedin.com' },
                { label: 'Twitter', icon: '🐦', href: 'https://twitter.com' },
                { label: 'Dev.to', icon: '📝', href: 'https://dev.to' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className='social-link'
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label={s.label}
                  title={s.label}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Form column */}
          <div className='contact-form-wrapper'>
            {submitted ? (
              <div className='form-success'>
                <div className='success-icon'>🎉</div>
                <h3>Message Sent!</h3>
                <p>
                  Thanks for reaching out, {fields.name.split(' ')[0]}!
                  I&apos;ll get back to you within 24–48 hours.
                </p>
              </div>
            ) : (
              <form className='contact-form' onSubmit={handleSubmit} noValidate>
                <div className='form-row'>
                  <div className='form-group'>
                    <label htmlFor='name'>
                      Name <span>*</span>
                    </label>
                    <input
                      type='text'
                      id='name'
                      name='name'
                      placeholder='Sharana Basava'
                      value={fields.name}
                      onChange={handleChange}
                      className={errors.name ? 'error' : ''}
                      autoComplete='name'
                      maxLength={80}
                    />
                    {errors.name && (
                      <span className='form-error'>{errors.name}</span>
                    )}
                  </div>

                  <div className='form-group'>
                    <label htmlFor='email'>
                      Email <span>*</span>
                    </label>
                    <input
                      type='email'
                      id='email'
                      name='email'
                      placeholder='sharan.402@gmail.com'
                      value={fields.email}
                      onChange={handleChange}
                      className={errors.email ? 'error' : ''}
                      autoComplete='email'
                      maxLength={254}
                    />
                    {errors.email && (
                      <span className='form-error'>{errors.email}</span>
                    )}
                  </div>
                </div>

                <div className='form-group'>
                  <label htmlFor='subject'>
                    Subject <span>*</span>
                  </label>
                  <input
                    type='text'
                    id='subject'
                    name='subject'
                    placeholder='Project inquiry / collaboration / just saying hi'
                    value={fields.subject}
                    onChange={handleChange}
                    className={errors.subject ? 'error' : ''}
                    maxLength={120}
                  />
                  {errors.subject && (
                    <span className='form-error'>{errors.subject}</span>
                  )}
                </div>

                <div className='form-group'>
                  <label htmlFor='message'>
                    Message <span>*</span>
                  </label>
                  <textarea
                    id='message'
                    name='message'
                    placeholder='Tell me about your project or what you have in mind...'
                    value={fields.message}
                    onChange={handleChange}
                    className={errors.message ? 'error' : ''}
                    maxLength={2000}
                  />
                  {errors.message && (
                    <span className='form-error'>{errors.message}</span>
                  )}
                </div>

                {sendError && (
                  <p className='form-send-error' role='alert'>
                    ⚠️ {sendError}
                  </p>
                )}

                <button
                  type='submit'
                  className='btn btn-primary form-submit'
                  disabled={loading}
                >
                  {loading ? '⏳ Sending…' : '🚀 Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
