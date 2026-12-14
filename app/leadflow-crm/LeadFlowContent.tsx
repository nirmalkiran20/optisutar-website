"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  CalendarClock,
  Briefcase,
  PhoneCall,
  Tags,
  BarChart3,
  ArrowUpRight,
  LogIn,
  Layers,
  FolderKanban,
  Eye,
  ChevronDown,
  Lock,
  ExternalLink,
  CheckCircle2,
} from "lucide-react";

const CRM_URL = "https://leadflowcrm.optisutar.com/";
const CRM_LOGIN_URL = "https://leadflowcrm.optisutar.com/login";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

const features = [
  {
    title: "Contact Management",
    description:
      "Keep lead and client contact details organized in a single directory so your team can quickly find and update records.",
    icon: Users,
    accent: "#a78bfa",
  },
  {
    title: "Follow-up Management",
    description:
      "Track scheduled follow-ups and next actions clearly so outreach stays consistent and leads are not forgotten.",
    icon: CalendarClock,
    accent: "#38bdf8",
  },
  {
    title: "Opportunity Management",
    description:
      "Monitor active opportunities across stages to understand where each prospect stands in your sales workflow.",
    icon: Briefcase,
    accent: "#10b981",
  },
  {
    title: "Call Activity Tracking",
    description:
      "Log call activity alongside each lead record to maintain clear context across conversations and team handoffs.",
    icon: PhoneCall,
    accent: "#fb923c",
  },
  {
    title: "Tags & Categorization",
    description:
      "Group and filter leads using tags and categories tailored to your campaigns, sources, or priority levels.",
    icon: Tags,
    accent: "#f472b6",
  },
  {
    title: "Reporting",
    description:
      "Review structured CRM summaries to keep visibility on lead status, follow-up progress, and pipeline activity.",
    icon: BarChart3,
    accent: "#facc15",
  },
];

const benefits = [
  {
    title: "Centralized Lead Management",
    description:
      "Bring scattered spreadsheets, notes, and reminders into one dedicated workspace built for tracking leads from first touch onward.",
    icon: Layers,
    accent: "#a78bfa",
  },
  {
    title: "Better Organization",
    description:
      "Keep contacts, tags, call logs, and follow-up tasks structured consistently so every team member works from the same information.",
    icon: FolderKanban,
    accent: "#38bdf8",
  },
  {
    title: "Workflow Visibility",
    description:
      "See what needs attention next across opportunities and scheduled follow-ups without digging through disconnected tools.",
    icon: Eye,
    accent: "#10b981",
  },
];

const showcaseViews = [
  {
    title: "Lead & Contact Workspace",
    urlLabel: "leadflowcrm.optisutar.com",
    badge: "Centralized Directory",
    description:
      "Organize contacts, categorize prospects with tags, and review call activity and follow-up context in one place.",
    highlights: ["Contact records", "Tags & categorization", "Call activity logs"],
    ctaLabel: "Open LeadFlow CRM",
    ctaHref: CRM_URL,
  },
  {
    title: "Follow-ups & Opportunity Tracking",
    urlLabel: "leadflowcrm.optisutar.com",
    badge: "Workflow Visibility",
    description:
      "Keep daily follow-ups, active opportunities, and reporting aligned so nothing slips between inquiries and conversations.",
    highlights: ["Follow-up scheduling", "Opportunity stages", "Structured reporting"],
    ctaLabel: "Access CRM",
    ctaHref: CRM_URL,
  },
  {
    title: "Dedicated Team Sign-In Portal",
    urlLabel: "leadflowcrm.optisutar.com/login",
    badge: "Account Access",
    description:
      "Sign in directly to your LeadFlow CRM workspace via the dedicated authentication portal.",
    highlights: ["Direct portal login", "Workspace access", "Separate app environment"],
    ctaLabel: "Go to Login",
    ctaHref: CRM_LOGIN_URL,
  },
];

