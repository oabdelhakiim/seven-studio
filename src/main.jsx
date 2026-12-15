import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDown, ArrowUpRight, Menu, X, Camera, Clock3, MapPin,
  Scissors, Check, Plus, Minus, Sparkles
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './style.css';

gsap.registerPlugin(ScrollTrigger);

const chairImage = 'https://images.squarespace-cdn.com/content/v1/658e54ce86dfa356ea10a183/c71a0509-35ba-4244-b77c-ee34fe6c75fc/AdobeStock_488816933.jpeg';
const photos = {
  shop: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1600&q=90',
  cut1: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=900&q=85',
  cut2: 'https://images.unsplash.com/photo-1504238590696-280e3f8b6a9a?auto=format&fit=crop&w=900&q=85',
  cut3: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=900&q=85',
  cut4: 'https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=900&q=85',
  detail: 'https://images.unsplash.com/photo-1593702295094-aea8c5f6ab9b?auto=format&fit=crop&w=1400&q=85'
};

const cuts = [
  { name: 'The Classic Fade', type: 'CLEAN / TIMELESS', price: '$30', time: '40 MIN', image: photos.cut1 },
  { name: 'Textured Crop', type: 'MODERN / NATURAL', price: '$32', time: '45 MIN', image: photos.cut2 },
  { name: 'The Executive', type: 'SHARP / REFINED', price: '$35', time: '50 MIN', image: photos.cut3 },
  { name: 'Skin Fade', type: 'PRECISE / BOLD', price: '$30', time: '40 MIN', image: photos.cut4 }
];

const services = [
  { name: 'Signature Haircut', desc: 'A tailored cut, finished to your style.', price: '$30', time: '40 min', tool: 'scissors', tag: 'THE ESSENTIAL' },
  { name: 'Skin Fade', desc: 'Clean gradients and precise detailing.', price: '$32', time: '45 min', tool: 'clipper', tag: 'THE DETAIL' },
  { name: 'Beard Sculpting', desc: 'Shape, line-up and hot towel finish.', price: '$20', time: '25 min', tool: 'razor', tag: 'THE FINISH' },
  { name: 'Haircut + Beard', desc: 'The complete Seven Studio experience.', price: '$45', time: '60 min', tool: 'scissors', tag: 'THE COMPLETE' }
];

function RazorMark() {
  return <svg viewBox="0 0 64 64" aria-hidden="true" className="razor-mark">
    <path d="M10 45 43 12l9 9-33 33-9-9Z" fill="none" stroke="currentColor" strokeWidth="2.5" />
    <path d="m37 18 9 9M16 39l9 9M8 53l7-7M45 10l9 9" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    <path d="m13 49 4 4" stroke="currentColor" strokeWidth="2.5" />
  </svg>;
}

