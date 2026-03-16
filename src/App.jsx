import { useState } from "react";
import heroStufa from "./assets/hero-stufa.png";
import showroomImg from "./assets/showroom.png";
import stufaVentilata from "./assets/stufa-ventilata.png";
import stufaCanalizzata from "./assets/stufa-canalizzata.png";
import stufaTermostufa from "./assets/stufa-termostufa.png";

const WHATSAPP_NUMBER = "393331234567"; // solo cifre, senza +
const PHONE_NUMBER_DISPLAY = "+39 333 123 4567";
const PHONE_NUMBER_TEL = "+393331234567";
const EMAIL_ADDRESS = "info@stufeapellet.it";
const BUSINESS_NAME = "CalorPellet";
const ADDRESS = "Via Esempio 123, 00100 Roma (RM)";

const faqData = [
  {
    q: "Quanto costa una stufa a pellet?",
    a: "Dipende dal modello, dalla potenza e dalle caratteristiche. I prezzi partono da circa €800 per una stufa ventilata base fino a €3000+ per le termostufe top di gamma. Il preventivo è sempre gratuito.",
  },
  {
    q: "Quanto si risparmia rispetto al gas?",
    a: "In media, il pellet costa il 30-40% in meno rispetto al gas metano per riscaldare gli stessi ambienti. Il risparmio effettivo dipende dall'isolamento della casa e dal modello scelto.",
  },
  {
    q: "L'installazione è inclusa nel prezzo?",
    a: "Sì, offriamo pacchetti con stufa + installazione completa. Nel preventivo è sempre tutto incluso: stufa, canna fumaria se necessaria, installazione e collaudo.",
  },
  {
    q: "Serve la canna fumaria?",
    a: "Sì, la stufa a pellet necessita di uno scarico fumi. Se non ce l'hai, possiamo installarla noi. Valutiamo tutto durante il sopralluogo gratuito.",
  },
  {
    q: "Ci sono incentivi o detrazioni fiscali?",
    a: "Sì. Le stufe a pellet possono beneficiare del Conto Termico 2.0 e delle detrazioni fiscali fino al 65%. Ti aiutiamo con tutta la documentazione.",
  },
  {
    q: "Fate anche manutenzione?",
    a: "Sì. Offriamo servizio di pulizia annuale, controllo fumi e sostituzione ricambi. La manutenzione regolare è fondamentale per l'efficienza e la sicurezza.",
  },
];

const steps = [
  {
    number: "01",
    title: "Contattaci",
    desc: "Chiamaci, scrivici su WhatsApp o compila il form. Ti rispondiamo entro 24 ore.",
  },
  {
    number: "02",
    title: "Sopralluogo Gratuito",
    desc: "Veniamo a casa tua, valutiamo lo spazio, ti consigliamo il modello ideale. Zero costi.",
  },
  {
    number: "03",
    title: "Preventivo Su Misura",
    desc: "Ti presentiamo il preventivo dettagliato. Prezzo chiaro, nessuna sorpresa. Possibilità di finanziamento.",
  },
  {
    number: "04",
    title: "Installazione e Via",
    desc: "I nostri tecnici installano la stufa a norma. Ti spieghiamo tutto sul funzionamento. Calore garantito.",
  },
];