const faqs = [
  {
    question: "What is LeadFlow CRM?",
    answer:
      "LeadFlow CRM is a lead management software product offered by Optisutar. It helps businesses organize contacts, track follow-ups, manage opportunities, log call activity, apply tags, and view reporting in one place.",
  },
  {
    question: "Who can use it?",
    answer:
      "LeadFlow CRM is built for businesses, sales teams, and growing organizations that want a structured, centralized workflow to manage leads and customer follow-ups.",
  },
  {
    question: "How do I access the CRM?",
    answer:
      "LeadFlow CRM is hosted as a dedicated web application at https://leadflowcrm.optisutar.com/. You can open it directly using the Access CRM button on this page.",
  },
  {
    question: "Where can I log in?",
    answer:
      "Existing users can sign in directly at https://leadflowcrm.optisutar.com/login using the Login button on this page.",
  },
  {
    question: "What functionality is available?",
    answer:
      "LeadFlow CRM includes contact management, follow-up management, opportunity management, call activity tracking, tags and categorization, and reporting.",
  },
];

const sectionLinks = [
  { label: "Overview", href: "#overview" },
  { label: "Showcase", href: "#showcase" },
  { label: "Features", href: "#features" },
  { label: "Benefits", href: "#benefits" },
  { label: "FAQ", href: "#faq" },
];

