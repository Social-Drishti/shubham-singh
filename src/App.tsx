import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Shield } from "lucide-react";

import Background from "./components/Background";
import Header from "./components/Header";
import ScrollToTop from "./components/ScrollToTop";
import HomePage from "./components/HomePage";
import AboutView from "./components/AboutView";
import ServicesView from "./components/ServicesView";
import PoliceLanding from "./components/PoliceLanding";
import LegalLanding from "./components/LegalLanding";
import CorporateLanding from "./components/CorporateLanding";
import MediaLanding from "./components/MediaLanding";
import HelplinePage from "./components/HelplinePage";
import WorkshopsPage from "./components/WorkshopsPage";
import WorkshopDetail from "./components/WorkshopDetail";
import RecognitionsView from "./components/RecognitionsView";
import ArticlesView from "./components/ArticlesView";
import ArticleView from "./components/ArticleView";
import ContactPage from "./components/ContactPage";
import NewsletterSignup from "./components/NewsletterSignup";
import ConsultationCTA from "./components/ConsultationCTA";

export default function App() {
  const location = useLocation();

  return (
    <>
      <ScrollToTop />
    <div className="min-h-screen bg-[#0D0D0D] text-[#E0E0E0] selection:bg-accent/30 selection:text-white flex flex-col font-sans relative">
      <Background />
      <Header />
      <main className="flex-grow relative z-10">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={
              <motion.div initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.98 }} transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}>
                <HomePage />
              </motion.div>
            } />
            <Route path="/about" element={
              <motion.div initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.98 }} transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}>
                <AboutView />
              </motion.div>
            } />
            <Route path="/services" element={
              <motion.div initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.98 }} transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}>
                <ServicesView />
              </motion.div>
            } />
            <Route path="/police" element={
              <motion.div initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.98 }} transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}>
                <PoliceLanding />
              </motion.div>
            } />
            <Route path="/legal" element={
              <motion.div initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.98 }} transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}>
                <LegalLanding />
              </motion.div>
            } />
            <Route path="/corporate" element={
              <motion.div initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.98 }} transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}>
                <CorporateLanding />
              </motion.div>
            } />
            <Route path="/media" element={
              <motion.div initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.98 }} transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}>
                <MediaLanding />
              </motion.div>
            } />
            <Route path="/helpline" element={
              <motion.div initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.98 }} transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}>
                <HelplinePage />
              </motion.div>
            } />
            <Route path="/workshops" element={
              <motion.div initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.98 }} transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}>
                <WorkshopsPage />
              </motion.div>
            } />
            <Route path="/workshops/:id" element={
              <motion.div initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.98 }} transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}>
                <WorkshopDetail />
              </motion.div>
            } />
            <Route path="/recognitions" element={
              <motion.div initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.98 }} transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}>
                <RecognitionsView />
              </motion.div>
            } />
            <Route path="/articles" element={
              <motion.div initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.98 }} transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}>
                <ArticlesView />
              </motion.div>
            } />
            <Route path="/articles/:id" element={
              <motion.div initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.98 }} transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}>
                <ArticleView />
              </motion.div>
            } />
            <Route path="/contact" element={
              <motion.div initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.98 }} transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}>
                <ContactPage />
              </motion.div>
            } />
            <Route path="*" element={
              <motion.div initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.98 }} transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}>
                <NotFoundPage />
              </motion.div>
            } />
          </Routes>
        </AnimatePresence>
      </main>
      <footer className="relative z-10 border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/5">
            <div className="md:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-9 h-9 bg-accent/10 border border-accent/20 text-accent rounded-md">
                  <Shield className="w-4 h-4" />
                </div>
                <span className="font-sans font-black tracking-tight text-white text-lg block">Shubham Ajit Singh</span>
              </div>
              <p className="text-sm text-[#999] leading-relaxed font-sans max-w-sm">Certified trainer, legal evidence advisor, and forensic investigator. Specializing in legal-technical admissibility under IT Act and BNS.</p>
            </div>
            <FooterNav />
            <div className="md:col-span-5 space-y-6">
              <div>
                <h4 className="text-xs text-[#666] font-semibold uppercase tracking-wider mb-2">Office</h4>
                <p className="text-sm text-gray-400 leading-normal font-sans">BEC, Bandra East, Mumbai Corporate Zone, MH 400051<br />office@shubhamcyberexpert.com</p>
              </div>
              <NewsletterSignup />
            </div>
          </div>
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-[#666]">&copy; {new Date().getFullYear()} Shubham Ajit Singh. All rights reserved.</p>
            <p className="text-xs text-[#555] font-sans">If you're in immediate danger, call <strong className="text-white">1930</strong> (National Cyber Crime Helpline)</p>
          </div>
        </div>
      </footer>
      <ConsultationCTA />
    </div>
    </>
  );
}

function FooterNav() {
  return (
    <div className="md:col-span-3 space-y-3">
      <h4 className="text-xs text-[#666] font-semibold uppercase tracking-wider">Sections</h4>
      <div className="grid grid-cols-2 gap-1.5">
        <FooterLink to="/" label="Home" />
        <FooterLink to="/about" label="About" />
        <FooterLink to="/services" label="Services" />
        <FooterLink to="/workshops" label="Workshops" />
        <FooterLink to="/recognitions" label="Recognitions" />
        <FooterLink to="/media" label="Media" />
        <FooterLink to="/articles" label="Articles" />
        <FooterLink to="/helpline" label="Helpline" />
        <FooterLink to="/contact" label="Contact" />
      </div>
    </div>
  );
}

function FooterLink({ to, label }: { to: string; label: string }) {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate(to)}
      className="text-xs text-gray-400 hover:text-white text-left transition-colors cursor-pointer py-0.5"
    >
      {label}
    </button>
  );
}

function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-black text-white">404</h1>
        <p className="text-sm text-[#999]">Page not found</p>
        <button onClick={() => navigate("/")} className="text-accent hover:underline text-sm cursor-pointer">Go home</button>
      </div>
    </div>
  );
}
