import { useState } from 'react';
import SocialIcon from '../components/SocialIcon';
import { useAppContext } from '../context/AppContext';

const MAP_COORDS = '23.598480,58.427406';
const MAP_EMBED_URL = `https://www.google.com/maps?q=${MAP_COORDS}&z=15&output=embed`;

const ContactIcon = ({ type }) => {
  if (type === 'phone') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6.87 2.5h2.15c.42 0 .79.29.89.7l.75 3.06a.94.94 0 0 1-.27.93l-1.6 1.5a14.48 14.48 0 0 0 6.5 6.5l1.5-1.6a.94.94 0 0 1 .93-.27l3.06.75c.41.1.7.47.7.89v2.15c0 .52-.42.94-.94.94C10 21.95 2.5 14.45 2.5 5.44c0-.52.42-.94.94-.94Z" />
      </svg>
    );
  }

  if (type === 'location') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.8a7.2 7.2 0 0 1 7.2 7.2c0 4.93-5.96 10.8-6.21 11.04a1.44 1.44 0 0 1-1.98 0C10.76 20.8 4.8 14.93 4.8 10A7.2 7.2 0 0 1 12 2.8Zm0 4.5A2.7 2.7 0 1 0 12 12.7a2.7 2.7 0 0 0 0-5.4Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4.8 5.1h14.4a1.8 1.8 0 0 1 1.8 1.8v10.2a1.8 1.8 0 0 1-1.8 1.8H4.8A1.8 1.8 0 0 1 3 17.1V6.9a1.8 1.8 0 0 1 1.8-1.8Zm.52 1.8L12 11.32l6.68-4.42H5.32ZM19.2 17.1V8.6L12.5 13a.9.9 0 0 1-1 0L4.8 8.6v8.5h14.4Z" />
    </svg>
  );
};

const Contact = () => {
  const { content } = useAppContext();
  const page = content.contact;
  const [status, setStatus] = useState('idle');
  const locationChannel = page.channels.find((item) => item.icon === 'location');

  const handleSubmit = (event) => {
    event.preventDefault();
    setStatus('sent');
    event.currentTarget.reset();
  };

  return (
    <>
      <section className="section contact-page-section">
        <div className="container">
          <div className="contact-section-head reveal">
            <p className="section-eyebrow">{page.title}</p>
            <h1>{page.title}</h1>
            <p>{page.description}</p>
          </div>

          <div className="contact-layout">
            <aside className="contact-aside reveal">
              <div className="contact-info">
                {page.channels.map((item) => (
                  <article key={item.label} className="contact-channel-card">
                    <span className="contact-channel-icon" aria-hidden="true">
                      <ContactIcon type={item.icon} />
                    </span>
                    <div>
                      <h3>{item.label}</h3>
                      <p>{item.value}</p>
                    </div>
                  </article>
                ))}
              </div>

              <article className="contact-map-card">
                <div className="contact-map-frame">
                  <iframe
                    title={locationChannel?.value || page.title}
                    src={MAP_EMBED_URL}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="contact-map-meta">
                  <span className="contact-channel-icon" aria-hidden="true">
                    <ContactIcon type="location" />
                  </span>
                  <div>
                    <h3>{locationChannel?.label}</h3>
                    <p>{locationChannel?.value}</p>
                  </div>
                </div>
              </article>

              <div className="contact-social-panel">
                <h3>{content.footer.social}</h3>
                <div className="contact-social-inline">
                  {content.social.links.map((item) => (
                    <a
                      key={item.platform}
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={item.platform}
                    >
                      <SocialIcon platform={item.platform} />
                    </a>
                  ))}
                </div>
              </div>
            </aside>

            <form className="contact-form reveal" onSubmit={handleSubmit}>
              <label>
                {page.form.name}
                <input required type="text" name="name" placeholder={page.form.name} />
              </label>
              <label>
                {page.form.email}
                <input required type="email" name="email" placeholder={page.form.email} />
              </label>
              <label>
                {page.form.message}
                <textarea required name="message" rows="5" placeholder={page.form.message} />
              </label>
              <button type="submit" className="btn btn-primary">
                {page.form.submit}
              </button>
              {status === 'sent' ? <p className="form-success">{page.form.success}</p> : null}
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