function App() {
  const [openFaqIndex, setOpenFaqIndex] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -80;
      const y =
        el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Buongiorno, vorrei informazioni sulle stufe"
  )}`;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap');

        :root {
          --bg-main: #ffffff;
          --bg-alt: #F9FAFB;
          --bg-soft: #F3F4F6;
          --bg-footer: #1F2937;
          --accent: #E85D04;
          --accent-hover: #D4520A;
          --accent-secondary: #1E3A5F;
          --text-heading: #111827;
          --text-body: #4B5563;
          --text-muted: #9CA3AF;
          --border: #E5E7EB;
          --radius-card: 12px;
          --radius-button: 10px;
          --shadow-card: 0 2px 8px rgba(0,0,0,0.06);
          --max-width: 1200px;
        }

        * {
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          margin: 0;
          font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          background-color: var(--bg-main);
          color: var(--text-body);
        }

        .page-root {
          background-color: var(--bg-main);
        }

        a {
          color: inherit;
          text-decoration: none;
        }

        img {
          max-width: 100%;
          display: block;
        }

        .container {
          max-width: var(--max-width);
          margin: 0 auto;
          padding: 0 1.5rem;
        }

        @media (min-width: 1024px) {
          .container {
            padding: 0 2rem;
          }
        }

        .section {
          padding: clamp(4rem, 8vw, 6.5rem) 0;
        }

        .section-alt {
          background-color: var(--bg-alt);
        }

        .section-soft {
          background-color: var(--bg-soft);
        }

        .section-title-wrap {
          text-align: center;
          margin-bottom: 2.5rem;
        }

        .section-label {
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--accent);
          margin-bottom: 0.4rem;
        }

        .section-title {
          font-family: 'DM Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          color: var(--text-heading);
          font-size: clamp(1.75rem, 3vw, 2rem);
          font-weight: 700;
          margin: 0;
        }

        .section-subtitle {
          max-width: 38rem;
          margin: 0.75rem auto 0;
          font-size: 1rem;
          color: var(--text-body);
          line-height: 1.7;
        }

        /* Top bar */
        .top-bar {
          display: none;
          background-color: var(--accent-secondary);
          color: #ffffff;
          font-size: 0.75rem;
          height: 36px;
        }

        .top-bar-inner {
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .top-bar-left,
        .top-bar-right {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          white-space: nowrap;
        }

        @media (min-width: 768px) {
          .top-bar {
            display: block;
          }
        }

        /* Navbar */
        .navbar-wrapper {
          position: sticky;
          top: 0;
          z-index: 50;
          background-color: #ffffff;
          box-shadow: 0 1px 3px rgba(0,0,0,0.08);
        }

        @media (min-width: 768px) {
          .navbar-wrapper {
            top: 0;
          }
        }

        .navbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.9rem 0;
          gap: 1rem;
        }

        .navbar-left {
          display: flex;
          flex-direction: column;
          gap: 0.15rem;
        }

        .navbar-brand {
          font-family: 'DM Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          font-size: 1.4rem;
          font-weight: 700;
          color: var(--text-heading);
        }

        .navbar-sub {
          font-size: 0.7rem;
          color: var(--text-muted);
        }

        .navbar-center {
          display: none;
          align-items: center;
          gap: 1.75rem;
          font-size: 0.9rem;
        }

        .navbar-link {
          color: var(--text-body);
          cursor: pointer;
          transition: color 0.2s ease;
        }

        .navbar-link:hover {
          color: var(--accent);
        }

        .navbar-right {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .navbar-phone {
          display: none;
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--accent-secondary);
          white-space: nowrap;
        }

        @media (min-width: 1024px) {
          .navbar-center {
            display: flex;
          }
          .navbar-phone {
            display: inline-flex;
          }
        }

        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0.85rem 1.75rem;
          border-radius: var(--radius-button);
          border: 1px solid transparent;
          font-size: 0.9rem;
          font-weight: 600;
          cursor: pointer;
          transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease, transform 0.15s ease;
          text-decoration: none;
          white-space: nowrap;
        }

        .btn-primary {
          background-color: var(--accent);
          color: #ffffff;
          box-shadow: 0 8px 18px rgba(232,93,4,0.18);
        }

        .btn-primary:hover {
          background-color: var(--accent-hover);
          box-shadow: 0 10px 24px rgba(212,82,10,0.28);
        }

        .btn-outline {
          background-color: #ffffff;
          color: var(--text-heading);
          border-color: var(--border);
        }

        .btn-outline:hover {
          border-color: var(--accent);
          color: var(--accent);
          background-color: #ffffff;
        }

        .btn-light {
          background-color: transparent;
          color: #ffffff;
          border-color: rgba(255,255,255,0.3);
        }

        .btn-light:hover {
          border-color: #ffffff;
          background-color: rgba(255,255,255,0.05);
        }

        .btn-lg {
          padding: 1rem 2rem;
          font-size: 1rem;
        }

        .btn:active {
          transform: translateY(1px);
          box-shadow: none;
        }

        .navbar-cta {
          display: none;
        }

        @media (min-width: 768px) {
          .navbar-cta {
            display: inline-flex;
          }
        }

        .hamburger {
          border: 1px solid var(--border);
          border-radius: 999px;
          padding: 0.45rem 0.7rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.45rem;
          cursor: pointer;
          background-color: #ffffff;
        }

        .hamburger-label {
          font-size: 0.78rem;
          color: var(--text-body);
        }

        .hamburger-lines {
          display: inline-flex;
          flex-direction: column;
          gap: 0.16rem;
        }

        .hamburger-line {
          width: 16px;
          height: 2px;
          background-color: var(--text-heading);
          border-radius: 999px;
          transition: transform 0.2s ease, opacity 0.2s ease;
        }

        .hamburger.open .hamburger-line:nth-child(1) {
          transform: translateY(2px) rotate(45deg);
        }

        .hamburger.open .hamburger-line:nth-child(2) {
          opacity: 0;
        }

        .hamburger.open .hamburger-line:nth-child(3) {
          transform: translateY(-2px) rotate(-45deg);
        }

        @media (min-width: 1024px) {
          .hamburger {
            display: none;
          }
        }

        .mobile-menu {
          display: none;
          border-top: 1px solid var(--border);
          padding-bottom: 1rem;
        }

        .mobile-menu.open {
          display: block;
        }

        .mobile-menu-inner {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          padding-top: 0.5rem;
        }

        .mobile-menu-links {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          font-size: 0.95rem;
        }

        .mobile-menu-link {
          padding: 0.3rem 0;
          color: var(--text-body);
        }

        .mobile-menu-link:hover {
          color: var(--accent);
        }

        .mobile-menu-cta {
          margin-top: 0.75rem;
        }

        /* Hero */
        .hero {
          background-color: var(--bg-alt);
        }

        .hero-inner {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.5rem;
          align-items: center;
        }

        @media (min-width: 900px) {
          .hero-inner {
            grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
            gap: 3.5rem;
          }
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0.35rem 0.95rem;
          border-radius: 999px;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          background-color: rgba(232,93,4,0.08);
          color: var(--accent);
          margin-bottom: 1.25rem;
        }

        .hero-heading {
          font-family: 'DM Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          font-size: clamp(2.1rem, 4.4vw, 3rem);
          font-weight: 700;
          line-height: 1.15;
          color: var(--text-heading);
          margin: 0 0 0.75rem;
        }

        .hero-heading span {
          color: var(--accent);
        }

        .hero-sub {
          font-size: 1.05rem;
          line-height: 1.7;
          color: var(--text-body);
          max-width: 30rem;
          margin-bottom: 1.75rem;
        }

        .hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .hero-trust {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem 1.25rem;
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        .hero-phone-inline {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.95rem;
          color: var(--accent-secondary);
          font-weight: 500;
          margin-top: 0.3rem;
        }

        .hero-phone-inline span {
          font-weight: 600;
        }

        .hero-media {
          background-color: #e5e7eb;
          border-radius: 18px;
          border: 1px solid var(--border);
          box-shadow: 0 18px 45px rgba(15,23,42,0.18);
          overflow: hidden;
        }

        .hero-media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        /* Chi siamo */
        .about-inner {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.5rem;
          align-items: center;
        }

        @media (min-width: 900px) {
          .about-inner {
            grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
          }
        }

        .about-media {
          background-color: #e5e7eb;
          border-radius: 18px;
          min-height: 220px;
          border: 1px solid var(--border);
          box-shadow: var(--shadow-card);
          overflow: hidden;
        }

        .about-media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .about-title {
          font-family: 'DM Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          font-size: clamp(1.8rem, 3.2vw, 2rem);
          font-weight: 700;
          color: var(--text-heading);
          margin: 0 0 1rem;
        }

        .about-body {
          font-size: 1rem;
          line-height: 1.8;
          color: var(--text-body);
          margin: 0 0 0.75rem;
        }

        .about-body strong {
          color: var(--text-heading);
        }

        /* Prodotti */
        .products-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.75rem;
          margin-bottom: 1.75rem;
        }

        @media (min-width: 768px) {
          .products-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        .card {
          background-color: #ffffff;
          border-radius: var(--radius-card);
          border: 1px solid var(--border);
          box-shadow: var(--shadow-card);
          overflow: hidden;
        }

        .card-media-placeholder {
          height: 200px;
          background-color: var(--bg-soft);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .card-media-placeholder img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .card-body {
          padding: 1.5rem;
        }

        .card-tag {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0.25rem 0.9rem;
          border-radius: 999px;
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          background-color: rgba(232,93,4,0.08);
          color: var(--accent);
          margin-bottom: 0.85rem;
        }

        .card-title {
          font-family: 'DM Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-heading);
          margin: 0 0 0.5rem;
        }

        .card-text {
          font-size: 0.9rem;
          color: var(--text-body);
          line-height: 1.7;
          margin: 0 0 1.1rem;
        }

        .products-brands {
          text-align: center;
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        /* Perché sceglierci */
        .benefits-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }

        @media (min-width: 640px) {
          .benefits-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (min-width: 1024px) {
          .benefits-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        .benefit-card {
          background-color: var(--bg-alt);
          border-radius: var(--radius-card);
          border: 1px solid var(--border);
          padding: 1.75rem;
          text-align: center;
        }

        .benefit-icon {
          font-size: 1.8rem;
          margin-bottom: 0.6rem;
        }

        .benefit-title {
          font-family: 'DM Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          font-size: 1rem;
          font-weight: 700;
          color: var(--text-heading);
          margin: 0 0 0.45rem;
        }

        .benefit-text {
          font-size: 0.9rem;
          color: var(--text-body);
          line-height: 1.6;
          margin: 0;
        }

        /* Come funziona */
        .steps-wrapper {
          position: relative;
        }

        .steps-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
        }

        @media (min-width: 900px) {
          .steps-grid {
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 1.75rem;
          }

          .steps-connector {
            position: absolute;
            top: 3.3rem;
            left: 0;
            right: 0;
            height: 1px;
            border-top: 1px dashed var(--border);
            z-index: 0;
          }
        }

        @media (max-width: 899px) {
          .steps-connector {
            position: absolute;
            top: 0;
            bottom: 0;
            left: 1.1rem;
            width: 1px;
            border-left: 1px dashed var(--border);
            z-index: 0;
          }
        }

        .step-card {
          position: relative;
          z-index: 1;
          padding-left: 0;
        }

        @media (max-width: 899px) {
          .step-card {
            padding-left: 2.4rem;
          }
        }

        .step-number {
          font-family: 'DM Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          font-size: 2.4rem;
          font-weight: 700;
          color: var(--accent);
          margin-bottom: 0.3rem;
        }

        @media (max-width: 899px) {
          .step-number {
            position: absolute;
            left: 0;
            top: 0.1rem;
          }
        }

        .step-title {
          font-size: 1rem;
          font-weight: 700;
          color: var(--text-heading);
          margin: 0 0 0.4rem;
        }

        .step-text {
          font-size: 0.9rem;
          color: var(--text-body);
          line-height: 1.6;
          margin: 0;
        }

        /* Recensioni */
        .reviews-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }

        @media (min-width: 900px) {
          .reviews-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        .review-card {
          background-color: var(--bg-alt);
          border-radius: var(--radius-card);
          border: 1px solid var(--border);
          padding: 1.75rem;
          box-shadow: var(--shadow-card);
        }

        .review-stars {
          font-size: 1rem;
          margin-bottom: 0.6rem;
        }

        .review-text {
          font-size: 0.9rem;
          line-height: 1.7;
          color: var(--text-body);
          margin: 0 0 0.8rem;
        }

        .review-meta {
          font-size: 0.82rem;
          color: var(--text-muted);
        }

        /* CTA section */
        .cta-block {
          background-color: var(--accent-secondary);
          border-radius: 16px;
          padding: clamp(2.7rem, 6vw, 3.5rem) clamp(1.8rem, 5vw, 3rem);
          text-align: center;
          color: #ffffff;
        }

        .cta-title {
          font-family: 'DM Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          font-size: clamp(1.8rem, 3.2vw, 2.1rem);
          font-weight: 700;
          margin: 0 0 0.7rem;
        }

        .cta-sub {
          font-size: 1rem;
          color: rgba(255,255,255,0.75);
          max-width: 32rem;
          margin: 0 auto 1.7rem;
          line-height: 1.7;
        }

        .cta-actions {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 0.9rem;
          margin-bottom: 1.5rem;
        }

        .cta-phone {
          font-size: 1.1rem;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
        }

        /* FAQ */
        .faq-list {
          display: flex;
          flex-direction: column;
          gap: 0.9rem;
          max-width: 820px;
          margin: 0 auto;
        }

        .faq-item {
          border-radius: var(--radius-card);
          border: 1px solid var(--border);
          background-color: #ffffff;
          box-shadow: var(--shadow-card);
          overflow: hidden;
        }

        .faq-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem 1.2rem;
          cursor: pointer;
          gap: 0.75rem;
          background-color: #f9fafb;
        }

        .faq-question {
          font-size: 0.98rem;
          font-weight: 600;
          color: var(--text-heading);
        }

        .faq-icon {
          width: 26px;
          height: 26px;
          border-radius: 999px;
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1rem;
          color: var(--text-heading);
          flex-shrink: 0;
          background-color: transparent;
        }

        .faq-body {
          padding: 0 1.2rem 0;
          max-height: 0;
          opacity: 0;
          overflow: hidden;
          transition: max-height 0.26s ease, opacity 0.22s ease, padding-bottom 0.22s ease;
        }

        .faq-body.open {
          padding-bottom: 1rem;
          max-height: 300px;
          opacity: 1;
        }

        .faq-answer {
          font-size: 0.9rem;
          color: var(--text-body);
          line-height: 1.7;
          margin: 0.3rem 0 0;
        }

        .btn-card {
          padding: 0.75rem 1.4rem;
          font-size: 0.9rem;
        }

        /* Footer */
        .footer {
          background-color: var(--bg-footer);
          color: rgba(255,255,255,0.7);
          padding: 3.5rem 0 2.5rem;
          margin-top: 2rem;
        }

        .footer-top {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.25rem;
        }

        @media (min-width: 768px) {
          .footer-top {
            grid-template-columns: 2fr 1.2fr 1.3fr 1.1fr;
          }
        }

        .footer-brand-title {
          font-family: 'DM Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          font-size: 1.25rem;
          font-weight: 700;
          color: #ffffff;
          margin: 0 0 0.2rem;
        }

        .footer-brand-sub {
          font-size: 0.8rem;
          color: rgba(255,255,255,0.4);
          margin-bottom: 0.7rem;
        }

        .footer-text {
          font-size: 0.8rem;
          color: rgba(255,255,255,0.55);
          max-width: 18rem;
        }

        .footer-heading {
          font-size: 0.9rem;
          font-weight: 600;
          color: rgba(255,255,255,0.9);
          margin: 0 0 0.7rem;
        }

        .footer-links {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          font-size: 0.85rem;
        }

        .footer-link {
          color: rgba(255,255,255,0.7);
           background: transparent;
           border: none;
           padding: 0;
           text-align: left;
           display: inline-flex;
           align-items: center;
          cursor: pointer;
          transition: color 0.2s ease;
        }

        .footer-link:hover {
          color: var(--accent);
        }

        .footer-contact-item {
          font-size: 0.85rem;
          margin-bottom: 0.25rem;
        }

        .footer-bottom {
          border-top: 1px solid rgba(55,65,81,0.9);
          margin-top: 2.5rem;
          padding-top: 1.75rem;
          font-size: 0.75rem;
          color: rgba(255,255,255,0.55);
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .footer-bottom-row {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
        }

        @media (min-width: 768px) {
          .footer-bottom-row {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
          }
        }

        .footer-credits {
          font-size: 0.7rem;
          color: rgba(255,255,255,0.3);
        }

        .footer-credits a {
          color: rgba(255,255,255,0.35);
        }

        .footer-credits a:hover {
          color: rgba(255,255,255,0.6);
        }

        /* Floating WhatsApp */
        .whatsapp-floating {
          position: fixed;
          bottom: 24px;
          right: 24px;
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background-color: #25D366;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 18px rgba(0,0,0,0.24);
          z-index: 1000;
          cursor: pointer;
          transition: transform 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
        }

        .whatsapp-floating:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 24px rgba(0,0,0,0.34);
          background-color: #1ebe5d;
        }

        .whatsapp-icon {
          width: 26px;
          height: 26px;
        }

        .whatsapp-icon svg {
          width: 100%;
          height: 100%;
          display: block;
        }

        @media (max-width: 480px) {
          .whatsapp-floating {
            bottom: 16px;
            right: 16px;
          }
        }
      `}</style>

      <div className="page-root">
        {/* Navbar */}
        <div className="navbar-wrapper">
          <div className="container">
            <nav className="navbar">
              <div className="navbar-left">
                <div className="navbar-brand">{BUSINESS_NAME}</div>
                <div className="navbar-sub">Stufe a Pellet</div>
              </div>

              <div className="navbar-center">
                <div className="navbar-link" onClick={() => handleScrollTo("prodotti")}>
                  Prodotti
                </div>
                <div className="navbar-link" onClick={() => handleScrollTo("vantaggi")}>
                  Vantaggi
                </div>
                <div className="navbar-link" onClick={() => handleScrollTo("come-funziona")}>
                  Come Funziona
                </div>
                <div className="navbar-link" onClick={() => handleScrollTo("contatti")}>
                  Contatti
                </div>
              </div>

              <div className="navbar-right">
                <a className="navbar-phone" href={`tel:${PHONE_NUMBER_TEL}`}>
                  {PHONE_NUMBER_DISPLAY}
                </a>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary navbar-cta"
                  onClick={() => handleScrollTo("cta")}
                >
                  Richiedi Preventivo
                </a>
                <button
                  type="button"
                  className={`hamburger ${mobileMenuOpen ? "open" : ""}`}
                  onClick={() => setMobileMenuOpen((open) => !open)}
                  aria-label="Apri menu"
                >
                  <div className="hamburger-lines">
                    <span className="hamburger-line" />
                    <span className="hamburger-line" />
                    <span className="hamburger-line" />
                  </div>
                  <span className="hamburger-label">Menu</span>
                </button>
              </div>
            </nav>

            <div className={`mobile-menu ${mobileMenuOpen ? "open" : ""}`}>
              <div className="mobile-menu-inner">
                <div className="mobile-menu-links">
                  <div
                    className="mobile-menu-link"
                    onClick={() => handleScrollTo("prodotti")}
                  >
                    Prodotti
                  </div>
                  <div
                    className="mobile-menu-link"
                    onClick={() => handleScrollTo("vantaggi")}
                  >
                    Vantaggi
                  </div>
                  <div
                    className="mobile-menu-link"
                    onClick={() => handleScrollTo("come-funziona")}
                  >
                    Come Funziona
                  </div>
                  <div
                    className="mobile-menu-link"
                    onClick={() => handleScrollTo("faq")}
                  >
                    FAQ
                  </div>
                  <div
                    className="mobile-menu-link"
                    onClick={() => handleScrollTo("contatti")}
                  >
                    Contatti
                  </div>
                </div>
                <div className="mobile-menu-cta">
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    Richiedi Preventivo
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Hero */}
        <section className="hero section" id="top">
          <div className="container hero-inner">
            <div>
              <div className="hero-badge">🔥 Vendita e Installazione</div>
              <h1 className="hero-heading">
                Il Calore del Pellet.
                <br />
                <span>A Casa Tua.</span>
              </h1>
              <p className="hero-sub">
                Vendiamo e installiamo stufe a pellet delle migliori marche.
                Risparmio in bolletta, calore uniforme, zero pensieri.
                Sopralluogo e preventivo gratuiti.
              </p>
              <div className="hero-actions">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-lg"
                >
                  Richiedi Preventivo Gratuito
                </a>
                <a
                  href={`tel:${PHONE_NUMBER_TEL}`}
                  className="btn btn-outline btn-lg"
                >
                  Chiama {PHONE_NUMBER_DISPLAY}
                </a>
              </div>
              <div className="hero-trust">
                <span>✅ Preventivo Gratuito</span>
                <span>✅ Installazione Certificata</span>
                <span>✅ Assistenza Post-Vendita</span>
              </div>
              <div className="hero-phone-inline">
                <span>📞</span>
                <a href={`tel:${PHONE_NUMBER_TEL}`}>
                  <span>{PHONE_NUMBER_DISPLAY}</span>
                </a>
              </div>
            </div>
            <div className="hero-media" aria-hidden="true">
              <img
                src={heroStufa}
                alt="Stufa a pellet accesa in un soggiorno moderno e luminoso"
              />
            </div>
          </div>
        </section>

        {/* Chi Siamo */}
        <section className="section" id="chi-siamo">
          <div className="container">
            <div className="section-label">Chi Siamo</div>
            <div className="about-inner">
              <div className="about-media" aria-hidden="true">
                <img
                  src={showroomImg}
                  alt="Showroom con diverse stufe a pellet esposte"
                />
              </div>
              <div>
                <h2 className="about-title">
                  Esperti in Stufe a Pellet.
                  <br />
                  Da Anni al Tuo Servizio.
                </h2>
                <p className="about-body">
                  {BUSINESS_NAME} è un&apos;azienda specializzata nella vendita e
                  installazione di stufe a pellet a Roma e provincia. Da anni
                  aiutiamo le famiglie a riscaldare casa in modo efficiente,
                  ecologico e conveniente.
                </p>
                <p className="about-body">
                  Lavoriamo solo con le migliori marche e offriamo un servizio
                  completo: dalla consulenza alla scelta del modello,
                  dall&apos;installazione certificata alla manutenzione nel
                  tempo. Il nostro obiettivo è portare{" "}
                  <strong>calore vero e risparmio reale</strong> in ogni casa.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Prodotti */}
        <section className="section section-alt" id="prodotti">
          <div className="container">
            <div className="section-title-wrap">
              <div className="section-label">I Nostri Prodotti</div>
              <h2 className="section-title">
                Stufe a Pellet per Ogni Esigenza.
              </h2>
              <p className="section-subtitle">
                Lavoriamo con le migliori marche italiane ed europee. Ogni
                stufa è selezionata per qualità, efficienza e design.
              </p>
            </div>
            <div className="products-grid">
              <article className="card">
                <div className="card-media-placeholder">
                  <img
                    src={stufaVentilata}
                    alt="Stufa a pellet ventilata accesa"
                  />
                </div>
                <div className="card-body">
                  <div className="card-tag">Più Venduta</div>
                  <h3 className="card-title">Stufe Ventilate</h3>
                  <p className="card-text">
                    Riscaldamento rapido e uniforme. Ideali per soggiorni e
                    open space. Disponibili in varie potenze da 6 a 14 kW.
                  </p>
                  <button
                    type="button"
                    className="btn btn-primary btn-card"
                    onClick={() => handleScrollTo("cta")}
                  >
                    Richiedi Info
                  </button>
                </div>
              </article>

              <article className="card">
                <div className="card-media-placeholder">
                  <img
                    src={stufaCanalizzata}
                    alt="Stufa a pellet canalizzata con scarico installato a parete"
                  />
                </div>
                <div className="card-body">
                  <div className="card-tag">Per Tutta la Casa</div>
                  <h3 className="card-title">Stufe Canalizzate</h3>
                  <p className="card-text">
                    Riscaldano più ambienti contemporaneamente tramite
                    canalizzazione dell&apos;aria. Comfort omogeneo in tutta la
                    casa, anche su più piani.
                  </p>
                  <button
                    type="button"
                    className="btn btn-primary btn-card"
                    onClick={() => handleScrollTo("cta")}
                  >
                    Richiedi Info
                  </button>
                </div>
              </article>

              <article className="card">
                <div className="card-media-placeholder">
                  <img
                    src={stufaTermostufa}
                    alt="Termostufa a pellet collegata all'impianto di riscaldamento"
                  />
                </div>
                <div className="card-body">
                  <div className="card-tag">Massima Efficienza</div>
                  <h3 className="card-title">Termostufe (Idro)</h3>
                  <p className="card-text">
                    Si collegano all&apos;impianto di riscaldamento esistente,
                    sostituendo o integrando la caldaia. La soluzione ideale per
                    il massimo risparmio energetico.
                  </p>
                  <button
                    type="button"
                    className="btn btn-primary btn-card"
                    onClick={() => handleScrollTo("cta")}
                  >
                    Richiedi Info
                  </button>
                </div>
              </article>
            </div>
            <p className="products-brands">
              Lavoriamo con marchi selezionati come Edilkamin, MCZ, Palazzetti,
              Piazzetta, La Nordica, Ravelli e altri brand di qualità.
            </p>
          </div>
        </section>

        {/* Perché Sceglierci */}
        <section className="section" id="vantaggi">
          <div className="container">
            <div className="section-title-wrap">
              <div className="section-label">I Nostri Vantaggi</div>
              <h2 className="section-title">Perché Scegliere Noi.</h2>
            </div>
            <div className="benefits-grid">
              <div className="benefit-card">
                <div className="benefit-icon">🔥</div>
                <h3 className="benefit-title">Solo Marche Top</h3>
                <p className="benefit-text">
                  Lavoriamo esclusivamente con i migliori produttori italiani ed
                  europei. Qualità e affidabilità garantite nel tempo.
                </p>
              </div>
              <div className="benefit-card">
                <div className="benefit-icon">📋</div>
                <h3 className="benefit-title">Preventivo Gratuito</h3>
                <p className="benefit-text">
                  Sopralluogo a domicilio senza impegno. Valutiamo lo spazio e
                  ti consigliamo il modello più adatto alle tue esigenze.
                </p>
              </div>
              <div className="benefit-card">
                <div className="benefit-icon">🔧</div>
                <h3 className="benefit-title">Installazione Certificata</h3>
                <p className="benefit-text">
                  I nostri tecnici sono abilitati e certificati. Installazioni a
                  norma con rilascio di tutta la documentazione necessaria.
                </p>
              </div>
              <div className="benefit-card">
                <div className="benefit-icon">💰</div>
                <h3 className="benefit-title">Risparmio in Bolletta</h3>
                <p className="benefit-text">
                  Il pellet costa meno del gas: una stufa a pellet può farti
                  risparmiare fino al 40% sulla bolletta del riscaldamento.
                </p>
              </div>
              <div className="benefit-card">
                <div className="benefit-icon">🌿</div>
                <h3 className="benefit-title">Eco-Friendly</h3>
                <p className="benefit-text">
                  Il pellet è una fonte di energia rinnovabile. Riduci le
                  emissioni e riscaldi casa in modo più sostenibile.
                </p>
              </div>
              <div className="benefit-card">
                <div className="benefit-icon">🛠️</div>
                <h3 className="benefit-title">Assistenza Post-Vendita</h3>
                <p className="benefit-text">
                  Manutenzione, pulizia, ricambi originali. Siamo al tuo fianco
                  anche dopo l&apos;acquisto per ogni necessità.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Come Funziona */}
        <section className="section section-alt" id="come-funziona">
          <div className="container">
            <div className="section-title-wrap">
              <div className="section-label">Come Funziona</div>
              <h2 className="section-title">
                Dal Preventivo all&apos;Installazione. In 4 Step.
              </h2>
            </div>
            <div className="steps-wrapper">
              <div className="steps-connector" aria-hidden="true" />
              <div className="steps-grid">
                {steps.map((step) => (
                  <div key={step.number} className="step-card">
                    <div className="step-number">{step.number}</div>
                    <h3 className="step-title">{step.title}</h3>
                    <p className="step-text">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Recensioni */}
        <section className="section" id="recensioni">
          <div className="container">
            <div className="section-title-wrap">
              <div className="section-label">Recensioni</div>
              <h2 className="section-title">
                Cosa Dicono i Nostri Clienti.
              </h2>
            </div>
            <div className="reviews-grid">
              <article className="review-card">
                <div className="review-stars">⭐⭐⭐⭐⭐</div>
                <p className="review-text">
                  Cercavamo una stufa a pellet per il soggiorno. Ci hanno
                  consigliato il modello perfetto, installato in mezza giornata.
                  Ora la casa è calda e la bolletta è scesa. Consigliatissimi.
                </p>
                <div className="review-meta">Roberto e Maria C. · Google</div>
              </article>
              <article className="review-card">
                <div className="review-stars">⭐⭐⭐⭐⭐</div>
                <p className="review-text">
                  Professionali dalla prima telefonata all&apos;installazione.
                  Il sopralluogo è stato fondamentale per capire il modello
                  giusto. Prezzo onesto e lavoro pulito. Bravi.
                </p>
                <div className="review-meta">Lucia F. · Google</div>
              </article>
              <article className="review-card">
                <div className="review-stars">⭐⭐⭐⭐⭐</div>
                <p className="review-text">
                  Ho installato una termostufa collegata ai termosifoni. La casa
                  si scalda in pochissimo tempo e ho dimezzato la bolletta del
                  gas. Il futuro è il pellet.
                </p>
                <div className="review-meta">Andrea M. · Google</div>
              </article>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section section-soft" id="cta">
          <div className="container">
            <div className="cta-block">
              <h2 className="cta-title">
                Vuoi Riscaldare Casa Spendendo Meno?
              </h2>
              <p className="cta-sub">
                Sopralluogo gratuito, preventivo su misura e installazione
                certificata. Contattaci oggi e scopri quanto puoi risparmiare
                con una stufa a pellet.
              </p>
              <div className="cta-actions">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-lg"
                >
                  Richiedi Preventivo Gratuito
                </a>
                <a
                  href={`tel:${PHONE_NUMBER_TEL}`}
                  className="btn btn-light btn-lg"
                >
                  Chiama {PHONE_NUMBER_DISPLAY}
                </a>
              </div>
              <a
                href={`tel:${PHONE_NUMBER_TEL}`}
                className="cta-phone"
              >
                <span>📞</span>
                <span>{PHONE_NUMBER_DISPLAY}</span>
              </a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section section-alt" id="faq">
          <div className="container">
            <div className="section-title-wrap">
              <div className="section-label">FAQ</div>
              <h2 className="section-title">Domande Frequenti</h2>
            </div>
            <div className="faq-list">
              {faqData.map((item, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div key={item.q} className="faq-item">
                    <button
                      type="button"
                      className="faq-header"
                      onClick={() =>
                        setOpenFaqIndex(isOpen ? null : index)
                      }
                    >
                      <div className="faq-question">{item.q}</div>
                      <div className="faq-icon">
                        {isOpen ? "−" : "+"}
                      </div>
                    </button>
                    <div className={`faq-body ${isOpen ? "open" : ""}`}>
                      <p className="faq-answer">{item.a}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="footer" id="contatti">
          <div className="container">
            <div className="footer-top">
              <div>
                <div className="footer-brand-title">{BUSINESS_NAME}</div>
                <div className="footer-brand-sub">Stufe a Pellet</div>
                <p className="footer-text">
                  Vendita, installazione e assistenza stufe a pellet a Roma e
                  provincia. Soluzioni su misura per appartamenti, villette e
                  attività commerciali.
                </p>
              </div>

              <div>
                <div className="footer-heading">Link Rapidi</div>
                <div className="footer-links">
                  <button
                    type="button"
                    className="footer-link"
                    onClick={() => handleScrollTo("prodotti")}
                  >
                    Prodotti
                  </button>
                  <button
                    type="button"
                    className="footer-link"
                    onClick={() => handleScrollTo("vantaggi")}
                  >
                    Vantaggi
                  </button>
                  <button
                    type="button"
                    className="footer-link"
                    onClick={() => handleScrollTo("come-funziona")}
                  >
                    Come Funziona
                  </button>
                  <button
                    type="button"
                    className="footer-link"
                    onClick={() => handleScrollTo("faq")}
                  >
                    FAQ
                  </button>
                  <button
                    type="button"
                    className="footer-link"
                    onClick={() => handleScrollTo("contatti")}
                  >
                    Contatti
                  </button>
                </div>
              </div>

              <div>
                <div className="footer-heading">Contatti</div>
                <div className="footer-contact-item">
                  📍 {ADDRESS}
                </div>
                <div className="footer-contact-item">
                  📞{" "}
                  <a href={`tel:${PHONE_NUMBER_TEL}`}>
                    {PHONE_NUMBER_DISPLAY}
                  </a>
                </div>
                <div className="footer-contact-item">
                  ✉️{" "}
                  <a href={`mailto:${EMAIL_ADDRESS}`}>{EMAIL_ADDRESS}</a>
                </div>
                <div className="footer-contact-item">
                  📱{" "}
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>

              <div>
                <div className="footer-heading">Orari</div>
                <div className="footer-contact-item">
                  Lun-Ven: 8:30-12:30, 14:30-18:30
                </div>
                <div className="footer-contact-item">
                  Sabato: 9:00-12:30
                </div>
                <div className="footer-contact-item">Domenica: Chiuso</div>
              </div>
            </div>

            <div className="footer-bottom">
              <div className="footer-bottom-row">
                <div>
                  © 2026 {BUSINESS_NAME} — {ADDRESS} — P.IVA 00000000000
                </div>
                <div>
                  Questo sito non utilizza cookie di profilazione. Vengono
                  utilizzati esclusivamente cookie tecnici necessari al
                  funzionamento del sito.
                </div>
              </div>
              <div className="footer-credits">
                Sito realizzato da{" "}
                <a
                  href="https://ecfmedia.example.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ECF Media
                </a>
              </div>
            </div>
          </div>
        </footer>

        {/* Bottone WhatsApp fisso */}
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-floating"
          aria-label="Chatta su WhatsApp"
        >
          <span className="whatsapp-icon" aria-hidden="true">
            <svg viewBox="0 0 32 32">
              <circle cx="16" cy="16" r="16" fill="#25D366" />
              <path
                d="M16 7.2c-4.75 0-8.6 3.78-8.6 8.44 0 1.49.41 2.93 1.18 4.2L8 25l5.36-1.73c1.2.66 2.55 1 3.94 1 4.75 0 8.6-3.78 8.6-8.44C25.9 10.98 20.75 7.2 16 7.2zm0 1.87c3.67 0 6.65 2.9 6.65 6.48 0 3.57-2.98 6.48-6.65 6.48-1.22 0-2.42-.34-3.46-.98l-.25-.15-3.17 1.02 1.03-3.02-.17-.28a5.6 5.6 0 0 1-.9-3.07c0-3.57 2.98-6.48 6.65-6.48zm-3.1 2.84c-.16-.37-.33-.38-.49-.39l-.42-.01c-.15 0-.4.06-.61.29-.21.23-.8.78-.8 1.9 0 1.12.82 2.2.93 2.35.11.15 1.57 2.49 3.88 3.39 1.92.76 2.3.61 2.71.57.41-.04 1.34-.55 1.53-1.08.19-.53.19-.99.13-1.08-.06-.09-.21-.15-.43-.26-.22-.11-1.34-.66-1.55-.74-.21-.08-.36-.11-.52.11-.16.23-.6.74-.74.89-.13.15-.27.17-.49.06-.22-.11-.94-.36-1.79-1.12-.66-.59-1.11-1.33-1.24-1.55-.13-.23-.01-.35.1-.46.11-.11.22-.25.33-.38.11-.13.15-.23.22-.38.07-.15.03-.29-.02-.4-.05-.11-.48-1.17-.67-1.6z"
                fill="#ffffff"
              />
            </svg>
          </span>
        </a>
      </div>
    </>
  );
}

export default App;
