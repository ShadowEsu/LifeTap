"use client";

import { useState, useCallback } from "react";
import Loader from "@/components/ui/Loader";
import SmoothScrollProvider from "@/components/layout/SmoothScrollProvider";
import TopBanner from "@/components/layout/TopBanner";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import TickerMarquee from "@/components/ui/TickerMarquee";
import ProblemSection from "@/components/sections/ProblemSection";
import TwoFutures from "@/components/sections/TwoFutures";
import TwoFuturesMobile from "@/components/sections/TwoFuturesMobile";
import MobileBottomBar from "@/components/layout/MobileBottomBar";
import AlertBeacon from "@/components/ui/AlertBeacon";
import HowItWorks from "@/components/sections/HowItWorks";
import PrototypeSection from "@/components/sections/PrototypeSection";
import SMSMockup from "@/components/sections/SMSMockup";
import ComparisonTable from "@/components/sections/ComparisonTable";
import WaitlistCTA from "@/components/sections/WaitlistCTA";

export default function HomePage() {
  const [loading, setLoading] = useState(true);
  const [visible, setVisible] = useState(false);

  const onLoaderDone = useCallback(() => {
    setLoading(false);
    setTimeout(() => setVisible(true), 40);
  }, []);

  return (
    <SmoothScrollProvider enabled={!loading}>
      {loading && <Loader onComplete={onLoaderDone} />}
      <div className="mobile-page pb-safe transition-opacity duration-500" style={{ opacity: visible ? 1 : 0 }}>
        <TopBanner visible={visible} />
        <Navigation visible={visible} />
        <AlertBeacon visible={visible} />
        <main>
          <Hero animate={visible} />
          <TickerMarquee />
          <ProblemSection />
          <div id="two-futures" className="scroll-anchor" aria-hidden />
          <TwoFuturesMobile />
          <TwoFutures />
          <HowItWorks />
          <PrototypeSection />
          <SMSMockup />
          <ComparisonTable />
          <WaitlistCTA />
        </main>
        <Footer />
        <MobileBottomBar />
      </div>
    </SmoothScrollProvider>
  );
}
