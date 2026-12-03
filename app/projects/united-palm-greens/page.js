'use client';

import { useState, useEffect, useRef } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { DEFAULT_CONTENT } from '@/data/content';

const UPG_VIDEO_URL = 'https://youtu.be/8lpnDnbKXs4';
const FIXED_UNIT_LABEL = '120 Sq. Yds Residential Plot — PKR 60 Lac';
const FIXED_UNIT_VALUE = '120 Sq. Yds Residential Plot - PKR 60 Lac';

function getVideoEmbedUrl(url) {
  if (!url) return '';
  const ytMatch = url.match(/^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/);
  if (ytMatch && ytMatch[2].length === 11) {
    return `https://www.youtube.com/embed/${ytMatch[2]}?enablejsapi=1&rel=0`;
  }
  return url;
}

export default function UnitedPalmGreensPage() {
  const [c, setC] = useState(DEFAULT_CONTENT);
  const [lightboxImg, setLightboxImg] = useState(null);
  const [leadForm, setLeadForm] = useState({ name: '', phone: '', city: 'Karachi' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const videoIframeRef = useRef(null);
  const videoContainerRef = useRef(null);

  // Auto-pause YouTube video when scrolled out of view
  useEffect(() => {
    const el = videoContainerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || entry.intersectionRatio < 0.2) {
            try {
              if (videoIframeRef.current && videoIframeRef.current.contentWindow) {
                videoIframeRef.current.contentWindow.postMessage(
                  JSON.stringify({ event: 'command', func: 'pauseVideo', args: [] }),
                  '*'
                );
              }
            } catch {
              // Ignore cross-origin postMessage issues
            }
          }
        });
      },
      { threshold: [0, 0.2, 0.5] }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxImg(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    fetch('/api/content')
      .then((r) => r.json())
      .then((d) => {
        if (d.success) setC((prev) => ({ ...prev, ...d.content }));
      })
      .catch(() => {});
  }, []);

  const scrollToForm = () => {
    const el = document.getElementById('booking-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const input = el.querySelector('input');
      if (input) input.focus();
    }
  };

  const handleLeadSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: leadForm.name,
          phone: leadForm.phone,
          email: '',
          city: leadForm.city || 'Karachi',
          companyName: 'United Palm Greens',
          inventoryType: 'Residential Plots',
          leadCategory: 'project',
          projectName: 'United Palm Greens',
          unitInterest: FIXED_UNIT_VALUE,
          message: `United Palm Greens Lead: ${FIXED_UNIT_VALUE} | City/Country: ${leadForm.city}`,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setSubmitSuccess(true);
        setLeadForm({ name: '', phone: '', city: 'Karachi' });
      }
    } catch {
      // Fallback
    } finally {
      setIsSubmitting(false);
    }
  };

  const galleryImages = [
    {
      title: 'Aerial Master Community View — Main 400 ft Wide Road',
      img: '/projects/united-palm-greens/aerial-master.jpg',
    },
    {
      title: 'Grand Gated Entrance & Security Checkpost',
      img: '/projects/united-palm-greens/grand-entrance.jpg',
    },
    {
      title: 'Front Commercial Boulevard & Residential Towers',
      img: '/projects/united-palm-greens/commercial-front.jpg',
    },
    {
      title: 'Palm-Lined Residential Boulevard & Plots',
      img: '/projects/united-palm-greens/palm-boulevard.jpg',
    },
    {
      title: 'Landscaped Central Family Park & Gazebos',
      img: '/projects/united-palm-greens/central-park.jpg',
    },
    {
      title: 'Dedicated Kids Adventure & Play Park',
      img: '/projects/united-palm-greens/kids-park.jpg',
    },
    {
      title: 'Grand Jamia Masjid Abdul Majeed',
      img: '/projects/united-palm-greens/jamia-masjid.jpg',
    },
    {
      title: 'Modern Education Center',
      img: '/projects/united-palm-greens/education-center.jpg',
    },
    {
      title: 'Community Public Building & Services',
      img: '/projects/united-palm-greens/public-building.jpg',
    },
  ];

  const scheduleRows = [
    { step: '01', desc: 'On Booking', inst: '1', amount: '1,000,000' },
    { step: '02', desc: 'On Confirmation', inst: '1', amount: '300,000' },
    { step: '03', desc: 'On Allocation', inst: '1', amount: '300,000' },
    { step: '04', desc: 'Monthly Installments', inst: '36 × 45,000', amount: '1,620,000', highlight: true },
    { step: '05', desc: 'Half Yearly Installments', inst: '6 × 296,667*', amount: '1,780,000' },
    { step: '06', desc: 'On Possession', inst: '1', amount: '1,000,000' },
  ];

  const extraCharges = [
    { label: 'Corner', price: 'Rs. 500,000' },
    { label: 'Park Facing', price: 'Rs. 250,000' },
    { label: 'Road Facing', price: 'Rs. 250,000' },
    { label: 'West Open', price: 'Rs. 500,000' },
    { label: 'Single Belt', price: 'Rs. 500,000' },
  ];

  const amenities = [
    {
      title: 'GATED BOUNDARY WALL',
      icon: (
        <svg width="46" height="46" viewBox="0 0 48 48" fill="none" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M24 6l14 5v11c0 9.5-6 16.5-14 20-8-3.5-14-10.5-14-20V11l14-5z" />
          <path d="M18 24l4 4 8-8" />
        </svg>
      ),
    },
    {
      title: 'GRAND JAMIA MASJID',
      icon: (
        <svg width="46" height="46" viewBox="0 0 48 48" fill="none" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M24 8c-6 5-10 9-10 14h20c0-5-4-9-10-14z" />
          <line x1="24" y1="4" x2="24" y2="8" />
          <rect x="10" y="22" width="28" height="18" />
          <path d="M20 40v-8a4 4 0 0 1 8 0v8" />
          <line x1="6" y1="40" x2="42" y2="40" />
        </svg>
      ),
    },
    {
      title: 'EDUCATION CENTER',
      icon: (
        <svg width="46" height="46" viewBox="0 0 48 48" fill="none" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 18l20-9 20 9-20 9-20-9z" />
          <path d="M12 22v11c0 3 5.5 6 12 6s12-3 12-6V22" />
          <line x1="42" y1="19" x2="42" y2="32" />
        </svg>
      ),
    },
    {
      title: 'CENTRAL FAMILY PARKS',
      icon: (
        <svg width="46" height="46" viewBox="0 0 48 48" fill="none" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M24 40V22" />
          <path d="M24 22c-6 0-11-4-11-9 5 0 9 3 11 9z" />
          <path d="M24 22c6 0 11-4 11-9-5 0-9 3-11 9z" />
          <path d="M24 16c-4-4-3-9 0-11 3 2 4 7 0 11z" />
          <line x1="10" y1="40" x2="38" y2="40" />
        </svg>
      ),
    },
    {
      title: 'KIDS ADVENTURE PARK',
      icon: (
        <svg width="46" height="46" viewBox="0 0 48 48" fill="none" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 38V14l16-6 16 6v24" />
          <line x1="6" y1="38" x2="42" y2="38" />
          <path d="M16 12v14" />
          <path d="M32 12v14" />
          <rect x="13" y="26" width="6" height="3" rx="1" />
          <rect x="29" y="26" width="6" height="3" rx="1" />
          <line x1="20" y1="38" x2="28" y2="24" />
        </svg>
      ),
    },
    {
      title: '400 FT WIDE MAIN ROAD',
      icon: (
        <svg width="46" height="46" viewBox="0 0 48 48" fill="none" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 40L20 8" />
          <path d="M34 40L28 8" />
          <line x1="24" y1="12" x2="24" y2="17" />
          <line x1="24" y1="22" x2="24" y2="28" />
          <line x1="24" y1="33" x2="24" y2="39" />
        </svg>
      ),
    },
    {
      title: 'COMMERCIAL AREA',
      icon: (
        <svg width="46" height="46" viewBox="0 0 48 48" fill="none" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="8" y="18" width="32" height="22" rx="1.5" />
          <path d="M6 18l4-8h28l4 8" />
          <path d="M20 40v-9h8v9" />
          <rect x="12" y="24" width="5" height="5" />
          <rect x="31" y="24" width="5" height="5" />
        </svg>
      ),
    },
    {
      title: '24/7 CCTV SECURITY',
      icon: (
        <svg width="46" height="46" viewBox="0 0 48 48" fill="none" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 18l20-6 6 10-20 6-6-10z" />
          <path d="M33 17l5-2 2 4-5 2" />
          <path d="M16 26v8h-6" />
          <line x1="10" y1="30" x2="10" y2="38" />
          <circle cx="28" cy="18" r="1.5" fill="#1E293B" />
        </svg>
      ),
    },
  ];

  return (
    <>
      <Header c={c} />

      <main style={{ background: '#FFFFFF', color: '#0F172A', minHeight: '100vh', overflowX: 'hidden', width: '100%' }}>
        <style>{`
          .ke-hero-section {
            padding-top: 20px;
          }
          @media (max-width: 768px) {
            .ke-hero-section {
              background-attachment: scroll !important;
              min-height: auto !important;
            }
            .ke-hero-container {
              padding: 100px 18px 48px !important;
            }
            .ke-section-container {
              padding: 0 18px !important;
            }
            .ke-hero-grid {
              grid-template-columns: 1fr !important;
              gap: 32px !important;
            }
            .ke-hero-logo-row {
              flex-direction: column !important;
              align-items: flex-start !important;
              gap: 14px !important;
            }
            .ke-hero-logo-img {
              height: 92px !important;
              max-width: 115px !important;
            }
            .ke-hero-divider {
              display: none !important;
            }
            #booking-form {
              padding: 24px 18px !important;
            }
          }
          .upg-plan-split {
            display: grid;
            grid-template-columns: 1.08fr 0.92fr;
            gap: 36px;
            align-items: center;
          }
          @media (max-width: 900px) {
            .upg-plan-split {
              grid-template-columns: 1fr;
              gap: 28px;
            }
          }
          .amenities-4x2-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 20px;
          }
          @media (max-width: 900px) {
            .amenities-4x2-grid {
              grid-template-columns: repeat(2, 1fr);
              gap: 14px;
            }
          }
          .location-split-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 48px;
            align-items: center;
          }
          @media (max-width: 860px) {
            .location-split-grid {
              grid-template-columns: 1fr;
              gap: 32px;
            }
          }
        `}</style>

        {/* 1. HERO SECTION WITH RIGHT-SIDE BOOKING FORM */}
        <section
          className="ke-hero-section"
          style={{
            position: 'relative',
            minHeight: '85vh',
            display: 'flex',
            alignItems: 'center',
            backgroundImage: "url('/projects/united-palm-greens/hero-towers.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.94) 0%, rgba(15, 23, 42, 0.80) 55%, rgba(15, 23, 42, 0.92) 100%)',
            }}
          />

          <div className="ke-hero-container" style={{ maxWidth: '1120px', width: '100%', margin: '0 auto', padding: '90px 32px 70px', position: 'relative', zIndex: 10, boxSizing: 'border-box' }}>
            <div className="ke-hero-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px', alignItems: 'center', width: '100%' }}>
              {/* Left Column */}
              <div style={{ minWidth: 0 }}>
                <div className="ke-hero-logo-row" style={{ display: 'flex', alignItems: 'stretch', gap: '22px', marginBottom: '22px' }}>
                  <img
                    className="ke-hero-logo-img"
                    src="/projects/united-palm-greens/logo.png"
                    alt="United Palm Greens"
                    style={{
                      height: 'auto',
                      maxHeight: '130px',
                      width: 'auto',
                      maxWidth: '140px',
                      display: 'block',
                      alignSelf: 'center',
                      filter: 'brightness(0) invert(1) drop-shadow(0 10px 25px rgba(0, 0, 0, 0.45))',
                      flexShrink: 0,
                    }}
                  />
                  <div className="ke-hero-divider" style={{ width: '1.5px', background: 'rgba(255, 255, 255, 0.25)', flexShrink: 0 }} />
                  <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', minWidth: 0 }}>
                    <span
                      style={{
                        fontSize: 'clamp(22px, 2.8vw, 32px)',
                        fontWeight: '900',
                        letterSpacing: '0.06em',
                        color: '#3ED17A',
                        textTransform: 'uppercase',
                        lineHeight: 1.1,
                      }}
                    >
                      BOOKING OPEN
                    </span>
                    <span style={{ fontSize: '15px', fontWeight: '600', color: '#94A3B8', marginTop: '6px' }}>
                      Main 400 ft Wide Road, Scheme 43, Karachi
                    </span>
                    <h1 style={{ fontSize: 'clamp(19px, 2.2vw, 24px)', fontWeight: '800', color: '#FFFFFF', lineHeight: 1.32, margin: '14px 0 0 0', letterSpacing: '-0.015em', maxWidth: '340px' }}>
                      120 Sq. Yds Gated Residential Plots in Scheme 43
                    </h1>
                  </div>
                </div>

                <p style={{ fontSize: '15.5px', color: '#CBD5E1', lineHeight: 1.65, maxWidth: '500px', marginBottom: '24px' }}>
                  A master-planned gated residential community developed by <strong style={{ color: '#FFFFFF' }}>Al Waheed Builders &amp; Developers</strong>. Offering 120 Sq. Yds residential plots on an easy 36-month installment plan right on the Main 400 ft Wide Road.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '11px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14.5px', color: '#E2E8F0' }}>
                    <span style={{ color: '#3ED17A', fontSize: '17px', fontWeight: '800' }}>✓</span>
                    <span>120 Sq. Yds Residential Plots — Booking from PKR 10 Lac</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14.5px', color: '#E2E8F0' }}>
                    <span style={{ color: '#3ED17A', fontSize: '17px', fontWeight: '800' }}>✓</span>
                    <span>Easy 36-Month Plan — Monthly Installments PKR 45,000</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14.5px', color: '#E2E8F0' }}>
                    <span style={{ color: '#3ED17A', fontSize: '17px', fontWeight: '800' }}>✓</span>
                    <span>Gated Community · Jamia Masjid · Education Center · Parks</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Lead Form (No dropdown — fixed 120 Sq. Yds Residential Plot) */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'center', width: '100%' }}>
                <div id="booking-form" style={{ background: 'rgba(255, 255, 255, 0.96)', color: '#0F172A', padding: '32px 28px', borderRadius: '16px', boxShadow: '0 20px 50px rgba(0,0,0,0.4)', maxWidth: '430px', width: '100%', margin: 0, backdropFilter: 'blur(8px)', boxSizing: 'border-box' }}>
                  {submitSuccess ? (
                    <div style={{ background: '#E9F7EE', border: '1px solid #14A750', padding: '24px 18px', borderRadius: '10px', textAlign: 'center' }}>
                      <div style={{ fontSize: '28px', marginBottom: '8px' }}>✓</div>
                      <h4 style={{ margin: '0 0 6px 0', color: '#14A750', fontSize: '17px', fontWeight: '800' }}>Inquiry Received!</h4>
                      <p style={{ fontSize: '13px', color: '#334155', margin: 0, lineHeight: 1.5 }}>
                        Thank you for your interest in United Palm Greens. Our team will contact you shortly.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleLeadSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      <div>
                        <label style={{ fontSize: '15px', fontWeight: '600', color: '#111827', display: 'block', marginBottom: '6px' }}>
                          Name <span style={{ color: '#E11D48' }}>*</span>
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Your Name"
                          value={leadForm.name}
                          onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                          style={{ width: '100%', padding: '11px 14px', border: '1px solid #D1D5DB', borderRadius: '4px', fontSize: '14.5px', color: '#1F2937', boxSizing: 'border-box', background: '#FFFFFF' }}
                        />
                      </div>

                      <div>
                        <label style={{ fontSize: '15px', fontWeight: '600', color: '#111827', display: 'block', marginBottom: '6px' }}>
                          Phone Number <span style={{ color: '#E11D48' }}>*</span>
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="0300 1234567"
                          value={leadForm.phone}
                          onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                          style={{ width: '100%', padding: '11px 14px', border: '1px solid #D1D5DB', borderRadius: '4px', fontSize: '14.5px', color: '#1F2937', boxSizing: 'border-box', background: '#FFFFFF' }}
                        />
                      </div>

                      <div>
                        <label style={{ fontSize: '15px', fontWeight: '600', color: '#111827', display: 'block', marginBottom: '6px' }}>
                          City / Country <span style={{ color: '#E11D48' }}>*</span>
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Karachi"
                          value={leadForm.city}
                          onChange={(e) => setLeadForm({ ...leadForm, city: e.target.value })}
                          style={{ width: '100%', padding: '11px 14px', border: '1px solid #D1D5DB', borderRadius: '4px', fontSize: '14.5px', color: '#1F2937', boxSizing: 'border-box', background: '#FFFFFF' }}
                        />
                      </div>

                      <div>
                        <label style={{ fontSize: '15px', fontWeight: '600', color: '#111827', display: 'block', marginBottom: '6px' }}>
                          Plot Category &amp; Price
                        </label>
                        <input
                          type="text"
                          readOnly
                          value={FIXED_UNIT_LABEL}
                          aria-label="Plot Category and Price"
                          style={{
                            width: '100%',
                            padding: '11px 14px',
                            border: '1px solid #CBD5E1',
                            borderRadius: '4px',
                            fontSize: '14.5px',
                            fontWeight: '600',
                            color: '#0F172A',
                            boxSizing: 'border-box',
                            background: '#F8FAFC',
                            cursor: 'default',
                          }}
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        style={{
                          background: '#090D16',
                          color: '#FFFFFF',
                          border: 'none',
                          padding: '12px 32px',
                          borderRadius: '6px',
                          fontSize: '15px',
                          fontWeight: '700',
                          cursor: 'pointer',
                          width: 'fit-content',
                          marginTop: '6px',
                          boxShadow: '0 4px 14px rgba(0,0,0,0.25)',
                          opacity: isSubmitting ? 0.7 : 1,
                        }}
                      >
                        {isSubmitting ? 'Submitting...' : 'Submit'}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. ABOUT PROJECT / STRATEGIC OVERVIEW */}
        <section style={{ padding: '52px 0', borderTop: '1px solid #E2E8F0', background: '#FFFFFF' }}>
          <div className="ke-section-container" style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 32px', boxSizing: 'border-box' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '48px', alignItems: 'center' }}>
              <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                <img
                  src="/projects/united-palm-greens/grand-entrance.jpg"
                  alt="United Palm Greens Grand Gated Entrance"
                  onClick={() => setLightboxImg({ src: '/projects/united-palm-greens/grand-entrance.jpg', title: 'United Palm Greens — Grand Gated Entrance' })}
                  style={{ width: '100%', maxWidth: '460px', height: 'auto', borderRadius: '16px', boxShadow: '0 16px 40px rgba(15, 23, 42, 0.12)', border: '1px solid #E2E8F0', display: 'block', cursor: 'pointer' }}
                />
              </div>

              <div>
                <h2 style={{ fontSize: 'clamp(24px, 3vw, 34px)', fontWeight: '900', color: '#0F172A', margin: '0 0 18px 0', lineHeight: 1.25 }}>
                  Modern Gated Living on Scheme 43&apos;s Main 400 ft Wide Road
                </h2>
                <p style={{ fontSize: '15.5px', color: '#334155', lineHeight: 1.75, margin: '0 0 16px 0' }}>
                  <strong>United Palm Greens</strong> by <strong>Al Waheed Builders &amp; Developers</strong> is a thoughtfully planned gated residential community situated at SB No. 2 on the Main 400 ft Wide Road in Scheme 43, Karachi. Designed around wide palm-lined boulevards, green family parks, and complete everyday amenities, it brings peaceful suburban living within smooth reach of the city.
                </p>
                <p style={{ fontSize: '15.5px', color: '#334155', lineHeight: 1.75, margin: '0 0 28px 0' }}>
                  Featuring dedicated spaces for <strong>Jamia Masjid Abdul Majeed</strong>, a modern <strong>Education Center</strong>, landscaped central parks, kids adventure play zones, and a vibrant commercial front, United Palm Greens offers both genuine homebuyers and smart investors an accessible 120 Sq. Yds plot opportunity on a flexible 3-year installment plan.
                </p>

                <a
                  href="#booking-form"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToForm();
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    background: '#14A750',
                    color: '#FFFFFF',
                    padding: '13px 28px',
                    borderRadius: '8px',
                    fontSize: '14.5px',
                    fontWeight: '700',
                    textDecoration: 'none',
                    boxShadow: '0 4px 14px rgba(20, 167, 80, 0.35)',
                    cursor: 'pointer',
                  }}
                >
                  <span>Book Now</span>
                  <span>↑</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 3. PROJECT GALLERY (3x3 HD Grid) */}
        <section id="project-gallery" style={{ background: '#F8FAFC', padding: '52px 0', borderTop: '1px solid #E2E8F0' }}>
          <div className="ke-section-container" style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 32px', boxSizing: 'border-box' }}>
            <div style={{ textAlign: 'center', margin: '0 auto 32px' }}>
              <h2 style={{ fontSize: 'clamp(26px, 3vw, 36px)', fontWeight: '900', color: '#0F172A', margin: 0 }}>
                Project Gallery
              </h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '22px' }}>
              {galleryImages.map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => setLightboxImg({ src: item.img, title: item.title })}
                  style={{
                    borderRadius: '16px',
                    overflow: 'hidden',
                    height: '240px',
                    boxShadow: '0 8px 24px rgba(15, 23, 42, 0.08)',
                    border: '1px solid #E2E8F0',
                    background: '#E2E8F0',
                    cursor: 'pointer',
                    position: 'relative',
                  }}
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                      transition: 'transform 0.35s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'scale(1.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'scale(1)';
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. PLOT PRICING & PAYMENT PLAN (Matching Karachi Enclave & GM Lakhani Card Style) */}
        <section id="payment-plan" style={{ background: '#FFFFFF', padding: '56px 0', borderTop: '1px solid #E2E8F0' }}>
          <div className="ke-section-container" style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 32px', boxSizing: 'border-box' }}>
            <div style={{ textAlign: 'center', margin: '0 auto 32px' }}>
              <h2 style={{ fontSize: 'clamp(26px, 3vw, 36px)', fontWeight: '900', color: '#0F172A', margin: 0 }}>
                Plot Pricing &amp; Payment Plan
              </h2>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <div
                style={{
                  width: '360px',
                  maxWidth: '90vw',
                  background: '#FFFFFF',
                  borderRadius: '28px',
                  border: '2px solid #14A750',
                  boxShadow: '0 30px 60px -15px rgba(0,0,0,0.22), 0 0 0 1px rgba(20, 167, 80, 0.2)',
                  overflow: 'hidden',
                  userSelect: 'none',
                }}
              >
                {/* Card Top: Payment Schedule Image */}
                <div
                  onClick={() =>
                    setLightboxImg({
                      src: '/projects/united-palm-greens/payment-schedule-120.jpg',
                      title: 'United Palm Greens (120 Sq. Yds) — Payment Schedule',
                    })
                  }
                  style={{
                    background: '#F8FAFC',
                    height: '280px',
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '46px 14px 32px',
                    borderBottom: '1px solid #F1F5F9',
                    boxSizing: 'border-box',
                    cursor: 'zoom-in',
                  }}
                  title="Click to enlarge and view details"
                >
                  {/* Top Pill Badge */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '10px',
                      left: '0',
                      right: '0',
                      display: 'flex',
                      justifyContent: 'center',
                      zIndex: 20,
                    }}
                  >
                    <div
                      style={{
                        display: 'inline-flex',
                        background: '#14A750',
                        color: '#FFFFFF',
                        padding: '5px 14px',
                        borderRadius: '20px',
                        fontSize: '11px',
                        fontWeight: '700',
                        alignItems: 'center',
                        gap: '5px',
                        boxShadow: '0 4px 12px rgba(20, 167, 80, 0.28)',
                      }}
                    >
                      <span>💳</span>
                      <span>Payment Schedule</span>
                    </div>
                  </div>

                  <img
                    src="/projects/united-palm-greens/payment-schedule-120.jpg"
                    alt="United Palm Greens 120 Sq. Yds Payment Schedule"
                    style={{
                      maxHeight: '100%',
                      maxWidth: '100%',
                      objectFit: 'contain',
                      display: 'block',
                      borderRadius: '8px',
                      boxShadow: '0 4px 16px rgba(15, 23, 42, 0.12)',
                    }}
                  />

                  <div
                    style={{
                      position: 'absolute',
                      bottom: '8px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      background: 'rgba(15, 23, 42, 0.72)',
                      backdropFilter: 'blur(4px)',
                      color: '#FFFFFF',
                      padding: '3px 10px',
                      borderRadius: '12px',
                      fontSize: '10px',
                      fontWeight: '600',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      whiteSpace: 'nowrap',
                      pointerEvents: 'none',
                    }}
                  >
                    <span>🔍</span>
                    <span>Click to enlarge</span>
                  </div>
                </div>

                {/* Card Body (Matching Karachi Enclave & GM Lakhani Structure) */}
                <div style={{ padding: '22px 24px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '4px' }}>
                    <h4 style={{ fontSize: '22px', fontWeight: '900', color: '#0F172A', margin: 0 }}>
                      Residential Plot
                    </h4>
                    <span style={{ fontSize: '12px', fontWeight: '700', color: '#14A750' }}>
                      120 SQ. YDS
                    </span>
                  </div>

                  <div style={{ fontSize: '12px', color: '#64748B', fontWeight: '600', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <span>📍</span>
                    <span>Main 400 ft Wide Road, Scheme 43</span>
                  </div>

                  <p style={{ fontSize: '12.5px', color: '#475569', lineHeight: 1.5, margin: '0 0 12px 0', minHeight: '38px' }}>
                    Booking PKR 10 Lac · 36 Monthly Installments (PKR 45,000) · 6 Half-Yearly · Possession PKR 10 Lac
                  </p>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', paddingTop: '10px', borderTop: '1px solid #F1F5F9' }}>
                    <span style={{ fontSize: '11.5px', fontWeight: '700', color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                      Total Price
                    </span>
                    <span style={{ fontSize: '15px', fontWeight: '900', color: '#0F172A' }}>
                      PKR 60 Lac
                    </span>
                  </div>

                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <a
                      href="#booking-form"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToForm();
                      }}
                      style={{
                        flex: 1,
                        background: '#14A750',
                        color: '#FFFFFF',
                        padding: '11px 14px',
                        borderRadius: '10px',
                        fontSize: '13px',
                        fontWeight: '700',
                        textDecoration: 'none',
                        textAlign: 'center',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '5px',
                        boxShadow: '0 4px 14px rgba(20, 167, 80, 0.35)',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                      }}
                    >
                      <span>Book this plot</span>
                      <span>↑</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Lightbox Modal */}
        {lightboxImg && (
          <div
            onClick={() => setLightboxImg(null)}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(15, 23, 42, 0.85)',
              backdropFilter: 'blur(8px)',
              zIndex: 9999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
              boxSizing: 'border-box',
            }}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                position: 'relative',
                maxWidth: '94vw',
                maxHeight: '94vh',
                background: '#FFFFFF',
                borderRadius: '18px',
                overflow: 'hidden',
                boxShadow: '0 30px 70px rgba(0,0,0,0.45)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 20px', borderBottom: '1px solid #E2E8F0', background: '#F8FAFC' }}>
                <span style={{ fontSize: '15px', fontWeight: '800', color: '#0F172A' }}>{lightboxImg.title}</span>
                <button
                  type="button"
                  onClick={() => setLightboxImg(null)}
                  aria-label="Close"
                  style={{
                    background: '#E2E8F0',
                    color: '#0F172A',
                    border: 'none',
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    fontSize: '18px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  ×
                </button>
              </div>
              <div style={{ padding: '16px', overflow: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#FFFFFF' }}>
                <img
                  src={lightboxImg.src}
                  alt={lightboxImg.title}
                  style={{ maxWidth: '88vw', maxHeight: '78vh', objectFit: 'contain', display: 'block', borderRadius: '8px' }}
                />
              </div>
            </div>
          </div>
        )}

        {/* 5. AMENITIES & LIFESTYLE FACILITIES (4x2 Icon Grid) */}
        <section id="amenities" style={{ background: '#F8FAFC', padding: '52px 0', borderTop: '1px solid #E2E8F0' }}>
          <div className="ke-section-container" style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 32px', boxSizing: 'border-box' }}>
            <div style={{ textAlign: 'center', margin: '0 auto 32px' }}>
              <h2 style={{ fontSize: 'clamp(26px, 3vw, 36px)', fontWeight: '900', color: '#0F172A', margin: 0 }}>
                Amenities &amp; Lifestyle Facilities
              </h2>
            </div>

            <div className="amenities-4x2-grid">
              {amenities.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    borderRadius: '14px',
                    padding: '28px 18px',
                    textAlign: 'center',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '14px',
                    boxShadow: '0 4px 16px rgba(15, 23, 42, 0.04)',
                    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                  }}
                >
                  <div>{item.icon}</div>
                  <div style={{ fontSize: '12px', fontWeight: '800', color: '#1E293B', letterSpacing: '0.05em', lineHeight: 1.4 }}>
                    {item.title}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. LIFE AT UNITED PALM GREENS (VIDEO WALKTHROUGH) */}
        <section
          ref={videoContainerRef}
          style={{
            padding: '56px 0',
            background: '#FFFFFF',
            borderTop: '1px solid #E2E8F0',
          }}
        >
          <div className="ke-section-container" style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 32px', boxSizing: 'border-box' }}>
            <div style={{ textAlign: 'center', margin: '0 auto 30px' }}>
              <h2 style={{ fontSize: 'clamp(26px, 3vw, 36px)', fontWeight: '900', color: '#0F172A', margin: 0 }}>
                Life at United Palm Greens
              </h2>
            </div>

            <div
              style={{
                position: 'relative',
                width: '100%',
                paddingBottom: '56.25%',
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: '0 24px 60px rgba(15, 23, 42, 0.16)',
                border: '1px solid #E2E8F0',
                background: '#0F172A',
              }}
            >
              <iframe
                ref={videoIframeRef}
                src={getVideoEmbedUrl(UPG_VIDEO_URL)}
                title="United Palm Greens Walkthrough Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  border: 0,
                }}
              />
            </div>
          </div>
        </section>

        {/* 7. PROJECT LOCATION & NEARBY AREAS */}
        <section id="location" style={{ background: '#F8FAFC', padding: '56px 0', borderTop: '1px solid #E2E8F0' }}>
          <div className="ke-section-container" style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 32px', boxSizing: 'border-box' }}>
            <div style={{ textAlign: 'center', margin: '0 auto 36px' }}>
              <h2 style={{ fontSize: 'clamp(26px, 3vw, 36px)', fontWeight: '900', color: '#0F172A', margin: 0 }}>
                Project Location &amp; Nearby Areas
              </h2>
            </div>

            <div className="location-split-grid">
              {/* Left Column: Embedded Google Map */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '440px',
                  borderRadius: '18px',
                  overflow: 'hidden',
                  boxShadow: '0 16px 40px rgba(15, 23, 42, 0.12)',
                  border: '1px solid #E2E8F0',
                  background: '#E2E8F0',
                }}
              >
                <iframe
                  title="United Palm Greens Location Map"
                  src="https://maps.google.com/maps?q=25.025129,67.050653&z=16&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0, display: 'block' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />

                <a
                  href="https://www.google.com/maps/place/25%C2%B001'30.5%22N+67%C2%B003'02.4%22E/@25.025129,67.050653,17z"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    position: 'absolute',
                    top: '16px',
                    left: '16px',
                    background: '#FFFFFF',
                    color: '#0F172A',
                    fontSize: '12.5px',
                    fontWeight: '700',
                    padding: '8px 14px',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    boxShadow: '0 4px 14px rgba(0, 0, 0, 0.12)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    border: '1px solid #E2E8F0',
                    zIndex: 10,
                  }}
                >
                  <span>Open in Maps</span>
                  <span>↗</span>
                </a>
              </div>

              {/* Right Column: Nearby Landmarks */}
              <div style={{ padding: '8px 0' }}>
                <h3 style={{ fontSize: '26px', fontWeight: '800', color: '#D97706', margin: '0 0 8px 0', letterSpacing: '-0.01em' }}>
                  Nearby
                </h3>
                <div style={{ width: '42px', height: '3px', background: '#D97706', borderRadius: '2px', marginBottom: '24px' }} />

                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  {[
                    { name: 'Main 400 ft Wide Road, Scheme 43', time: 'Direct Front' },
                    { name: 'Northern Bypass (M-10) Interchange', time: '3–5 min' },
                    { name: 'Surjani Town & Sector 4B Commercial Belt', time: '4–6 min' },
                    { name: 'North Karachi & Power House Chowrangi', time: '8–10 min' },
                    { name: 'Dreamworld Resort & Super Highway Link', time: '10–12 min' },
                    { name: 'M-9 Karachi–Hyderabad Motorway', time: '12–15 min' },
                  ].map((item, idx, arr) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '14px 0',
                        borderBottom: idx < arr.length - 1 ? '1px solid #E2E8F0' : 'none',
                      }}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D97706" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <div style={{ fontSize: '15px', color: '#1E293B' }}>
                        <span style={{ fontWeight: '600' }}>{item.name}</span>
                        <span style={{ color: '#64748B', margin: '0 6px' }}>—</span>
                        <span style={{ color: '#475569', fontWeight: '500' }}>{item.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer c={c} />
    </>
  );
}
