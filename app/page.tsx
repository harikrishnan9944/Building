import React from 'react';
import Link from 'next/link';
import { readJson } from '@/lib/fs';
import { HeroData, CompanyData, ClientPartner, Testimonial, ServiceData, ProjectData } from '@/types';
import ScrollReveal from '@/components/animations/ScrollReveal';
import Counter from '@/components/animations/Counter';
import Magnet from '@/components/animations/Magnet';
import GlowCard from '@/components/ui/GlowCard';
import Icon from '@/components/Icon';
import { ArrowUpRight, Shield, Activity, Award, CheckCircle, Zap, ShieldCheck, Truck, Users, Landmark, Construction } from 'lucide-react';

const PROCESS_STEPS = [
  { step: '01', title: 'Consultation', desc: 'Analyzing load specifications, site parameters, and project budgets.' },
  { step: '02', title: 'Planning', desc: 'Preparing feasibility layouts, architectural schemas, and estimates.' },
  { step: '03', title: 'Engineering', desc: 'Developing 3D Tekla models and precise structural load calculations.' },
  { step: '04', title: 'Fabrication', desc: 'Manufacturing high-tensile steel members on CNC lines.' },
  { step: '05', title: 'Painting', desc: 'Shotblasting to SA 2.5 and applying protective intumescent coatings.' },
  { step: '06', title: 'Delivery', desc: 'Safe modular container shipment direct to construction sites.' },
  { step: '07', title: 'Erection', desc: 'Precision lifting, heavy crane rigging, and high-strength bolting.' },
  { step: '08', title: 'Completion', desc: 'Rigorous safety audits, load testing, and formal handover.' },
];

const WHY_US_ITEMS = [
  { icon: Award, title: '25 Years Experience', desc: 'Delivering structural excellence since 2001.' },
  { icon: Activity, title: 'Latest Machinery', desc: 'Fully automated CNC plate cutting and robotic MIG welding lines.' },
  { icon: Users, title: 'Expert Engineers', desc: 'Team of 45+ specialized design, QA, and erection experts.' },
  { icon: ShieldCheck, title: 'Quality Materials', desc: 'Sourcing certified high-tensile steel with testing certificates.' },
  { icon: Shield, title: 'Safety Standards', desc: 'Zero-incident site operations and rigorous work policies.' },
  { icon: Truck, title: 'Fast Delivery', desc: 'Optimized logistic shipping and structured building schedules.' },
  { icon: Landmark, title: 'Best Pricing', desc: 'Highly competitive factory fabrications saving concrete costs.' },
  { icon: CheckCircle, title: 'Dedicated Support', desc: 'End-to-end execution from design layouts to final handovers.' },
];