export default function LeadFlowContent() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main className="min-h-screen bg-[#1f2d5a] text-white overflow-x-hidden">
      {/* A. HERO */}
      <section
        id="overview"
        className="relative pt-32 pb-20 px-6 overflow-hidden scroll-mt-24"
      >
        {/* Subtle static ambient glow matching existing Optisutar pages */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[360px] opacity-20 blur-3xl pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse, rgba(99,102,241,0.85), rgba(168,85,247,0.25), transparent 70%)",
          }}
        />

        <div className="max-w-6xl mx-auto relative z-10">
          {/* Sub-navigation pills for internal sections */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {sectionLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-medium px-3.5 py-1.5 rounded-full border border-white/10 bg-white/5 text-white/70 hover:text-white hover:border-purple/50 hover:bg-white/10 transition-colors duration-200"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6 text-center lg:text-left"
            >
              <p className="text-xs sm:text-sm font-semibold tracking-widest text-purple uppercase mb-4">
                LeadFlow CRM by Optisutar
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-bold text-white leading-tight mb-6">
                Manage Leads.{" "}
                <span className="bg-gradient-to-r from-indigo-300 via-purple to-sky-300 bg-clip-text text-transparent">
                  Build Relationships.
                </span>{" "}
                Grow Business.
              </h1>

              <p className="text-white/70 text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8">
                LeadFlow CRM helps businesses organize contacts, manage
                follow-ups and bring their lead management workflow together in
                one place.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <a
                  href={CRM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-white shadow-lg hover:opacity-95 transition-all duration-200"
                  style={{
                    background: "linear-gradient(90deg, #10b981, #059669)",
                  }}
                >
                  <span>Access CRM</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <a
                  href={CRM_LOGIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-white border border-white/15 bg-white/5 hover:bg-white/10 hover:border-purple/50 transition-all duration-200"
                >
                  <LogIn className="w-4 h-4 text-purple" />
                  <span>Login</span>
                </a>
              </div>
            </motion.div>

            {/* Browser-framed visual using existing project assets */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <div
                className="rounded-2xl border border-white/15 overflow-hidden shadow-2xl"
                style={{
                  background:
                    "linear-gradient(145deg, rgba(4,7,29,0.92) 0%, rgba(12,14,35,0.92) 100%)",
                }}
              >
                {/* Browser chrome */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/[0.03]">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400/70" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/5 border border-white/10 text-[11px] text-white/60 truncate max-w-[230px] sm:max-w-xs">
                    <Lock className="w-3 h-3 text-emerald-400 flex-shrink-0" />
                    <span className="truncate">leadflowcrm.optisutar.com</span>
                  </div>
                  <a
                    href={CRM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open LeadFlow CRM"
                    className="text-white/65 hover:text-white transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* Visual body backed by existing Optisutar assets */}
                <div className="relative p-6 sm:p-8 overflow-hidden">
                  <Image
                    src="/b1.svg"
                    alt=""
                    aria-hidden="true"
                    width={600}
                    height={360}
                    className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none select-none"
                  />
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-4 pb-5 mb-5 border-b border-white/10">
                      <div className="flex items-center gap-3">
                        <Image
                          src="/logo.png"
                          alt="Optisutar LeadFlow CRM"
                          width={36}
                          height={36}
                          className="rounded-lg"
                        />
                        <div>
                          <p className="text-sm font-semibold text-white">
                            LeadFlow CRM
                          </p>
                          <p className="text-xs text-white/65">
                            Lead Management Workspace
                          </p>
                        </div>
                      </div>
                      <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-200">
                        Web Application
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {features.map((item) => {
                        const Icon = item.icon;
                        return (
                          <div
                            key={item.title}
                            className="rounded-xl p-3.5 border border-white/10 bg-white/[0.04] backdrop-blur-sm"
                          >
                            <div
                              className="w-8 h-8 rounded-lg flex items-center justify-center mb-2.5"
                              style={{
                                backgroundColor: `${item.accent}1A`,
                                border: `1px solid ${item.accent}33`,
                              }}
                            >
                              <Icon
                                className="w-4 h-4"
                                style={{ color: item.accent }}
                              />
                            </div>
                            <p className="text-xs font-semibold text-white leading-snug">
                              {item.title}
                            </p>
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-white/60">
                      <span>Hosted at leadflowcrm.optisutar.com</span>
                      <a
                        href={CRM_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-purple hover:underline font-medium"
                      >
                        Launch CRM
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* B. PRODUCT SHOWCASE */}
      <section
        id="showcase"
        className="max-w-6xl mx-auto px-6 py-16 scroll-mt-24"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeUp}
          transition={{ duration: 0.45 }}
          className="text-center mb-12"
        >
          <p className="text-xs font-semibold tracking-widest text-purple uppercase mb-3">
            Product Showcase
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Built for Focused Lead Management
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-sm sm:text-base">
            Explore how LeadFlow CRM brings your core lead management modules
            and workspace access together in a dedicated web application.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {showcaseViews.map((view, idx) => (
            <motion.div
              key={view.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={fadeUp}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="rounded-2xl border border-white/10 overflow-hidden flex flex-col justify-between shadow-xl"
              style={{
                background:
                  "linear-gradient(160deg, rgba(4,7,29,0.88) 0%, rgba(12,14,35,0.88) 100%)",
              }}
            >
              {/* Browser top bar */}
              <div>
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-white/[0.03]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-white/25" />
                    <span className="w-2 h-2 rounded-full bg-white/25" />
                    <span className="w-2 h-2 rounded-full bg-white/25" />
                  </div>
                  <span className="text-[11px] text-white/65 truncate max-w-[180px]">
                    {view.urlLabel}
                  </span>
                  <span className="w-3" />
                </div>

                {/* Frame surface */}
                <div className="relative p-6 border-b border-white/10 overflow-hidden">
                  <Image
                    src={idx === 1 ? "/b5.svg" : "/b1.svg"}
                    alt=""
                    aria-hidden="true"
                    width={400}
                    height={200}
                    className="absolute inset-0 w-full h-full object-cover opacity-15 pointer-events-none select-none"
                  />
                  <div className="relative z-10">
                    <span className="inline-block text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-purple/15 text-purple border border-purple/30 mb-4">
                      {view.badge}
                    </span>
                    <h3 className="text-lg font-bold text-white mb-2">
                      {view.title}
                    </h3>
                    <p className="text-white/60 text-sm leading-relaxed">
                      {view.description}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 flex flex-col justify-between flex-1">
                <ul className="space-y-2.5 mb-6">
                  {view.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-2.5 text-sm text-white/75"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={view.ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between px-4 py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-purple/40 text-sm font-medium text-white transition-colors duration-200"
                >
                  <span>{view.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4 text-purple" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* C. FEATURES */}
      <section
        id="features"
        className="max-w-6xl mx-auto px-6 py-16 scroll-mt-24"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeUp}
          transition={{ duration: 0.45 }}
          className="text-center mb-12"
        >
          <p className="text-xs font-semibold tracking-widest text-purple uppercase mb-3">
            Core Capabilities
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Everything You Need to Organize Your Pipeline
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-sm sm:text-base">
            Focused tools designed to keep your contacts, conversations, and
            follow-up workflow structured.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={fadeUp}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:border-white/25 hover:bg-white/[0.07] transition-all duration-200 shadow-lg"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{
                    backgroundColor: `${feature.accent}1A`,
                    border: `1px solid ${feature.accent}33`,
                  }}
                >
                  <Icon className="w-5 h-5" style={{ color: feature.accent }} />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-white/65 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* D. BENEFITS */}
      <section
        id="benefits"
        className="max-w-6xl mx-auto px-6 py-16 scroll-mt-24"
      >
        <div
          className="rounded-3xl border border-white/10 p-8 md:p-12 relative overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, rgba(4,7,29,0.9) 0%, rgba(12,14,35,0.9) 100%)",
          }}
        >
          <div
            className="absolute -top-24 -right-24 w-72 h-72 opacity-15 blur-3xl pointer-events-none"
            style={{
              background: "radial-gradient(circle, #6366f1, transparent)",
            }}
          />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={fadeUp}
            transition={{ duration: 0.45 }}
            className="max-w-2xl mb-10 relative z-10"
          >
            <p className="text-xs font-semibold tracking-widest text-purple uppercase mb-3">
              Why LeadFlow CRM
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Practical Clarity Across Your Lead Workflow
            </h2>
            <p className="text-white/65 text-sm sm:text-base leading-relaxed">
              Replace fragmented notes and manual tracking with a single system
              built to keep your team aligned on every lead.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 relative z-10">
            {benefits.map((benefit, idx) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={benefit.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  variants={fadeUp}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-6"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                    style={{
                      backgroundColor: `${benefit.accent}1A`,
                      border: `1px solid ${benefit.accent}33`,
                    }}
                  >
                    <Icon
                      className="w-5 h-5"
                      style={{ color: benefit.accent }}
                    />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-white/65 text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* E. FAQ */}
      <section id="faq" className="max-w-4xl mx-auto px-6 py-16 scroll-mt-24">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeUp}
          transition={{ duration: 0.45 }}
          className="text-center mb-10"
        >
          <p className="text-xs font-semibold tracking-widest text-purple uppercase mb-3">
            FAQ
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Frequently Asked Questions
          </h2>
          <p className="text-white/60 text-sm sm:text-base">
            Quick answers about LeadFlow CRM and how to access it.
          </p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.question}
                className="rounded-2xl border border-white/10 bg-white/5 overflow-hidden"
              >
                <button
                  id={`faq-button-${idx}`}
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${idx}`}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-white/[0.03] transition-colors"
                >
                  <span className="font-semibold text-white text-base">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-purple flex-shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${idx}`}
                      role="region"
                      aria-labelledby={`faq-button-${idx}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 text-sm text-white/70 leading-relaxed border-t border-white/5 pt-3">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* F. FINAL CTA */}
      <section className="max-w-5xl mx-auto px-6 pt-8 pb-24">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          transition={{ duration: 0.45 }}
          className="relative rounded-3xl border border-white/15 px-8 py-14 text-center overflow-hidden shadow-2xl"
          style={{
            background:
              "linear-gradient(135deg, rgba(4,7,29,0.95) 0%, rgba(12,14,35,0.95) 100%)",
          }}
        >
          <div
            className="absolute inset-0 opacity-20 blur-3xl pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at center, #6366f1, transparent 70%)",
            }}
          />

          <div className="relative z-10 max-w-2xl mx-auto">
            <p className="text-xs font-semibold tracking-widest text-purple uppercase mb-3">
              LeadFlow CRM
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Bring Your Lead Management Together.
            </h2>
            <p className="text-white/65 text-sm sm:text-base mb-8">
              Open LeadFlow CRM to organize contacts, manage follow-ups, and
              keep your lead pipeline moving forward.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={CRM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-white hover:opacity-95 transition-all duration-200"
                style={{
                  background: "linear-gradient(90deg, #10b981, #059669)",
                }}
              >
                <span>Access CRM</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href={CRM_LOGIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-white border border-white/15 bg-white/5 hover:bg-white/10 hover:border-purple/50 transition-all duration-200"
              >
                <LogIn className="w-4 h-4 text-purple" />
                <span>Login</span>
              </a>
            </div>

            <div className="mt-6">
              <Link
                href="/contact"
                className="text-xs text-white/65 hover:text-white/90 transition-colors"
              >
                Questions for the Optisutar team? Contact us →
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
