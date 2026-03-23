import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";

const OFFER_BASE = "https://www.e7klgi9y.com/4DBH1D/91Z47C/?sub1=";

const Index = () => {
  const [searchParams] = useSearchParams();
  const sub1 = searchParams.get("sub1") || "";
  const offerLink = useMemo(() => OFFER_BASE + encodeURIComponent(sub1), [sub1]);

  const [step, setStep] = useState<1 | 2>(1);

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ background: "linear-gradient(145deg, #0a1a14 0%, #0d1f18 30%, #0a1510 60%, #101820 100%)" }}>
      {/* Orbs */}
      <div className="fixed top-[-100px] left-[-100px] w-[400px] h-[400px] rounded-full opacity-20 pointer-events-none" style={{ background: "hsl(160, 100%, 50%)", filter: "blur(120px)" }} />
      <div className="fixed bottom-[-80px] right-[-80px] w-[350px] h-[350px] rounded-full opacity-15 pointer-events-none" style={{ background: "hsl(280, 80%, 50%)", filter: "blur(120px)" }} />

      <div className="relative z-10 max-w-md mx-auto px-5 py-10">
        {step === 1 && <StepOne onSelect={() => setStep(2)} />}
        {step === 2 && <StepTwo offerLink={offerLink} />}
      </div>
    </div>
  );
};

const StepOne = ({ onSelect }: { onSelect: () => void }) => (
  <div className="text-center flex flex-col items-center gap-6 animate-fadeIn">
    {/* Logos */}
    <div className="flex items-center gap-3 justify-center">
      <div className="w-16 h-16 rounded-2xl overflow-hidden bg-black/40 border border-foreground/10 flex items-center justify-center">
        <img src="https://sf-tb-sg.ibytedtos.com/obj/eden-sg/uhtyvueh7nulogpoguhm/tiktok-icon2.png" alt="TikTok" className="w-14 h-14 object-contain" />
      </div>
      <span className="text-muted-foreground text-lg">×</span>
      <div className="w-16 h-16 rounded-2xl overflow-hidden bg-black/40 border border-foreground/10 flex items-center justify-center">
        <img src="https://i.ibb.co/mrR2p58B/Imgur-Image.png" alt="Freecash Logo" className="w-16 h-16 object-contain" />
      </div>
    </div>

    <h1 className="text-4xl font-extrabold tracking-tight">Get Paid While Scrolling</h1>
    <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
      Join thousands earning daily by playing games, doing tasks<br />and cashing out instantly.
    </p>

    {/* Bonus badge */}
    <div className="flex items-center gap-3 rounded-xl border border-primary/30 bg-primary/5 px-5 py-3">
      <span className="text-2xl">🎁</span>
      <div className="text-left">
        <div className="text-primary font-bold text-sm">$10 Sign-Up Bonus</div>
        <div className="text-muted-foreground text-xs uppercase tracking-wider">Free when you download today</div>
      </div>
    </div>

    {/* Age buttons */}
    <div className="w-full flex flex-col gap-3 mt-2">
      <button
        onClick={onSelect}
        className="w-full rounded-xl py-4 px-5 font-semibold text-primary-foreground transition-all hover:brightness-110 active:scale-[0.98]"
        style={{ background: "linear-gradient(135deg, hsl(160,100%,45%), hsl(160,100%,55%))" }}
      >
        <div className="text-base font-bold">I'm over 21</div>
        <div className="text-xs opacity-80 mt-0.5">Instant Payouts: PayPal, CashApp, Venmo, Crypto & Wire</div>
      </button>
      <button
        onClick={onSelect}
        className="w-full rounded-xl py-4 px-5 border border-foreground/10 bg-secondary/50 hover:bg-secondary/80 transition-all active:scale-[0.98]"
      >
        <div className="text-base font-semibold text-foreground">I'm under 21</div>
        <div className="text-xs text-muted-foreground mt-0.5">Limited Payouts: Wire Transfer Only</div>
      </button>
    </div>
  </div>
);

