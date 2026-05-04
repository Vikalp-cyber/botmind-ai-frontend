import { useEffect, useMemo, useRef, useState, type ComponentType } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Bot,
  Building2,
  CalendarCheck2,
  CheckCircle2,
  Clock3,
  Database,
  Handshake,
  LayoutDashboard,
  MessageSquareText,
  PhoneCall,
  Rocket,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  Store,
  TrendingUp,
  UserRoundPlus,
} from 'lucide-react';
import { MotionButton } from '../components/animations/MotionButton';
import { MotionCard } from '../components/animations/MotionCard';

gsap.registerPlugin(ScrollTrigger);

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

type IconType = ComponentType<{ className?: string }>;

export default function Landing() {
  const [visitorName, setVisitorName] = useState('');
  const [visitorEmail, setVisitorEmail] = useState('');
  const [visitorNeed, setVisitorNeed] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isNavbarSolid, setIsNavbarSolid] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const [demoStep, setDemoStep] = useState(0);
  const [chatMessages, setChatMessages] = useState([
    { role: 'user', text: 'Do you have evening appointments?' },
    { role: 'bot', text: 'Yes. I can help you pick a time and book it right now.' },
  ]);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const currentHour = useMemo(() => new Date().getHours(), []);
  const greeting = currentHour < 12 ? 'Good morning' : currentHour < 18 ? 'Good afternoon' : 'Good evening';

  const handleChatSend = () => {
    if (!visitorNeed.trim()) return;
    setChatMessages((prev) => [
      ...prev,
      { role: 'user', text: visitorNeed },
      {
        role: 'bot',
        text: 'Thanks. I can capture this lead and send an automatic follow-up in under a minute.',
      },
    ]);
    setVisitorNeed('');
  };

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 900);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    let lastY = window.scrollY;
    const handleScroll = () => {
      const y = window.scrollY;
      setIsNavbarSolid(y > 16);
      setShowNavbar(y < lastY || y < 80);
      lastY = y;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!rootRef.current) return;
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-reveal]',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '[data-reveal-group]',
            start: 'top 75%',
          },
        }
      );

      gsap.to('[data-how-progress]', {
        scaleX: 1,
        ease: 'none',
        transformOrigin: 'left center',
        scrollTrigger: {
          trigger: '[data-how-section]',
          start: 'top 65%',
          end: 'bottom 30%',
          scrub: true,
        },
      });

      mm.add('(min-width: 1024px)', () => {
        const cards = gsap.utils.toArray<HTMLElement>('[data-use-case-card]');
        gsap.to(cards, {
          xPercent: -55,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-use-cases-row]',
            start: 'top 75%',
            end: '+=700',
            scrub: true,
          },
        });

        const demoStates = gsap.utils.toArray<HTMLElement>('[data-demo-state]');
        demoStates.forEach((state, index) => {
          ScrollTrigger.create({
            trigger: state,
            start: 'top center',
            end: 'bottom center',
            onEnter: () => setDemoStep(index),
            onEnterBack: () => setDemoStep(index),
          });
        });
      });
    }, rootRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  const demoContent = [
    { title: 'Auto-reply in seconds', subtitle: 'Answer visitors instantly with business-specific replies.' },
    { title: 'Lead captured automatically', subtitle: 'Collect contact details and intent while they are still active.' },
    { title: 'Follow-up sent', subtitle: 'Trigger smart follow-ups and route hot leads to your team.' },
  ];

  return (
    <div ref={rootRef} className="min-h-screen bg-white text-zinc-900">
      {isLoading ? (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-white">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center gap-3"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1.3, repeat: Number.POSITIVE_INFINITY, ease: 'linear' }}
              className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-violet-600 text-white"
            >
              <Bot className="h-7 w-7" />
            </motion.div>
            <p className="text-sm font-semibold text-zinc-500">Loading experience</p>
          </motion.div>
        </div>
      ) : null}

      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
          isNavbarSolid ? 'border-zinc-200/80 bg-white/85 backdrop-blur' : 'border-transparent bg-transparent'
        } ${showNavbar ? 'translate-y-0' : '-translate-y-full'}`}
      >
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-violet-600 text-white">
              <Bot className="h-5 w-5" />
            </div>
            <span className="text-base font-bold tracking-tight">Botmind AI</span>
          </Link>
          <div className="flex items-center gap-2">
            <Link to="/login" className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100">
              Login
            </Link>
            <Link
              to="/signup"
              className="inline-flex items-center gap-1 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-zinc-800"
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      <main className="pt-16">
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 animate-gradient bg-[radial-gradient(circle_at_top_left,rgba(170,59,255,0.12),transparent_45%),radial-gradient(circle_at_top_right,rgba(99,102,241,0.12),transparent_35%)]" />
          <div data-reveal-group className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-24">
            <motion.div variants={fadeUp} initial="hidden" animate="show" className="space-y-6">
              <div data-reveal className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-semibold text-zinc-600 shadow-sm">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                {greeting}, grow your business around the clock
              </div>
              <h1 data-reveal className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                Turn Your Website Into a 24/7 AI Sales Agent
              </h1>
              <p data-reveal className="max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg">
                Automatically answer customer questions, capture leads, and manage follow-ups - without hiring extra staff.
              </p>
              <div data-reveal className="flex flex-wrap items-center gap-3">
                <Link
                  to="/signup"
                  className="group relative inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:brightness-95"
                >
                  <span className="absolute inset-0 -z-10 animate-pulse rounded-xl bg-primary/35 blur-md" />
                  Get Started
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <a
                  href="#lead-capture"
                  className="rounded-xl border border-zinc-300 px-5 py-3 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-50"
                >
                  Book Free Demo
                </a>
              </div>
              <div data-reveal className="flex flex-wrap items-center gap-4 pt-2 text-sm text-zinc-500">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  Trusted by 1,200+ businesses
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock3 className="h-4 w-4 text-sky-600" />
                  Replies in under 5 seconds
                </span>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} initial="hidden" animate="show" transition={{ delay: 0.15 }} className="space-y-4">
              <div data-reveal className="soft-ring animate-float rounded-2xl border border-zinc-200 bg-white p-4 shadow-xl shadow-zinc-200/40">
                <div className="mb-3 flex items-center justify-between border-b border-zinc-100 pb-3">
                  <p className="text-sm font-semibold text-zinc-700">Live chatbot preview</p>
                  <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700">Online</span>
                </div>
                <div className="space-y-2">
                  {chatMessages.slice(-4).map((msg, idx) => (
                    <div
                      key={`${msg.role}-${idx}`}
                      className={`max-w-[85%] rounded-xl px-3 py-2 text-sm ${
                        msg.role === 'bot' ? 'bg-zinc-100 text-zinc-700' : 'ml-auto bg-primary text-white'
                      }`}
                    >
                      {msg.text}
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex gap-2">
                  <input
                    value={visitorNeed}
                    onChange={(e) => setVisitorNeed(e.target.value)}
                    placeholder="Ask a customer question..."
                    className="w-full rounded-xl border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-primary"
                  />
                  <MotionButton onClick={handleChatSend} className="rounded-xl bg-zinc-900 px-3 py-2 text-sm font-semibold text-white">
                    Send
                  </MotionButton>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Leads captured', value: '+38%' },
                  { label: 'Response speed', value: '5 sec' },
                  { label: 'Manual tasks saved', value: '18 hrs/wk' },
                  { label: 'Follow-ups automated', value: '92%' },
                ].map((item) => (
                  <div key={item.label} data-reveal className="hover-lift rounded-xl border border-zinc-200 bg-white p-3 will-change-transform">
                    <p className="text-lg font-bold">{item.value}</p>
                    <p className="text-xs text-zinc-500">{item.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <section className="border-y border-zinc-200 bg-zinc-50/60">
          <div data-reveal-group className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
            {[
              {
                icon: PhoneCall,
                title: 'Missing leads after business hours',
                body: 'Customers ask questions at night and never hear back.',
              },
              {
                icon: MessageSquareText,
                title: 'Slow responses',
                body: 'Slow replies reduce trust and lower conversion.',
              },
              {
                icon: Clock3,
                title: 'Repetitive manual work',
                body: 'Teams spend hours on the same follow-up tasks every day.',
              },
            ].map((item) => (
              <motion.article
                data-reveal
                key={item.title}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm"
              >
                <item.icon className="h-6 w-6 text-primary" />
                <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-zinc-600">{item.body}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section data-reveal-group className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-zinc-200 bg-gradient-to-br from-violet-50 to-white p-8">
            <h2 data-reveal className="text-3xl font-bold tracking-tight">Our AI system works like a full-time employee for your business</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: 'Instant replies', icon: Rocket },
                { label: 'Lead capture', icon: UserRoundPlus },
                { label: 'Smart follow-ups', icon: Handshake },
                { label: 'CRM integration', icon: Database },
              ].map((item) => {
                const Icon = item.icon as IconType;
                return (
                  <div key={item.label} data-reveal className="hover-lift rounded-xl border border-zinc-200 bg-white p-4">
                    <Icon className="h-5 w-5 text-primary" />
                    <p className="mt-3 text-sm font-semibold">{item.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section data-how-section className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight">How it works</h2>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200">
            <div data-how-progress className="h-full w-full origin-left scale-x-0 rounded-full bg-gradient-to-r from-primary to-violet-500" />
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              { step: '1', title: 'Upload your business data' },
              { step: '2', title: 'Add chatbot to your website' },
              { step: '3', title: 'Start capturing leads automatically' },
            ].map((item) => (
              <div key={item.step} className="rounded-2xl border border-zinc-200 bg-white p-5">
                <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {item.step}
                </div>
                <p className="font-semibold">{item.title}</p>
              </div>
            ))}
          </div>
        </section>

        <section data-reveal-group className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight">Built to help you convert more customers</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'AI Chatbot', icon: Bot },
              { title: 'Knowledge Base', icon: SearchCheck },
              { title: 'Lead Management', icon: UserRoundPlus },
              { title: 'Automation Workflows', icon: Handshake },
              { title: 'Analytics Dashboard', icon: LayoutDashboard },
            ].map((item) => {
              const Icon = item.icon as IconType;
              return (
                <motion.article
                  key={item.title}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm will-change-transform"
                >
                  <Icon className="h-5 w-5 text-primary" />
                  <h3 className="mt-3 font-semibold">{item.title}</h3>
                  <p className="mt-1 text-sm text-zinc-600">Simple to set up and focused on measurable business outcomes.</p>
                </motion.article>
              );
            })}
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl overflow-hidden px-4 py-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight">Use cases</h2>
          <div data-use-cases-row className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              { name: 'Real Estate', desc: 'Capture property leads', icon: Building2 },
              { name: 'Clinics', desc: 'Book appointments', icon: CalendarCheck2 },
              { name: 'Coaching', desc: 'Handle enquiries', icon: MessageSquareText },
              { name: 'E-commerce', desc: 'Support customers', icon: Store },
            ].map((item) => {
              const Icon = item.icon as IconType;
              return (
                <motion.div
                  key={item.name}
                  data-use-case-card
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="rounded-2xl border border-zinc-200 bg-white p-5 will-change-transform"
                >
                  <Icon className="h-5 w-5 text-primary" />
                  <h3 className="mt-3 font-semibold">{item.name}</h3>
                  <p className="mt-1 text-sm text-zinc-600">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight">Product demo</h2>
          <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_1.2fr]">
            <div className="space-y-3">
              {demoContent.map((item, index) => (
                <div
                  key={item.title}
                  data-demo-state
                  className={`rounded-2xl border p-4 transition-all duration-300 ${
                    demoStep === index ? 'border-primary bg-violet-50 shadow-md shadow-primary/10' : 'border-zinc-200 bg-white'
                  }`}
                >
                  <p className="text-sm font-semibold text-zinc-900">{item.title}</p>
                  <p className="mt-1 text-sm text-zinc-600">{item.subtitle}</p>
                </div>
              ))}
            </div>
            <div className="sticky top-20 rounded-2xl border border-zinc-200 bg-white p-5">
              <p className="mb-3 text-sm font-semibold text-zinc-700">Live UI state</p>
              <div className="space-y-2 rounded-xl bg-zinc-50 p-4">
                <div className="w-fit rounded-xl bg-white px-3 py-2 text-sm">
                  {demoStep === 0 ? 'Do you offer plans?' : demoStep === 1 ? 'Can you call me tomorrow?' : 'Send me the demo link'}
                </div>
                <div className="ml-auto w-fit rounded-xl bg-primary px-3 py-2 text-sm text-white">
                  {demoStep === 0
                    ? 'Yes. I can guide you to the best plan in under a minute.'
                    : demoStep === 1
                      ? 'Absolutely. I captured your details and scheduled a callback.'
                      : 'Done. Demo invite sent and follow-up is automated.'}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight">Results from businesses using Botmind AI</h2>
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {[
              ['+42% leads', 'Real estate agency captured more high-intent prospects in 30 days.'],
              ['-78% response time', 'Clinic answered patient questions within seconds all week.'],
              ['+31% bookings', 'Coaching brand increased discovery calls with instant follow-ups.'],
            ].map(([metric, copy]) => (
              <MotionCard key={metric} className="rounded-2xl border border-zinc-200 bg-white p-5">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700">
                  <TrendingUp className="h-3.5 w-3.5" />
                  {metric}
                </div>
                <p className="mt-3 text-sm text-zinc-600">{copy}</p>
              </MotionCard>
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight">Pricing</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              ['Starter', '$39/mo', 'Perfect for getting started with 24/7 responses.'],
              ['Professional', '$99/mo', 'Best for growing teams that need full automation.'],
              ['Business', '$249/mo', 'Advanced workflows and support for larger operations.'],
            ].map(([name, price, desc], idx) => (
              <motion.article
                key={name}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className={`rounded-2xl border p-6 ${idx === 1 ? 'border-primary bg-violet-50 shadow-lg shadow-primary/10' : 'border-zinc-200 bg-white'}`}
              >
                <h3 className="text-lg font-semibold">{name}</h3>
                <p className="mt-2 text-3xl font-extrabold tracking-tight">{price}</p>
                <p className="mt-2 text-sm text-zinc-600">{desc}</p>
                <ul className="mt-4 space-y-2 text-sm text-zinc-700">
                  <li className="inline-flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    AI chatbot on your website
                  </li>
                  <li className="inline-flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    Lead capture and follow-ups
                  </li>
                </ul>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="lead-capture" className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="animate-gradient rounded-3xl border border-zinc-200 bg-zinc-900 p-8 text-white">
            <h2 className="text-3xl font-extrabold tracking-tight">Start capturing leads automatically today</h2>
            <p className="mt-2 max-w-2xl text-zinc-300">
              Share your details and we will send a tailored demo based on your business.
            </p>
            <form className="mt-6 grid gap-3 sm:grid-cols-3">
              <input
                value={visitorName}
                onChange={(e) => setVisitorName(e.target.value)}
                placeholder="Your name"
                className="rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-3 text-sm outline-none placeholder:text-zinc-400 focus:border-primary"
              />
              <input
                value={visitorEmail}
                onChange={(e) => setVisitorEmail(e.target.value)}
                type="email"
                placeholder="Work email"
                className="rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-3 text-sm outline-none placeholder:text-zinc-400 focus:border-primary"
              />
              <Link
                to="/signup"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:brightness-95"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}
