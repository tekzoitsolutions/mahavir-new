import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Info, ShieldCheck, Sparkles } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import PageBanner, { PAGE_BANNERS } from '../components/PageBanner';
import ServiceCard from '../components/ServiceCard';
import AppointmentForm from '../components/AppointmentForm';
import { useWebsite } from '../context/WebsiteContext';

export default function Wellness() {
  const { homepage, wellness, publishedWellness } = useWebsite();
  const ws = homepage?.wellnessSection || {};
  const formRef = useRef(null);
  const [selectedService, setSelectedService] = useState('General Wellness Consultation Enquiry');

  const scrollToForm = (serviceName) => {
    if (serviceName) setSelectedService(serviceName);
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <SeoHead
        title="IV & Wellness"
        description={ws.description || 'Explore personalized wellness, preventive health and medically supervised care.'}
      />

      <PageBanner
        eyebrow={ws.eyebrow || 'Preventive & Wellness Vision'}
        title={ws.heading || 'Discover a New Approach to Wellness.'}
        description={ws.description || 'Explore personalized wellness, preventive health and medically supervised care.'}
        image={PAGE_BANNERS.wellness}
      />

      {/* Longevium-inspired Physician-Supervised Approach */}
      <section className="section section-ivory">
        <div className="container">
          <div className="editorial-rule">
            <span>Clinical Wellness Methodology</span>
            <span>Physician-Guided</span>
          </div>

          <div className="grid-3" style={{ marginBottom: '2.5rem' }}>
            {[
              {
                title: 'Consultation Before Intervention',
                desc: 'Every proposed IV or preventive protocol begins with a clinical history review and physician assessment rather than off-the-shelf drips.',
              },
              {
                title: 'Diagnostic Clarity',
                desc: 'Recommendations are informed by objective laboratory baselines and individual health parameters where clinically appropriate.',
              },
              {
                title: 'Verified Medical Claims Only',
                desc: 'Mahavir Clinic maintains strict editorial governance: unverified wellness categories remain unpublished until formally approved by clinic leadership.',
              },
            ].map((pillar, i) => (
              <div key={i} className="luxury-card" style={{ padding: '1.65rem' }}>
                <ShieldCheck size={22} color="#D4A017" style={{ marginBottom: '0.85rem' }} />
                <h2 style={{ fontSize: '1.45rem', marginBottom: '0.5rem' }}>{pillar.title}</h2>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>{pillar.desc}</p>
              </div>
            ))}
          </div>

          {publishedWellness.length > 0 ? (
            <>
              <div className="section-header">
                <div className="eyebrow">Approved Wellness Offerings</div>
                <h2 className="section-title">Clinic-Approved Wellness Services</h2>
              </div>
              <div className="grid-3">
                {publishedWellness.map((item, idx) => (
                  <ServiceCard
                    key={item.id}
                    service={item}
                    index={idx}
                    onEnquire={(w) => scrollToForm(w.name)}
                  />
                ))}
              </div>
            </>
          ) : (
            <div>
              <div className="notice-banner" style={{ marginBottom: '2rem' }}>
                <Info size={18} color="#D4A017" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>Pending Clinic Verification:</strong> The {wellness.length} IV Therapy &amp; Wellness categories below are currently staged as <strong>proposed content templates</strong> and kept unpublished until reviewed and approved by Mahavir Clinic. No guaranteed health outcomes or confirmed treatments are claimed. Clinic administrators can review and approve offerings in{' '}
                  <Link to="/admin/wellness" style={{ textDecoration: 'underline', fontWeight: 600, color: '#A87912' }}>
                    Admin &rarr; IV &amp; Wellness
                  </Link>.
                </div>
              </div>

              <div className="grid-2" style={{ gap: '1.35rem' }}>
                {wellness.map((item) => (
                  <div key={item.id} className="luxury-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1rem', overflow: 'hidden' }}>
                    <div>
                      {item.image && (
                        <div style={{ height: '185px', margin: '-1.5rem -1.5rem 1.15rem', overflow: 'hidden', background: '#F4ECDA' }}>
                          <img
                            src={item.image}
                            alt={item.name}
                            loading="lazy"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                        </div>
                      )}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.65rem', flexWrap: 'wrap' }}>
                        <span className="badge badge-demo">Proposed · Unpublished</span>
                        <span className="badge badge-neutral">{item.category}</span>
                      </div>
                      <h3 style={{ fontSize: '1.45rem', marginBottom: '0.45rem' }}>{item.name}</h3>
                      <p style={{ fontSize: '0.91rem', color: 'var(--text-secondary)', marginBottom: '0.6rem' }}>
                        {item.description}
                      </p>
                      <div style={{ fontSize: '0.84rem', color: 'var(--text-primary)', display: 'flex', gap: '0.45rem', alignItems: 'flex-start', marginBottom: '0.35rem' }}>
                        <Sparkles size={14} color="#D4A017" style={{ flexShrink: 0, marginTop: '3px' }} />
                        <span><strong>Proposed Purpose:</strong> {item.purpose}</span>
                      </div>
                      <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', display: 'flex', gap: '0.45rem', alignItems: 'flex-start' }}>
                        <CheckCircle2 size={14} color="#A87912" style={{ flexShrink: 0, marginTop: '3px' }} />
                        <span><strong>Consultation Scope:</strong> {item.consultationInfo}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => scrollToForm('General Wellness Consultation Enquiry')}
                      className="btn btn-outline-dark btn-sm"
                      style={{ alignSelf: 'flex-start' }}
                    >
                      Register Consultation Interest
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section ref={formRef} className="section section-dark">
        <div className="container" style={{ maxWidth: '880px' }}>
          <div className="section-header centered">
            <div className="eyebrow">Wellness Consultation</div>
            <h2 className="section-title">Submit Wellness Enquiry</h2>
          </div>
          <AppointmentForm dark defaultServiceName={selectedService} />
        </div>
      </section>
    </>
  );
}