const StepTwo = ({ offerLink }: { offerLink: string }) => (
  <div className="text-center flex flex-col items-center gap-5 animate-fadeIn">
    {/* Logos small */}
    <div className="flex items-center gap-2 justify-center">
      <div className="w-10 h-10 rounded-xl overflow-hidden bg-black/40 border border-foreground/10 flex items-center justify-center">
        <img src="https://sf-tb-sg.ibytedtos.com/obj/eden-sg/uhtyvueh7nulogpoguhm/tiktok-icon2.png" alt="TikTok" className="w-8 h-8 object-contain" />
      </div>
      <span className="text-muted-foreground text-sm">×</span>
      <div className="w-10 h-10 rounded-xl overflow-hidden bg-black/40 border border-foreground/10 flex items-center justify-center">
        <img src="https://i.ibb.co/mrR2p58B/Imgur-Image.png" alt="Freecash Logo" className="w-10 h-10 object-contain" />
      </div>
    </div>

    {/* Checkmark */}
    <div className="w-14 h-14 rounded-full border-2 border-primary flex items-center justify-center">
      <svg viewBox="0 0 24 24" fill="none" stroke="hsl(160,100%,50%)" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    </div>

    <h2 className="text-3xl font-extrabold">
      You're <span className="text-primary">In!</span>
    </h2>

    <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
      Your account is pre-qualified for higher payouts. Download the app to activate your{" "}
      <strong className="text-primary">$10 bonus</strong> and full access.
    </p>

    {/* CTA Button */}
    <a
      href={offerLink}
      className="w-full flex items-center justify-center gap-2 rounded-xl py-4 px-6 font-bold text-primary-foreground text-lg transition-all hover:brightness-110 active:scale-[0.98] shadow-lg"
      style={{ background: "linear-gradient(135deg, hsl(160,100%,45%), hsl(160,100%,55%))", boxShadow: "0 0 30px hsla(160,100%,50%,0.3)" }}
    >
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
      </svg>
      Download Now — Claim $10 Bonus
    </a>

    <p className="text-muted-foreground text-xs">Typical users make $50 after completing a few deals</p>

    {/* Earning Journey Card */}
    <div className="w-full rounded-xl border border-foreground/10 bg-card/50 p-5 text-left">
      <div className="text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-4">YOUR EARNING JOURNEY</div>
      
      <div className="flex gap-3 pb-4 border-b border-foreground/5">
        <span className="w-7 h-7 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-bold shrink-0">1</span>
        <div>
          <div className="font-bold text-sm">Download & Get Your $10 Bonus</div>
          <div className="text-muted-foreground text-xs mt-0.5">Available on iOS & Android - Takes less than 60 seconds</div>
        </div>
      </div>

      <div className="flex gap-3 py-4 border-b border-foreground/5">
        <span className="w-7 h-7 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-bold shrink-0">2</span>
        <div>
          <div className="font-bold text-sm">Complete Daily Offers</div>
          <div className="text-muted-foreground text-xs mt-0.5">Watch Netflix, scroll TikTok, while testing apps & games, or taking surveys!</div>
        </div>
      </div>

      <div className="flex gap-3 pt-4">
        <span className="w-7 h-7 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-bold shrink-0">3</span>
        <div>
          <div className="font-bold text-sm">Cash Out Your Earnings</div>
          <div className="text-muted-foreground text-xs mt-0.5">Instant Payouts: PayPal, CashApp, Venmo, Crypto & Wire</div>
        </div>
      </div>
    </div>

    {/* Activation notice */}
    <div className="w-full rounded-xl border border-primary/20 bg-primary/5 p-4 text-left">
      <div className="flex items-center gap-2 mb-2">
        <span>🔓</span>
        <span className="font-bold text-sm">Activation Required</span>
      </div>
      <p className="text-muted-foreground text-xs">
        New users: Complete <span className="text-primary font-semibold">2 quick offers</span> to unlock full access and start earning.
      </p>
    </div>

    <p className="text-muted-foreground text-xs mt-2">Trusted by over 500,000 users earning money daily</p>
  </div>
);

export default Index;