export default async function Page() {
  const heroData = await readJson<HeroData>('hero.json', {
    title: "Building Tomorrow's Steel Infrastructure",
    subtitle: "25+ Years of Excellence in Pre-Engineered Buildings, Steel Structures, and Industrial Fabrication.",
    ctaText1: "Get Free Quote",
    ctaLink1: "/contact",
    ctaText2: "View Projects",
    ctaLink2: "/projects",
    videoUrl: "/videos/industrial_hero.mp4",
    imageUrl: "/images/hero-fallback.jpg",
    stats: [
      { value: "25+", label: "Years Experience" },
      { value: "250+", label: "Ton Fabrication Capacity" },
      { value: "60+", label: "Projects Completed Yearly" },
      { value: "100%", label: "Customer Satisfaction" }
    ]
  });

  const companyData = await readJson<CompanyData>('company.json', {
    aboutTitle: "Engineered for Strength. Designed for Scale.",
    aboutStory: "Shree Nivi Buildtech is a leading industrial steel structural fabricator...",
    journeyTimeline: []
  } as any);

  const services = await readJson<ServiceData[]>('services.json', []);
  const projects = await readJson<ProjectData[]>('projects.json', []);
  const clients = await readJson<ClientPartner[]>('clients.json', []);
  const testimonials = await readJson<Testimonial[]>('testimonials.json', []);

  // Display top 3 services and projects on home
  const featuredServices = services.slice(0, 3);
  const featuredProjects = projects.slice(0, 3);

  return (
    <div className="w-full relative overflow-hidden">
      {/* SECTION 1: HERO SECTION */}
      <section className="relative min-h-[92vh] flex items-center justify-center bg-slate-950 text-white overflow-hidden py-24">
        {/* Background Video support or Animated Grid */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-25 z-0"
        >
          <source src={heroData.videoUrl} type="video/mp4" />
        </video>

        {/* CAD Grid Overlay & Gradients */}
        <div className="animated-grid opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent z-0" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/20 to-transparent z-0" />

        {/* Orange Glow Orbs */}
        <div className="absolute -top-[20%] -right-[10%] w-[500px] h-[500px] rounded-full bg-industrial-orange/10 blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-[20%] -left-[10%] w-[500px] h-[500px] rounded-full bg-industrial-orange/10 blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full text-center xl:text-left">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-12 items-center">
            {/* Hero details */}
            <div className="xl:col-span-8 flex flex-col gap-6">
              <ScrollReveal variant="fade" delay={0.1}>
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-industrial-orange/30 bg-industrial-orange/10 text-xs md:text-sm font-bold text-industrial-orange tracking-widest uppercase">
                  <Zap className="w-4 h-4 animate-pulse" />
                  Premium Steel Builders
                </span>
              </ScrollReveal>

              <ScrollReveal variant="blur-reveal" delay={0.2}>
                <h1 className="font-sans font-black text-4xl md:text-6xl lg:text-7xl leading-tight tracking-tight uppercase text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-200 to-slate-400">
                  {heroData.title.split(" ").slice(0, 2).join(" ")} <br className="hidden md:inline" />
                  <span className="text-industrial-orange drop-shadow-[0_4px_12px_rgba(255,90,0,0.25)]">
                    {heroData.title.split(" ").slice(2, 4).join(" ")}
                  </span> <br className="hidden md:inline" />
                  {heroData.title.split(" ").slice(4).join(" ")}
                </h1>
              </ScrollReveal>

              <ScrollReveal variant="slide-up" delay={0.3}>
                <p className="text-base md:text-xl text-slate-300 font-medium max-w-2xl leading-relaxed mx-auto xl:mx-0">
                  {heroData.subtitle}
                </p>
              </ScrollReveal>

              <ScrollReveal variant="slide-up" delay={0.4}>
                <div className="flex flex-wrap items-center justify-center xl:justify-start gap-4 mt-4">
                  <Magnet>
                    <Link
                      href={heroData.ctaLink1}
                      className="px-8 py-4 bg-industrial-orange hover:bg-industrial-orange-light text-white font-bold rounded-xl text-base shadow-3d-orange transition-all hover:scale-105 active:translate-y-1 block"
                    >
                      {heroData.ctaText1}
                    </Link>
                  </Magnet>

                  <Magnet>
                    <Link
                      href={heroData.ctaLink2}
                      className="px-8 py-4 bg-slate-900/80 hover:bg-slate-800 border border-white/10 hover:border-industrial-orange/30 text-white font-bold rounded-xl text-base transition-all hover:scale-105 block"
                    >
                      {heroData.ctaText2}
                    </Link>
                  </Magnet>
                </div>
              </ScrollReveal>
            </div>

            {/* Industrial design detail card */}
            <div className="xl:col-span-4 hidden xl:block">
              <ScrollReveal variant="scale" delay={0.4}>
                <GlowCard className="p-8 border border-white/10 backdrop-blur-2xl bg-slate-950/60 shadow-2xl relative">
                  <div className="steel-texture absolute inset-0 opacity-10 rounded-2xl pointer-events-none" />
                  <div className="flex flex-col gap-6 relative z-10">
                    <div className="flex justify-between items-start">
                      <div className="p-3 bg-industrial-orange/10 rounded-xl border border-industrial-orange/20 text-industrial-orange">
                        <Shield className="w-8 h-8" />
                      </div>
                      <span className="text-xs font-mono text-slate-500">REF: SN-2026</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white mb-2 uppercase tracking-wide">Quality Assured</h3>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        ISO 9001:2015 engineered frameworks built using certified electric arc steel with full structural trace analysis.
                      </p>
                    </div>
                    <div className="border-t border-white/5 pt-4 flex justify-between text-xs font-mono text-slate-400">
                      <span>LOAD CAPACITY</span>
                      <span className="text-industrial-orange font-bold">250KG/M² +</span>
                    </div>
                  </div>
                </GlowCard>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: STATS BANNER */}
      <section className="relative z-20 -mt-10 max-w-7xl mx-auto px-6 mb-24">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {heroData.stats.map((stat, i) => (
            <ScrollReveal key={i} variant="scale" delay={i * 0.1} className="h-full">
              <GlowCard className="p-6 md:p-8 text-center flex flex-col justify-center h-full border border-slate-200 dark:border-white/5 shadow-xl">
                <span className="text-3xl md:text-5xl font-black text-industrial-orange drop-shadow-md mb-2">
                  <Counter value={stat.value} />
                </span>
                <span className="text-xs md:text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest leading-snug">
                  {stat.label}
                </span>
              </GlowCard>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* SECTION 3: COMPANY STORY SUMMARY */}
      <section className="py-16 max-w-7xl mx-auto px-6 mb-24 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <ScrollReveal variant="slide-right">
            <div className="relative">
              {/* Background steel block and orange borders */}
              <div className="absolute -inset-4 border border-industrial-orange/30 rounded-3xl translate-x-2 translate-y-2 pointer-events-none" />
              <div className="bg-slate-900 rounded-3xl overflow-hidden aspect-[4/3] relative shadow-2xl shadow-slate-950/20 group">
                <div className="steel-texture absolute inset-0 opacity-15 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent z-10" />
                {/* Fallback image representing steel beam girders */}
                <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-slate-950 flex flex-col items-center justify-center p-8 text-center text-slate-500">
                  <span className="text-6xl font-black text-white/5 tracking-wider select-none mb-4">SHREE NIVI</span>
                  <div className="border border-industrial-orange/30 bg-industrial-orange/10 p-4 rounded-full text-industrial-orange">
                    <Construction className="w-12 h-12 animate-pulse" />
                  </div>
                  <span className="text-sm font-mono mt-4 text-slate-400">Industrial Fabrication & Infrastructure</span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="slide-left" className="flex flex-col gap-6">
            <span className="text-sm font-bold text-industrial-orange uppercase tracking-widest">
              Who We Are
            </span>
            <h2 className="text-3xl md:text-5xl font-black uppercase text-slate-900 dark:text-white leading-tight">
              {companyData.aboutTitle}
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-350 leading-relaxed font-medium">
              {companyData.aboutStory}
            </p>
            <div className="flex items-center gap-6 mt-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 font-black text-sm uppercase tracking-wider text-industrial-orange hover:text-industrial-orange-light transition-colors group"
              >
                Read Our Story
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* SECTION 4: SERVICES PREVIEW */}
      <section className="py-24 bg-slate-50 dark:bg-slate-950/40 border-y border-slate-200 dark:border-white/5 mb-24 relative">
        <div className="animated-grid opacity-30" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
            <div>
              <span className="text-sm font-bold text-industrial-orange uppercase tracking-widest block mb-3">
                Expert Capabilities
              </span>
              <h2 className="text-3xl md:text-5xl font-black uppercase text-slate-900 dark:text-white">
                Core Engineering Services
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 font-black text-sm uppercase tracking-wider text-industrial-orange hover:text-industrial-orange-light transition-colors group self-start md:self-auto"
            >
              All 14 Services
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredServices.map((service, i) => (
              <ScrollReveal key={service.id} variant="slide-up" delay={i * 0.1}>
                <GlowCard className="p-8 border border-slate-250 dark:border-white/5 hover:border-industrial-orange/30 group/item relative h-full flex flex-col justify-between transition-all duration-300">
                  <div className="flex flex-col gap-6">
                    <div className="flex justify-between items-center">
                      <div className="p-4 bg-slate-100 dark:bg-white/5 rounded-xl text-slate-900 dark:text-white group-hover/item:bg-industrial-orange group-hover/item:text-white transition-all duration-300 shadow-sm border border-slate-200 dark:border-none">
                        <Icon name={service.icon} className="w-8 h-8" />
                      </div>
                      <span className="text-xs font-mono text-slate-450 uppercase tracking-widest">PEB-{i+1}</span>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold uppercase text-slate-900 dark:text-white mb-3 tracking-wide">
                        {service.title}
                      </h3>
                      <p className="text-sm text-slate-550 dark:text-slate-400 leading-relaxed font-medium">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-slate-200 dark:border-white/5 pt-6 mt-8 flex justify-between items-center">
                    <ul className="flex flex-col gap-1.5">
                      {service.features.slice(0, 2).map((feature, fIndex) => (
                        <li key={fIndex} className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                          <CheckCircle className="w-3.5 h-3.5 text-industrial-orange" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/services"
                      className="p-2.5 rounded-lg border border-slate-200 dark:border-white/5 text-slate-600 dark:text-slate-300 hover:bg-industrial-orange hover:text-white hover:border-industrial-orange transition-all duration-300"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </GlowCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: WHY CHOOSE US & TIMELINE */}
      <section className="py-16 max-w-7xl mx-auto px-6 mb-24 relative">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-sm font-bold text-industrial-orange uppercase tracking-widest block mb-3">
            Built For Longevity
          </span>
          <h2 className="text-3xl md:text-5xl font-black uppercase text-slate-900 dark:text-white mb-6">
            Why Choose Shree Nivi Buildtech
          </h2>
          <p className="text-base text-slate-650 dark:text-slate-400 leading-relaxed font-medium">
            Over two decades of precision steel construction. We combine mechanical automation, high-yield materials, and structural engineering expertise.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {WHY_US_ITEMS.map((item, i) => {
            const ItemIcon = item.icon;
            return (
              <ScrollReveal key={i} variant="scale" delay={i * 0.05}>
                <GlowCard className="p-6 border border-slate-200 dark:border-white/5 h-full flex flex-col gap-4">
                  <div className="w-12 h-12 rounded-xl bg-industrial-orange/10 text-industrial-orange flex items-center justify-center border border-industrial-orange/20 shadow-sm shrink-0">
                    <ItemIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white tracking-wide uppercase mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-550 dark:text-slate-400 leading-relaxed font-medium">
                      {item.desc}
                    </p>
                  </div>
                </GlowCard>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* SECTION 6: PROCESS STEPS TIMELINE */}
      <section className="py-24 bg-slate-950 text-white relative mb-24 overflow-hidden border-y border-white/5">
        <div className="animated-grid opacity-30" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-sm font-bold text-industrial-orange uppercase tracking-widest block mb-3">
              Step-By-Step Execution
            </span>
            <h2 className="text-3xl md:text-5xl font-black uppercase">
              Our Project Process
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {PROCESS_STEPS.map((step, i) => (
              <ScrollReveal key={step.step} variant="slide-up" delay={i * 0.1} className="h-full">
                <GlowCard className="p-8 border border-white/5 bg-slate-950/60 shadow-2xl relative h-full flex flex-col justify-between group">
                  <div className="steel-texture absolute inset-0 opacity-5 pointer-events-none rounded-2xl" />
                  <div className="flex flex-col gap-6 relative z-10">
                    <div className="flex items-center justify-between">
                      <span className="text-4xl font-mono font-black text-industrial-orange/25 group-hover:text-industrial-orange transition-colors">
                        {step.step}
                      </span>
                      <span className="w-2 h-2 rounded-full bg-industrial-orange/50 animate-ping" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold uppercase tracking-wider mb-2">{step.title}</h3>
                      <p className="text-xs text-slate-400 leading-relaxed font-medium">{step.desc}</p>
                    </div>
                  </div>
                </GlowCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: CLIENTS INFINITE LOGO SLIDER */}
      <section className="py-12 bg-white dark:bg-[#07080b] border-b border-slate-200 dark:border-white/5 mb-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-6">
          <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block text-center">
            Trusted by Leading Industrial Partners
          </span>
        </div>

        {/* Marquee slider container */}
        <div className="w-full relative flex overflow-x-hidden">
          <div className="flex gap-12 py-4 animate-infinite-slider shrink-0 min-w-full">
            {clients.concat(clients).map((client, i) => (
              <div
                key={i}
                className="w-[200px] flex items-center justify-center p-4 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/5 font-bold text-slate-700 dark:text-slate-350 hover:border-industrial-orange/30 hover:text-industrial-orange transition-all shrink-0 cursor-pointer"
              >
                <div className="flex flex-col items-center gap-1">
                  <span className="text-base uppercase tracking-wide">{client.name}</span>
                  <span className="text-[10px] font-mono text-slate-400 font-normal">{client.industry}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: TESTIMONIALS */}
      {testimonials.length > 0 && (
        <section className="py-16 max-w-7xl mx-auto px-6 mb-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-sm font-bold text-industrial-orange uppercase tracking-widest block mb-3">
              Client Reviews
            </span>
            <h2 className="text-3xl md:text-5xl font-black uppercase text-slate-900 dark:text-white">
              What Our Clients Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((test, i) => (
              <ScrollReveal key={test.id} variant="slide-up" delay={i * 0.1}>
                <GlowCard className="p-8 border border-slate-200 dark:border-white/5 relative h-full flex flex-col justify-between">
                  <div className="flex flex-col gap-6">
                    {/* Stars */}
                    <div className="flex gap-1 text-industrial-orange">
                      {[...Array(test.rating)].map((_, starI) => (
                        <span key={starI} className="text-xl">★</span>
                      ))}
                    </div>
                    <p className="text-sm md:text-base italic leading-relaxed text-slate-650 dark:text-slate-300 font-medium">
                      "{test.quote}"
                    </p>
                  </div>

                  <div className="border-t border-slate-200 dark:border-white/5 pt-6 mt-8 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-industrial-orange/15 text-industrial-orange font-bold font-sans flex items-center justify-center text-sm border border-industrial-orange/20">
                      {test.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm">{test.name}</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {test.role}, <span className="text-industrial-orange font-semibold">{test.company}</span>
                      </p>
                    </div>
                  </div>
                </GlowCard>
              </ScrollReveal>
            ))}
          </div>
        </section>
      )}

      {/* SECTION 9: INTERACTIVE CTA BANNER */}
      <section className="py-24 bg-gradient-to-br from-slate-900 via-[#0a0c10] to-slate-950 text-white relative border-t border-white/5">
        <div className="animated-grid opacity-20" />
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10 flex flex-col items-center gap-8">
          <span className="text-sm font-bold text-industrial-orange uppercase tracking-widest">
            Let's Build Together
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black uppercase leading-tight">
            Ready to Accelerate Your Steel Infrastructure?
          </h2>
          <p className="text-base md:text-lg text-slate-300 max-w-2xl leading-relaxed mx-auto">
            Get in touch with our engineering team today for structural design consultations, feasibility estimates, and modular steel price analysis.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Magnet>
              <Link
                href="/contact"
                className="px-8 py-4 bg-industrial-orange hover:bg-industrial-orange-light text-white font-bold rounded-xl text-base shadow-3d-orange block"
              >
                Request Free Quote
              </Link>
            </Magnet>
            <Magnet>
              <Link
                href="/contact"
                className="px-8 py-4 bg-slate-950 hover:bg-slate-900 border border-white/10 hover:border-industrial-orange/30 font-bold rounded-xl text-base block"
              >
                Consulting Services
              </Link>
            </Magnet>
          </div>
        </div>
      </section>
    </div>
  );
}
