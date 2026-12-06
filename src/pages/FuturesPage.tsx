import { useCallback, useEffect } from 'react';
import { FuturesBenefitsSection } from '../components/futures/FuturesBenefitsSection';
import { FuturesCommunityFooter } from '../components/futures/FuturesCommunityFooter';
import { FuturesHeroSection } from '../components/futures/FuturesHeroSection';
import { FuturesNavbar } from '../components/futures/FuturesNavbar';
import { FuturesPricingSection } from '../components/futures/FuturesPricingSection';
import { FuturesProcessSection } from '../components/futures/FuturesProcessSection';
import { useRouter } from '../context/RouterContext';

export function FuturesPage() {
  const { pendingHash, clearPendingHash } = useRouter();

  const scrollToPlan = useCallback(() => {
    const planEl = document.getElementById('plan');
    if (planEl) {
      planEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    document.title = 'Apexbridge Futures – Broker backed, industry leading';
    document.body.className = '';
    window.__APEX_CLEANUP_PAGE__?.();
  }, []);

  useEffect(() => {
    if (!pendingHash) return;
    const cleanId = pendingHash.replace(/^#/, '');
    if (/^[A-Za-z0-9_-]+$/.test(cleanId)) {
      const target = document.getElementById(cleanId);
      if (target) {
        window.setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      }
    }
    clearPendingHash();
  }, [pendingHash, clearPendingHash]);

  return (
    <div className="page-wrapper">
      <FuturesNavbar onScrollToPlan={scrollToPlan} />
      <FuturesHeroSection />
      <FuturesPricingSection />
      <FuturesProcessSection />
      <FuturesBenefitsSection />
      <FuturesCommunityFooter onScrollToPlan={scrollToPlan} />
    </div>
  );
}
