import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, CheckCircle2, Fingerprint } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useAppStore } from '../store';

const INTRO_COPY = {
  en: {
    network: 'PUNE HEALTH NETWORK · IMMUNIZATION',
    record: 'IMMUNIZATION RECORD',
    recordTitle: 'Family immunization',
    sample: 'SAMPLE',
    course: 'Vaccines, reminders & certificates in one place.',
    verified: 'SHA-256 VERIFIED',
    steps: ['FAMILY', 'VACCINES', 'REMINDERS', 'CLINICS', 'CERTIFICATE'],
    shared: 'CROSS-CLINIC RECORD',
    location: 'PUNE · MAHARASHTRA',
    headline: 'Every dose. One trusted record.',
    subtitle: 'For your family. Ready at every VacTrack clinic.',
  },
  hi: {
    network: 'पुणे स्वास्थ्य नेटवर्क · टीकाकरण',
    record: 'टीकाकरण रिकॉर्ड',
    recordTitle: 'पारिवारिक टीकाकरण',
    sample: 'नमूना',
    course: 'टीके, रिमाइंडर और प्रमाणपत्र एक जगह',
    verified: 'SHA-256 से सत्यापित',
    steps: ['परिवार', 'टीके', 'रिमाइंडर', 'क्लिनिक', 'प्रमाणपत्र'],
    shared: 'क्लिनिकों में साझा रिकॉर्ड',
    location: 'पुणे · महाराष्ट्र',
    headline: 'हर खुराक का एक भरोसेमंद रिकॉर्ड।',
    subtitle: 'आपके परिवार के लिए। VacTrack क्लिनिकों में उपलब्ध।'
  },
  mr: {
    network: 'पुणे आरोग्य नेटवर्क · लसीकरण',
    record: 'लसीकरण नोंद',
    recordTitle: 'कुटुंब लसीकरण',
    sample: 'नमुना',
    course: 'लसी, स्मरणपत्रे आणि प्रमाणपत्रे एका ठिकाणी',
    verified: 'SHA-256 द्वारे सत्यापित',
    steps: ['कुटुंब', 'लसी', 'स्मरणपत्रे', 'क्लिनिक', 'प्रमाणपत्र'],
    shared: 'क्लिनिकदरम्यान सामायिक नोंद',
    location: 'पुणे · महाराष्ट्र',
    headline: 'प्रत्येक डोसची एक विश्वासार्ह नोंद.',
    subtitle: 'VacTrack नेटवर्कमधील प्रत्येक क्लिनिकमध्ये उपलब्ध.',
  },
} as const;

const STEPS = [1, 2, 3, 4, 5];

export function EntryIntro3D() {
  const [visible, setVisible] = useState(() =>
    typeof window !== 'undefined' && !window.sessionStorage.getItem('vactrack-entry-seen')
  );
  const reducedMotion = useReducedMotion();
  const language = useAppStore((state) => state.language);
  const copy = INTRO_COPY[language] ?? INTRO_COPY.en;
  const calm = Boolean(reducedMotion);

  useEffect(() => {
    if (sessionStorage.getItem('vactrack-entry-seen')) return;
    setVisible(true);

    // Mark it after the animation so React StrictMode can replay this effect safely.
    const timer = window.setTimeout(() => {
      sessionStorage.setItem('vactrack-entry-seen', '1');
      setVisible(false);
    }, calm ? 500 : 3200);

    return () => window.clearTimeout(timer);
  }, [calm, visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="vt-entry-intro fixed inset-0 z-[100] overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.012,
            transition: { duration: calm ? 0.18 : 0.42, ease: 'easeInOut' },
          }}
          aria-hidden="true"
        >
          <motion.header
            className="vt-intro-topline"
            initial={calm ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: calm ? 0 : 0.45, delay: calm ? 0 : 0.12 }}
          >
            <span className="vt-intro-wordmark">VAC<span>TRACK</span></span>
            <span className="vt-intro-network">{copy.network}</span>
          </motion.header>

          <main className="vt-intro-main">
            <div className="vt-intro-stage">
              <motion.div
                className="vt-intro-card-stack"
                initial={calm ? false : { opacity: 0, y: 24, rotateX: 8, rotateY: -5, scale: 0.975 }}
                animate={{ opacity: 1, y: 0, rotateX: 0, rotateY: 0, scale: 1 }}
                transition={{ duration: calm ? 0 : 0.72, delay: calm ? 0 : 0.08, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <div className="vt-intro-card-underlay" />
                <article className="vt-intro-record">
                  <div className="vt-intro-record-head">
                    <div className="vt-intro-record-title">
                      <span>{copy.record}<i> / {copy.sample}</i></span>
                      <strong>{copy.recordTitle}</strong>
                      <small>{copy.course}</small>
                    </div>
                    <motion.div
                      className="vt-intro-verified"
                      initial={calm ? false : { opacity: 0, scale: 0.8, rotate: -8 }}
                      animate={{ opacity: 1, scale: 1, rotate: 0 }}
                      transition={{ duration: calm ? 0 : 0.48, delay: calm ? 0 : 0.95, type: 'spring', stiffness: 220, damping: 18 }}
                    >
                      <CheckCircle2 size={17} strokeWidth={2} />
                      <span>{copy.verified}</span>
                    </motion.div>
                  </div>

                  <div className="vt-intro-dose-track">
                    <motion.span
                      className="vt-intro-dose-connector"
                      initial={calm ? false : { scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: calm ? 0 : 0.92, delay: calm ? 0 : 0.72, ease: [0.22, 1, 0.36, 1] }}
                    />
                    {STEPS.map((step, index) => (
                      <motion.div
                        className="vt-intro-dose"
                        key={step}
                        initial={calm ? false : { opacity: 0, y: 7 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: calm ? 0 : 0.3, delay: calm ? 0 : 0.25 + index * 0.09 }}
                      >
                        <span className={`vt-intro-dose-node ${index < 2 ? 'is-complete' : ''}`}>
                          {index < 2 ? <Check size={13} strokeWidth={2.6} /> : String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="vt-intro-dose-label">{copy.steps[index]}</span>
                      </motion.div>
                    ))}
                  </div>

                  <div className="vt-intro-record-foot">
                    <span><Fingerprint size={15} strokeWidth={1.8} /> {copy.shared}</span>
                    <span>{copy.location}</span>
                  </div>
                </article>
              </motion.div>
            </div>

            <motion.div
              className="vt-intro-caption"
              initial={calm ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: calm ? 0 : 0.48, delay: calm ? 0 : 0.72 }}
            >
              <span className="vt-intro-caption-rule" />
              <p>{copy.headline}</p>
              <small>{copy.subtitle}</small>
            </motion.div>
          </main>
        </motion.div>
      )}
    </AnimatePresence>
  );
}