function App() {
  const root = useRef(null);
  const cursorRef = useRef(null);
  const cursorLabelRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(0);
  const [selectedService, setSelectedService] = useState(0);
  const [bookingSent, setBookingSent] = useState(false);
  const [cursorTool, setCursorTool] = useState('scissors');
  const [cursorVisible, setCursorVisible] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Keep the hero visible by default. Animate only inner elements so
      // GSAP never overwrites the CSS centering transforms on positioned wrappers.
      gsap.set([
        '.hero-kicker', '.hero-wordmark > span', '.hero-chair',
        '.hero-side-copy p', '.hero-side-copy .button', '.hero-side-copy .text-link',
        '.hero-bottom span', '.hero-vertical'
      ], { clearProps: 'opacity,visibility' });

      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
      intro
        .fromTo('.hero-kicker', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .65 })
        .fromTo('.hero-wordmark > span',
          { yPercent: 110, opacity: 0, rotateX: -28 },
          { yPercent: 0, opacity: 1, rotateX: 0, duration: .95, stagger: .13 }, '-=.25')
        .fromTo('.hero-chair',
          { rotationY: -58, rotationZ: -4, scale: .9, opacity: 0 },
          { rotationY: 0, rotationZ: 0, scale: 1, opacity: 1, duration: 1.5, ease: 'power2.out' }, '-=.65')
        .fromTo('.hero-side-copy p, .hero-side-copy .button, .hero-side-copy .text-link',
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: .6, stagger: .1 }, '-=.65')
        .fromTo('.hero-bottom span, .hero-vertical',
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: .5, stagger: .07 }, '-=.35');

      gsap.timeline({
        scrollTrigger: {
          trigger: '.hero', start: 'top top', end: '+=115%', scrub: 1,
          pin: true, anticipatePin: 1
        }
      })
        .to('.hero-wordmark', { scale: 1.28, y: '-8vh', opacity: .08, ease: 'none' }, 0)
        .to('.hero-chair', { rotationY: 12, rotationZ: 2, scale: 1.08, ease: 'none' }, 0)
        .to('.hero-kicker, .hero-bottom, .hero-side-copy, .hero-vertical', {
          opacity: 0, y: -24, ease: 'none'
        }, 0);

      gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.from(el, {
          y: 42, opacity: 0, duration: .85, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true }
        });
      });

      gsap.utils.toArray('.cut-card').forEach((el, i) => {
        gsap.from(el, {
          y: 50, opacity: 0, duration: .8, delay: i * .08,
          scrollTrigger: { trigger: '.cuts-grid', start: 'top 82%', once: true }
        });
      });

      gsap.to('.marquee-track', { xPercent: -25, duration: 24, repeat: -1, ease: 'none' });
      gsap.to('.chair-glow', {
        opacity: .85, scale: 1.18, duration: 2.8, repeat: -1, yoyo: true, ease: 'sine.inOut'
      });
    }, root);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const move = (e) => {
      if (!cursorRef.current) return;
      gsap.to(cursorRef.current, { x: e.clientX, y: e.clientY, duration: .16, ease: 'power2.out' });
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  const showToolCursor = (tool, label) => {
    setCursorTool(tool);
    setCursorVisible(true);
    if (cursorLabelRef.current) cursorLabelRef.current.textContent = label || 'SELECT';
  };
  const hideToolCursor = () => setCursorVisible(false);
  const closeMenu = () => setMenuOpen(false);

  const faqs = [
    ['Do I need to book an appointment?', 'Walk-ins are welcome when we have space, but booking ahead is the best way to secure your preferred time.'],
    ['Can I choose my barber?', 'Absolutely. Choose your preferred barber when booking, subject to availability.'],
    ['What if I need to reschedule?', 'No problem. Give us at least 12 hours’ notice and we will help you find another time.'],
    ['How should I prepare for my appointment?', 'Bring a reference photo if you have one. We will talk through the look before we start.']
  ];

  return (
    <div ref={root} className="site-shell" onMouseLeave={hideToolCursor}>
      <div ref={cursorRef} className={`tool-cursor ${cursorVisible ? 'is-visible' : ''}`}>
        <span className="tool-cursor-icon">
          {cursorTool === 'razor' ? <RazorMark /> : cursorTool === 'clipper' ? <span className="clipper-icon">▥</span> : <Scissors size={25} strokeWidth={1.6} />}
        </span>
        <span ref={cursorLabelRef} className="tool-cursor-label">SELECT</span>
      </div>

      <header className="nav">
        <a className="brand" href="#top" onClick={closeMenu}>
          <span className="brand-mark">7</span><span>SEVEN<br /><small>STUDIO</small></span>
        </a>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#experience" onClick={closeMenu}>The studio</a>
          <a href="#cuts" onClick={closeMenu}>Our cuts</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#faq" onClick={closeMenu}>FAQ</a>
          <a className="nav-book mobile-book" href="#booking" onClick={closeMenu}>Book a chair <ArrowUpRight size={15} /></a>
        </nav>
        <a className="nav-book desktop-book" href="#booking">Book a chair <ArrowUpRight size={15} /></a>
        <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-backdrop" />
          <div className="hero-kicker"><span className="dot" /> INDEPENDENT BARBER STUDIO · EST. 2024</div>
          <div className="hero-wordmark" aria-label="Seven Studio">
            <span>SEVEN</span><span className="wordmark-bottom">STUDIO</span>
          </div>
          <div className="chair-glow" />
          <div className="hero-chair-wrap">
            <img src={chairImage} alt="Black leather barber chair" className="hero-chair" loading="eager" fetchPriority="high" />
          </div>
          <div className="hero-side-copy">
            <span className="side-index">01 — THE SEVEN EXPERIENCE</span>
            <p>More than a haircut.<br />A moment to reset, refine<br />and leave feeling your best.</p>
            <a className="button button-blue" href="#booking">BOOK YOUR VISIT <ArrowUpRight size={17} /></a>
            <a className="text-link" href="#experience">DISCOVER THE STUDIO <ArrowDown size={15} /></a>
          </div>
          <div className="hero-bottom">
            <span>CAIRO · EGYPT</span><span className="hero-scroll">SCROLL TO EXPLORE <i /></span><span>CRAFTED WITH INTENTION</span>
          </div>
          <span className="hero-vertical">SEVEN STUDIO — BARBER CULTURE</span>
        </section>

        <section className="intro section-pad" id="experience">
          <div className="section-label reveal"><span>01 / THE STUDIO</span><span>CRAFTED WITH INTENTION</span></div>
          <div className="intro-grid">
            <h2 className="intro-heading reveal">GOOD HAIR.<br /><em>GOOD ENERGY.</em><br />NO SHORTCUTS.</h2>
            <div className="intro-text reveal">
              <p className="lead">We believe a great cut is personal. It should fit your face, your routine and the way you move through the world.</p>
              <p>At Seven Studio, classic barbering meets a modern point of view. Every detail matters — from the first consultation to the final finish.</p>
              <a className="under-link" href="#services">EXPLORE OUR SERVICES <ArrowUpRight size={16} /></a>
            </div>
          </div>
          <div className="studio-image reveal"><img src={photos.shop} alt="Modern barber studio interior" /><div className="image-note"><span>THE SEVEN SPACE</span><span>BUILT FOR THE DETAILS.</span></div></div>
        </section>

        <section className="cuts-section section-pad" id="cuts">
          <div className="section-label reveal"><span>02 / THE LOOKBOOK</span><span>FIND YOUR NEXT LOOK</span></div>
          <div className="section-heading-row reveal"><h2>FOUR WAYS<br />TO <em>STAND OUT.</em></h2><p>Every cut starts with a conversation.<br />Here are a few of our signatures.</p></div>
          <div className="cuts-grid">
            {cuts.map((cut, i) => <article className="cut-card" key={cut.name}>
              <div className="cut-image"><img src={cut.image} alt={cut.name} /><span className="cut-index">0{i + 1}</span><a href="#booking" className="cut-arrow" aria-label={`Book ${cut.name}`}><ArrowUpRight /></a></div>
              <div className="cut-info"><div><h3>{cut.name}</h3><span>{cut.type}</span></div><div className="cut-price"><b>{cut.price}</b><small>{cut.time}</small></div></div>
            </article>)}
          </div>
          <div className="lookbook-foot"><span>YOUR STYLE. YOUR RULES.</span><a className="under-link" href="#booking">LET'S FIND YOUR CUT <ArrowUpRight size={16} /></a></div>
        </section>

        <section className="blue-band"><div className="band-top"><span>THE SEVEN STANDARD</span><span>DETAIL IS EVERYTHING</span></div>
          <div className="marquee-window"><div className="marquee-track"><span>OWN YOUR LOOK <i>✳</i> OWN YOUR LOOK <i>✳</i> OWN YOUR LOOK <i>✳</i> OWN YOUR LOOK <i>✳</i></span><span>OWN YOUR LOOK <i>✳</i> OWN YOUR LOOK <i>✳</i> OWN YOUR LOOK <i>✳</i> OWN YOUR LOOK <i>✳</i></span></div></div>
          <div className="band-bottom"><span>CONFIDENCE, CUT TO FIT.</span><span>SEVEN STUDIO — SINCE 2024</span></div>
        </section>

        <section className="services section-pad" id="services">
          <div className="section-label reveal"><span>03 / THE MENU</span><span>MOVE THROUGH THE MENU</span></div>
          <div className="services-layout">
            <div className="services-intro reveal">
              <span className="eyebrow">THE SEVEN SERVICE MENU</span>
              <h2>THE RIGHT<br />CUT. THE<br /><em>RIGHT WAY.</em></h2>
              <p>Quality work, considered details and time well spent. Move across the menu to explore each service.</p>
              <div className="service-preview">
                <span className="preview-orbit"><Scissors size={38} /></span>
                <span className="preview-caption">PRECISION<br />IN EVERY PASS</span>
                <span className="preview-number">0{selectedService + 1}</span>
              </div>
            </div>
            <div className="service-list reveal" onMouseLeave={hideToolCursor}>
              {services.map((s, i) => <button key={s.name}
                className={`service-row ${selectedService === i ? 'selected' : ''}`}
                onMouseEnter={() => { setSelectedService(i); showToolCursor(s.tool, s.tag); }}
                onFocus={() => setSelectedService(i)}
                onClick={() => setSelectedService(i)}>
                <span className="service-num">0{i + 1}</span>
                <span className="service-name"><b>{s.name}</b><small>{s.desc}</small></span>
                <span className="service-time">{s.time}</span><strong>{s.price}</strong>
                <span className="service-check">{selectedService === i ? <Check size={17} /> : <Plus size={17} />}</span>
              </button>)}
              <div className="service-selected"><span>SELECTED SERVICE</span><b>{services[selectedService].name}</b><a href="#booking" onClick={() => setSelectedService(selectedService)}>BOOK THIS SERVICE <ArrowUpRight size={15} /></a></div>
              <div className="service-hint"><span>↖</span> HOVER TO CHANGE THE TOOL</div>
            </div>
          </div>
        </section>

        <section className="quote-section"><div className="quote-image" style={{ backgroundImage: `url(${photos.detail})` }} /><div className="quote-content reveal"><span className="quote-mark">“</span><blockquote>Respect the craft.<br />Respect the person<br />in the chair.</blockquote><div className="quote-by"><span />THE SEVEN STUDIO PHILOSOPHY</div></div></section>

        <section className="faq section-pad" id="faq"><div className="section-label reveal"><span>04 / GOOD TO KNOW</span><span>QUESTIONS, ANSWERED</span></div>
          <div className="faq-layout"><h2 className="reveal">BEFORE<br />YOU <em>ARRIVE.</em></h2><div className="faq-list reveal">
            {faqs.map((f, i) => <div className={`faq-item ${activeFaq === i ? 'active' : ''}`} key={f[0]}><button onClick={() => setActiveFaq(activeFaq === i ? -1 : i)}><span>0{i + 1}</span><b>{f[0]}</b>{activeFaq === i ? <Minus size={18} /> : <Plus size={18} />}</button>{activeFaq === i && <p>{f[1]}</p>}</div>)}
          </div></div>
        </section>

        <section className="booking section-pad" id="booking"><div className="booking-bg" /><div className="booking-content">
          <div className="section-label"><span>05 / MAKE IT YOURS</span><span>YOUR CHAIR IS WAITING</span></div>
          <div className="booking-grid"><div className="booking-copy"><h2>READY FOR<br />YOUR <em>NEXT</em><br />CHAPTER?</h2><p>Good things start with a great cut. Pick a time and let's make it happen.</p>
            <div className="contact-lines"><span><Clock3 size={16} /> MON — SAT · 10 AM — 9 PM</span><span><MapPin size={16} /> CAIRO, EGYPT</span><span><Camera size={16} /> @SEVENSTUDIO</span></div>
          </div>
          <form className="booking-form" onSubmit={(e) => { e.preventDefault(); setBookingSent(true); }}>
            <label>YOUR NAME<input required placeholder="Full name" /></label>
            <label>PHONE NUMBER<input required type="tel" placeholder="+20 1XX XXX XXXX" /></label>
            <label>CHOOSE A SERVICE<select value={services[selectedService].name} onChange={(e) => setSelectedService(services.findIndex(s => s.name === e.target.value))}>{services.map(s => <option key={s.name}>{s.name}</option>)}</select></label>
            <div className="form-row"><label>DATE<input required type="date" min={new Date().toISOString().split('T')[0]} /></label><label>TIME<select required defaultValue=""><option value="" disabled>Select time</option>{['10:00 AM','11:30 AM','1:00 PM','2:30 PM','4:00 PM','5:30 PM','7:00 PM','8:30 PM'].map(t => <option key={t}>{t}</option>)}</select></label></div>
            <button className="button button-blue form-submit" type="submit">{bookingSent ? 'REQUEST RECEIVED' : 'REQUEST AN APPOINTMENT'}{bookingSent ? <Check size={17} /> : <ArrowUpRight size={17} />}</button>
            {bookingSent && <p className="success-note">Thanks! Your request is ready. Connect this form to your booking service to receive appointments.</p>}
            <small className="form-note">WE'LL CONFIRM YOUR APPOINTMENT BY PHONE.</small>
          </form></div></div>
        </section>
      </main>
      <footer className="footer"><a className="brand footer-brand" href="#top"><span className="brand-mark">7</span><span>SEVEN<br /><small>STUDIO</small></span></a><span className="footer-line">GOOD HAIR. GOOD ENERGY. ALWAYS.</span><div className="footer-right"><span>© 2026 SEVEN STUDIO</span><a href="#top">BACK TO TOP ↑</a></div></footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
