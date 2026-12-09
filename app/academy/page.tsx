"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CalendarDays,
  Check,
  ClipboardCheck,
  ChevronDown,
  GraduationCap,
  HeartPulse,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  UserRound,
  X,
} from "lucide-react";
import { FormEvent, useEffect, useRef, useState } from "react";

const navItems = [
  ["About", "eligibility"],
  ["Courses", "courses"],
  ["Curriculum", "rcm"],
  ["Career Roles", "roles"],
  ["Reviews", "reviews"],
  ["FAQs", "faqs"],
] as const;

const programs = [
  {
    number: "01",
    tag: "CORE FOUNDATION",
    title: "Hospital Billing Learning System Program",
    promise: "Learn hospital billing workflows from patient registration through payment posting and collections.",
    bullets: [
      "Understand hospital billing workflows with clarity",
      "Build confidence in healthcare operations processes",
      "Enhance professional skills for career growth",
    ],
    features: ["Certificate Included", "Self-Paced Learning", "Career-Focused Skills"],
    price: "₹21,000",
  },
  {
    number: "02",
    tag: "HIGH-DEMAND SKILL",
    title: "Health Insurance Specialist Program",
    promise: "Learn the workflows connecting patients, hospitals, insurers and third-party administrators.",
    bullets: [
      "Understand cashless and reimbursement claim workflows",
      "Build practical knowledge of TPA and insurance operations",
      "Develop healthcare insurance coordination skills",
    ],
    features: ["Certificate Included", "TPA Workflow Training", "Job-Ready Knowledge"],
    price: "₹24,000",
  },
  {
    number: "03",
    tag: "END-TO-END RCM",
    title: "Revenue Cycle Management Program",
    promise: "Understand the healthcare revenue process from patient access through payment realization.",
    bullets: [
      "Understand the broader healthcare revenue process",
      "See how operations support financial performance",
      "Strengthen knowledge for long-term career advancement",
    ],
    features: ["Certificate Included", "Revenue Workflow Skills", "Professional Growth"],
    price: "₹30,000",
  },
];

const faqs = [
  ["What are the course fees?", "The one-time individual program fees are ₹21,000 for Hospital Billing, ₹24,000 for Health Insurance Specialist, and ₹30,000 for Revenue Cycle Management. The complete three-program bundle investment is ₹60,000."],
  ["Is this course free?", "No. COWRIN programs are paid certification programs. Enrolled learners receive the Medical Terminology & Human Anatomy module as a bonus."],
  ["Do I need a medical background?", "No. The programs are built for commerce, arts, management and general science graduates. They teach healthcare business operations, not clinical practice."],
  ["What is the eligibility?", "The programs are designed for graduates and final-year students from any stream. Working professionals planning a healthcare operations switch are also welcome."],
  ["Do you guarantee a job?", "No. COWRIN provides certification, practical process knowledge and interview preparation support. Hiring decisions remain with employers."],
  ["What is Revenue Cycle Management?", "RCM is the end-to-end process by which healthcare organisations record patient services, bill for them, file insurance claims, collect payments and resolve denials."],
];

export default function AcademyPage() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [stickyVisible, setStickyVisible] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [selectedProgram, setSelectedProgram] = useState("Not sure, please advise");
  const [feeAcknowledged, setFeeAcknowledged] = useState(false);
  const [qualification, setQualification] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [coursesRevealed, setCoursesRevealed] = useState(false);
  const [reviewsPaused, setReviewsPaused] = useState(false);
  const coursesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setStickyVisible(window.scrollY / document.documentElement.scrollHeight > 0.25);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const section = coursesRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setCoursesRevealed(true);
        observer.disconnect();
      }
    }, { threshold: 0.12 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const chooseProgram = (name: string) => {
    setSelectedProgram(name);
    scrollTo("enquiry-form");
  };

  const submitEnquiry = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    const form = new FormData(event.currentTarget);
    const fullName = String(form.get("fullName") || "").trim();
    const email = String(form.get("email") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const phoneDigits = phone.replace(/\D/g, "");
    if (fullName.length < 3 || !/^[A-Za-z ]+$/.test(fullName)) {
      setError("Please enter a valid full name.");
      setSubmitting(false);
      return;
    }
    if (!/^[6-9]\d{9}$/.test(phoneDigits)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      setSubmitting(false);
      return;
    }
    if (!feeAcknowledged) {
      setError("Please acknowledge the paid program fee.");
      setSubmitting(false);
      return;
    }

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone: phoneDigits,
          interestedCourse: selectedProgram,
          message: String(form.get("questions") || ""),
          hpField: String(form.get("fax_check_field") || ""),
        }),
      });
      const data = await response.json().catch(() => null);
      if (!response.ok) throw new Error(data?.error || "Unable to submit your enquiry.");
      const ref = data?.referenceId || `COW-${Math.floor(100000 + Math.random() * 900000)}`;
      router.push(`/thank-you?ref=${encodeURIComponent(ref)}&name=${encodeURIComponent(fullName)}&course=${encodeURIComponent(selectedProgram)}`);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Unable to submit your enquiry.");
      setSubmitting(false);
    }
  };

  return (
    <div className="academy-page min-h-screen bg-white text-[#334155]">
      <style>{`
        @keyframes academyTopTicker { to { transform: translateX(-50%); } }
        .academy-top-ticker-track { display: flex; width: max-content; animation: academyTopTicker 32s linear infinite; }
        .academy-top-ticker-group { display: flex; flex-shrink: 0; align-items: center; gap: 2.5rem; padding-right: 2.5rem; }
        @media (prefers-reduced-motion: reduce) { .academy-top-ticker-track { animation: none; } }
      `}</style>
      <header className="sticky top-0 z-50 h-auto border-b border-sky-100/80 bg-sky-50/75 shadow-[0_8px_30px_rgba(11,31,58,.10),inset_0_1px_0_rgba(255,255,255,.9)] backdrop-blur-2xl backdrop-saturate-150">
        <div className="h-7 overflow-hidden bg-[#0B1F3A] text-[10px] font-semibold uppercase tracking-[1.2px] text-white sm:text-[11px]">
          <div className="academy-top-ticker-track h-full">
            {[0, 1].map((copy) => (
              <div key={copy} aria-hidden={copy === 1} className="academy-top-ticker-group">
                <span>3 focused certification programs</span><span>Certificates included</span><span>Placement assistance</span><span>Fees from ₹21,000</span><span>Complete bundle ₹60,000</span>
              </div>
            ))}
          </div>
        </div>
        <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between px-6">
          <Link href="/" aria-label="COWRIN home">
            <Image src="/images/cowrin-logo.png" alt="COWRIN" width={180} height={44} priority className="h-10 w-auto" />
          </Link>
          <nav className="hidden items-center gap-2 rounded-full border border-sky-100/80 bg-sky-100/50 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,.9)] lg:flex">
            {navItems.map(([label, id]) => (
              <button key={id} onClick={() => scrollTo(id)} className="rounded-full px-3 py-2 text-sm font-medium text-[#334155] transition hover:bg-white/90 hover:text-[#0E9F94]">{label}</button>
            ))}
          </nav>
          <button onClick={() => scrollTo("enquiry-form")} className="hidden rounded-[10px] bg-[#F59E0B] px-5 py-3 text-base font-bold text-[#0B1F3A] shadow-[0_4px_14px_rgba(245,158,11,.35)] sm:block">
            Check Eligibility & Fees
          </button>
          <button onClick={() => setMenuOpen(!menuOpen)} className="rounded-xl border border-sky-100 bg-sky-50/80 p-2 shadow-[0_4px_14px_rgba(11,31,58,.08),inset_0_1px_0_rgba(255,255,255,.95)] backdrop-blur-xl lg:hidden" aria-label="Toggle navigation">
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        {menuOpen && (
          <nav className="absolute left-4 right-4 top-[calc(100%+8px)] rounded-2xl border border-sky-100/90 bg-sky-50/90 px-4 py-3 shadow-[0_16px_40px_rgba(11,31,58,.16),inset_0_1px_0_rgba(255,255,255,.95)] backdrop-blur-2xl lg:hidden">
            {navItems.map(([label, id]) => (
              <button key={id} onClick={() => scrollTo(id)} className="block w-full border-b border-[#F1F5F9] py-3 text-left">{label}</button>
            ))}
          </nav>
        )}
      </header>

      <main>
        <section className="relative overflow-hidden bg-[#0B1F3A] py-16 md:py-24">
          <div className="absolute right-0 top-0 h-full w-full md:w-1/2 bg-[radial-gradient(circle_at_top_right,rgba(14,159,148,.22),transparent_60%)]" />
          <div className="relative mx-auto grid max-w-[1200px] items-center gap-12 px-6 lg:grid-cols-[55%_45%]">
            <div>
              <p className="mb-5 text-[11px] font-semibold uppercase tracking-[1.2px] text-[#31C3B7] sm:text-[12px] md:text-sm md:tracking-[1.5px]">Paid Certification Program · In Academic MoU with Presidency University</p>
              <div className="mb-5 inline-flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 px-3 py-2">
                <Image src="/images/presidency-university-logo.png" alt="Presidency University" width={160} height={160} className="h-14 w-40 object-cover object-center" />
                <span className="text-xs font-semibold text-[#CBD5E1] sm:text-sm">Academic MoU Partner</span>
              </div>
              <h1 className="max-w-[720px] text-left text-[26px] font-extrabold leading-[1.1] tracking-tight text-balance text-white sm:text-[34px] md:text-[54px]">
                Explore <span className="bg-gradient-to-r from-[#F59E0B] to-[#FFD166] bg-clip-text text-transparent">COWRIN</span> <span className="text-[#31C3B7]">Healthcare Revenue Operations</span> Programs
              </h1>
              <p className="mt-6 max-w-[640px] text-lg leading-relaxed text-[#CBD5E1] md:text-[20px]">
                A structured, paid certification pathway that trains commerce, science and arts graduates for back-office careers in hospitals, TPAs and RCM companies. No medical background required.
              </p>
              <p className="mt-5 max-w-[640px] border-l-4 border-[#F59E0B] pl-4 text-xl font-extrabold leading-snug text-white md:text-2xl">
                Become a Hospital Billing, Insurance Claims &amp; RCM Professional in <span className="text-[#31C3B7]">3 Months</span>
              </p>
              <div className="mt-7 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3">
                {["3 Focused Programs", "Certificates Included", "Fees from ₹21,000", "Complete Bundle ₹60,000", "Placement Assistance"].map((item, index) => (
                  <span key={item} className={`academy-numerals flex min-h-11 items-center justify-center rounded-[10px] bg-[#F59E0B] px-3 py-2 text-center text-xs font-bold leading-tight text-[#0B1F3A] shadow-[0_4px_14px_rgba(245,158,11,.35)] transition hover:bg-[#FBBF24] sm:px-4 sm:text-sm ${index === 4 ? "col-span-2 sm:col-span-1" : ""}`}>✓ {item}</span>
                ))}
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button onClick={() => scrollTo("enquiry-form")} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] bg-[#F59E0B] px-8 py-4 text-[17px] font-bold text-[#0B1F3A] shadow-[0_4px_14px_rgba(245,158,11,.35)]">
                  Check Eligibility & Fees <ArrowRight className="h-5 w-5" />
                </button>
                <button onClick={() => scrollTo("courses")} className="min-h-12 rounded-[10px] border-2 border-white px-8 py-4 text-base font-semibold text-white">
                  View Programs
                </button>
              </div>
              <p className="mt-5 text-sm text-[#94A3B8]">Programs available now · Certificates included · Complete bundle available</p>
            </div>
            <div className="overflow-hidden rounded-[20px] border border-white/20 bg-[#13335C] shadow-[0_24px_60px_rgba(0,0,0,.28)]">
              <div className="relative aspect-video">
                <Image src="/images/collaborative-office-dashboard-discussion.png" alt="Healthcare operations team reviewing a dashboard during an office discussion" fill priority sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
              </div>
              <p className="bg-[#13335C] px-4 py-3 text-sm font-semibold leading-snug text-white sm:px-5 sm:py-4 sm:text-base">Explore the people and processes behind hospital billing and insurance operations.</p>
            </div>
          </div>
        </section>

        <section id="eligibility" className="scroll-mt-[96px] bg-[#F8FAFC] py-14 md:py-24">
          <div className="mx-auto max-w-[1200px] px-6">
            <p className="text-sm font-semibold uppercase tracking-[1.5px] text-[#0E9F94]">Honest Eligibility Check</p>
            <h2 className="mt-3 text-[26px] font-extrabold leading-tight tracking-tight text-balance text-[#0B1F3A] md:text-[40px]">Before You Enquire, Check If This Is <span className="text-[#0E9F94]">Right for You</span></h2>
            <p className="mt-3 text-lg">We would rather you find out now than after a counselling call.</p>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <article className="overflow-hidden rounded-[16px] border-2 border-[#22C55E] bg-gradient-to-br from-[#F0FDF4] to-[#DCFCE7] shadow-[0_8px_28px_rgba(21,128,61,.20)]">
                <h3 className="flex items-center gap-2 bg-[#16A34A] px-6 py-4 text-lg font-extrabold text-white"><Check className="h-5 w-5" /> THIS PROGRAM IS FOR YOU IF</h3>
                <ul className="space-y-3 p-5">
                  {["You are a graduate or final-year student from any stream — commerce, science, arts or management", "You want a back-office career in hospitals, TPAs, insurance desks or RCM companies", "You are interested in practical healthcare operations skills", "You are ready to invest in a paid certification program", "You want practical process training, not academic theory"].map((item) => (
                    <li key={item} className="flex gap-3 rounded-xl border border-green-200/80 bg-white/75 p-3 text-sm font-medium leading-relaxed text-green-950 shadow-sm sm:text-base"><Check className="mt-0.5 h-5 w-5 shrink-0 text-green-600" /><span>{item}</span></li>
                  ))}
                </ul>
              </article>
              <article className="overflow-hidden rounded-[16px] border border-[#C84B4B] bg-white shadow-[0_4px_20px_rgba(11,31,58,.06)] md:flex md:flex-col">
                <h3 className="flex items-center gap-2 bg-[#C84B4B] px-6 py-4 text-lg font-bold text-white"><X className="h-5 w-5" /> THIS PROGRAM IS NOT FOR YOU IF</h3>
                <ul className="space-y-4 p-6 md:flex md:flex-1 md:flex-col md:justify-between md:space-y-0">
                  {["You are looking for a free course or a free certificate", "You want a clinical role — doctor, nurse, lab technician or paramedic", "You expect a guaranteed job or a government posting", "You cannot commit study time or course fees at this stage", "You are only browsing with no intention to enrol"].map((item) => (
                    <li key={item} className="flex gap-3 py-2"><X className="mt-1 h-5 w-5 shrink-0 text-[#C84B4B]" /><span>{item}</span></li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section id="rcm" className="scroll-mt-[96px] bg-white py-14 md:py-24">
          <div className="mx-auto max-w-[1200px] px-6">
            <p className="text-sm font-semibold uppercase tracking-[1.5px] text-[#0E9F94]">Behind the Scenes of Every Hospital</p>
            <h2 className="mt-3 text-[26px] font-extrabold tracking-tight text-balance text-[#0B1F3A] md:text-[40px]"><span className="text-[#0E9F94]">Healthcare Revenue Operations</span>: From Patient Access to Payment</h2>
            <p className="mt-4 max-w-[850px] text-lg leading-relaxed">Every hospital visit creates a bill, an insurance claim and a payment that someone has to chase. The teams who manage this keep hospitals financially stable. This function is called Revenue Cycle Management — and India&apos;s hospitals, TPAs and RCM firms hire for it continuously.</p>
            <div className="mt-8 grid overflow-hidden rounded-[16px] border border-[#E2E8F0] bg-white md:grid-cols-[55%_45%]">
              <div className="relative min-h-[260px]">
                <Image
                  src="/images/collaborative-spreadsheet-review-office.png"
                  alt="Hospital operations staff reviewing a spreadsheet at a workstation"
                  fill
                  sizes="(max-width: 768px) 100vw, 660px"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col justify-center bg-[#0B1F3A] p-6 md:p-8">
                <p className="text-xs font-semibold uppercase tracking-[1.5px] text-[#31C3B7]">Insurance to Revenue</p>
                <p className="mt-3 text-lg font-semibold leading-7 text-white">
                  Every claim must be checked, coordinated and followed through until the payment is resolved.
                </p>
              </div>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-4">
              {[
                ["01", "Patient Registration & Billing", "Patient details are captured, services are recorded, and the bill is prepared."],
                ["02", "Insurance Verification & Claims", "Coverage is checked, pre-authorisation is raised, and claims are filed."],
                ["03", "Payment Follow-up & AR", "Pending payments are tracked and rejected claims are resubmitted."],
                ["04", "Denial Management & Analytics", "Denial reasons are analysed and revenue performance is reported."],
              ].map(([step, title, text]) => (
                <article key={step} className="relative rounded-[16px] border border-[#E2E8F0] p-6">
                  <span className="absolute -top-3 left-6 rounded-full bg-[#0E9F94] px-3 py-1 text-xs font-bold text-white">STEP {step}</span>
                  <h3 className="mt-3 text-lg font-bold text-[#0B1F3A] md:text-xl">{title}</h3>
                  <p className="mt-3 text-base leading-relaxed">{text}</p>
                </article>
              ))}
            </div>
            <div className="mt-8 rounded-[16px] border border-[#FDE68A] bg-[#FFF7ED] px-6 py-5 text-center font-semibold text-[#0B1F3A]">
              Each of these four desks is a separate job role. COWRIN's three programs train you for all of them.
            </div>
          </div>
        </section>

        <style>{`
          .testimonial-track { width: max-content; animation: testimonial-scroll 42s linear infinite; }
          .testimonial-track:hover, .testimonial-track:focus-within { animation-play-state: paused; }
          @keyframes testimonial-scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
          @media (prefers-reduced-motion: reduce) { .testimonial-track { animation: none; } }
          @media (max-width: 767px) {
            .courses-mask-item { clip-path: inset(0 0 100% 0 round 14px); opacity: .7; transition: clip-path 850ms cubic-bezier(.22,1,.36,1), opacity 500ms ease; }
            .courses-mask-item.is-visible { clip-path: inset(0 0 0 0 round 14px); opacity: 1; }
          }
          @media (prefers-reduced-motion: reduce) {
            .courses-mask-item { clip-path: none !important; opacity: 1 !important; transition: none !important; }
          }
        `}</style>
        <section id="courses" className="scroll-mt-[96px] bg-[#F8FAFC] py-14 md:py-24">
          <div ref={coursesRef} className="mx-auto max-w-[1200px] px-6">
            <p className="text-sm font-semibold uppercase tracking-[1.5px] text-[#0E9F94]">Our Certification Programs</p>
            <h2 className="mt-3 text-[26px] font-extrabold tracking-tight text-balance text-[#0B1F3A] md:text-[40px]">Three Programs. <span className="text-[#0E9F94]">One Complete Career Pathway.</span></h2>
            <p className="mt-3 text-lg">Enrol in any single program, or take all three as a bundle for the complete revenue cycle picture.</p>
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {programs.map((program, index) => (
                <article key={program.number} style={{ transitionDelay: `${index * 130}ms`, ...(program.tag === "HIGH-DEMAND SKILL" ? { borderColor: "#0284C7", background: "linear-gradient(135deg, #F0F9FF, #ECFEFF)", boxShadow: "0 8px 28px rgba(14,165,233,.24)" } : {}) }} className={`courses-mask-item${coursesRevealed ? " is-visible" : ""} flex flex-col rounded-[16px] border-2 border-[#B7E4DE] bg-gradient-to-br from-white to-[#EAFBF7] p-6 shadow-[0_8px_24px_rgba(14,159,148,.12)] transition duration-300 hover:-translate-y-1 hover:border-[#0E9F94] hover:shadow-[0_14px_32px_rgba(14,159,148,.2)]`}>
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0B1F3A] text-sm font-bold text-white">{program.number}</span>
                    <span className={`rounded-full px-3 py-1 text-xs font-extrabold tracking-wide ${program.tag === "HIGH-DEMAND SKILL" ? "border border-sky-700 bg-sky-700 text-white shadow-[0_3px_12px_rgba(14,165,233,.32)]" : "bg-[#E0F5F3] text-[#0E9F94]"}`}>{program.tag}</span>
                  </div>
                  <h3 className={`mt-5 rounded-xl border p-3 text-xl font-extrabold leading-snug md:text-2xl ${program.tag === "HIGH-DEMAND SKILL" ? "border-y border-r border-l-4 border-y-sky-100 border-r-sky-100 border-l-sky-500 bg-sky-50 text-sky-900 shadow-[0_4px_12px_rgba(14,165,233,.12)]" : "border-[#B7E4DE] bg-[#DDF7F1] text-[#0B6F68]"}`}>{program.title}</h3>
                  <p className="mt-2 text-base leading-relaxed">{program.promise}</p>
                  <ul className="mt-5 flex-1 space-y-3 text-base leading-relaxed">
                    {program.bullets.map((bullet) => <li key={bullet} className="flex gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-[#0E9F94]" />{bullet}</li>)}
                  </ul>
                  <div className="mt-5 border-t border-[#E2E8F0] pt-5 text-sm text-[#64748B]">
                    <p>{program.features.join(" · ")}</p>
                    <p className="academy-numerals mt-3 text-lg font-bold text-[#0B1F3A]">{program.price} <span className="text-sm font-normal text-[#64748B]">One-time payment</span></p>
                  </div>
                  <button onClick={() => chooseProgram(program.title)} className="mt-5 min-h-12 rounded-[10px] bg-[#F59E0B] px-5 py-3 text-base font-bold text-[#0B1F3A]">
                    Get Fees & Syllabus
                  </button>
                </article>
              ))}
            </div>
            <article className="mt-6 grid gap-6 rounded-[16px] border-2 border-[#F59E0B] bg-[#FFF7ED] p-6 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <span className="inline-block rounded-full bg-[#F59E0B] px-3 py-1 text-xs font-bold text-[#0B1F3A]">MOST ENROLLED</span>
                <h3 className="mt-4 text-xl font-bold leading-snug md:text-2xl text-[#0B1F3A]">Healthcare Revenue Operations Mastery — Complete 3-in-1 Pathway</h3>
                <p className="mt-2">All three certifications, taken in sequence, so you understand how billing, insurance and revenue management connect.</p>
                <p className="mt-4 text-base leading-relaxed">✓ All three programs · ✓ 3 certification programs · ✓ Healthcare revenue operations focus · ✓ Industry-focused curriculum</p>
              </div>
              <div className="md:min-w-[220px] md:text-right">
                <p className="academy-numerals text-2xl font-bold text-[#0B1F3A]">₹60,000</p>
                <p className="mt-1 text-sm text-[#64748B]">Complete bundle investment</p>
                <button onClick={() => chooseProgram("Complete 3-in-1 Bundle")} className="mt-4 min-h-12 w-full rounded-[10px] bg-[#F59E0B] px-6 py-3 font-bold text-[#0B1F3A]">Enquire About the Bundle</button>
              </div>
            </article>
          </div>
        </section>

        <section id="roles" className="scroll-mt-[96px] bg-white py-14 md:py-24">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="rounded-2xl border border-[#B7E4DE] bg-gradient-to-br from-[#F0FDFA] to-[#E0F5F3] p-4 shadow-[0_8px_24px_rgba(14,159,148,.10)] md:rounded-none md:border-0 md:bg-transparent md:p-0 md:shadow-none">
              <p className="inline-flex rounded-full border border-[#B7E4DE] bg-white px-3 py-1 text-xs font-bold uppercase tracking-[1.5px] text-[#0E766E] md:border-0 md:bg-transparent md:px-0 md:py-0">WHERE THIS TAKES YOU</p>
              <h2 className="mt-3 text-[26px] font-extrabold tracking-tight text-balance text-[#0B1F3A] md:text-[40px]">The Roles You Can Apply For After Certification</h2>
            </div>

            <div className="mt-8 hidden overflow-hidden rounded-[16px] border border-[#E2E8F0] md:block">
              <table className="academy-numerals w-full border-collapse text-left">
                <thead className="bg-[#0B1F3A] text-white">
                  <tr>
                    <th className="px-5 py-4 text-sm font-bold">Role</th>
                    <th className="px-5 py-4 text-sm font-bold">Where you work</th>
                    <th className="px-5 py-4 text-sm font-bold">Typical entry range</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Billing Executive", "Hospitals, clinic chains, day-care centres", "\u20B9 3.2-5.0 LPA"],
                    ["Insurance / TPA Coordinator", "Hospital insurance desks, TPAs", "\u20B9 4.0-6.0 LPA"],
                    ["AR / Denial Management Associate", "RCM companies, healthcare BPOs", "\u20B9 4.0-8.5 LPA"],
                    ["Revenue Cycle Analyst", "Hospital groups, RCM firms", "\u20B9 4.0-9.5 LPA"],
                    ["Medical Records & Billing Associate", "Multi-speciality hospitals", "\u20B9 3.2-5.0 LPA"],
                  ].map(([role, workplace, salary], index) => (
                    <tr key={role} className={`border-t border-[#E2E8F0] ${index % 2 === 0 ? "bg-white" : "bg-[#F8FAFC]"}`}>
                      <td className="px-5 py-5 font-bold text-[#0B1F3A]">{role}</td>
                      <td className="px-5 py-5 text-[#475569]">{workplace}</td>
                      <td className="px-5 py-5"><span className="inline-flex whitespace-nowrap rounded-full border border-[#0E9F94]/30 bg-[#E0F5F3] px-3 py-1.5 text-sm font-extrabold text-[#0B6F68] shadow-sm">{salary}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8 grid gap-3 md:hidden">
              {[
                ["Billing Executive", "Hospitals, clinic chains, day-care centres", "\u20B9 3.2-5.0 LPA"],
                ["Insurance / TPA Coordinator", "Hospital insurance desks, TPAs", "\u20B9 4.0-6.0 LPA"],
                ["AR / Denial Management Associate", "RCM companies, healthcare BPOs", "\u20B9 4.0-8.5 LPA"],
                ["Revenue Cycle Analyst", "Hospital groups, RCM firms", "\u20B9 4.0-9.5 LPA"],
                ["Medical Records & Billing Associate", "Multi-speciality hospitals", "\u20B9 3.2-5.0 LPA"],
              ].map(([role, workplace, salary]) => (
                <article key={role} className="rounded-2xl border border-[#B7E4DE] bg-gradient-to-br from-white to-[#F0FDFA] p-4 shadow-[0_4px_16px_rgba(14,159,148,.10)]">
                  <h3 className="font-bold leading-snug text-[#0B1F3A]">{role}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{workplace}</p>
                  <span className="mt-3 inline-flex rounded-full border border-[#0E9F94]/30 bg-[#E0F5F3] px-3 py-1.5 text-sm font-extrabold text-[#0B6F68]">{salary}</span>
                </article>
              ))}
            </div>

            <p className="mt-5 text-[13px] leading-relaxed text-[#64748B]">Salary ranges are indicative market data compiled from publicly available job listings. They are not a placement guarantee. Career outcomes depend on individual skills, qualifications, interview performance and employer requirements.</p>
          </div>
        </section>
        <section className="bg-white py-14 md:py-20">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="mb-8 flex flex-wrap items-center gap-3">
              <h2 className="text-[24px] font-extrabold tracking-tight text-[#0B1F3A] md:text-[30px]">Your enrolment journey</h2>
              <span className="rounded-full bg-[#E0F5F3] px-4 py-2 text-sm font-bold text-[#0E9F94]">4 simple steps</span>
            </div>
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { title: "Submit your enquiry", description: "Takes under 60 seconds.", icon: ClipboardCheck },
                { title: "Counselling call", description: "Eligibility and fit check within 24 hours.", icon: Phone },
                { title: "Confirm your seat", description: "Complete enrolment and fee payment.", icon: Check },
                { title: "Batch onboarding", description: "Receive your schedule, login and study material.", icon: GraduationCap },
              ].map(({ title, description, icon: StepIcon }, index) => (
                <li key={title} className="rounded-[20px] border border-[#DCE7F0] border-t-[5px] border-t-[#0E9F94] bg-[#F8FAFC] p-6 shadow-[0_8px_24px_rgba(11,31,58,.06)] md:p-7">
                  <div className="flex items-center justify-between">
                    <span className="academy-numerals text-[40px] font-extrabold leading-none tracking-tight text-[#0E9F94]">0{index + 1}</span>
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#E0F5F3] text-[#0E9F94]">
                      <StepIcon aria-hidden="true" className="h-7 w-7" />
                    </span>
                  </div>
                  <h3 className="mt-8 text-xl font-extrabold leading-snug text-[#0B1F3A]">{title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-[#64748B]">{description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section id="reviews" className="scroll-mt-[96px] overflow-hidden bg-[#F8FAFC] py-14 md:py-24">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[1.5px] text-[#0E9F94]">Learner Success Stories</p>
                <h2 className="mt-3 text-[26px] font-extrabold tracking-tight text-balance text-[#0B1F3A] md:text-[40px]">From Confused Graduate to <span className="text-[#0E9F94]">Healthcare Operations Professional</span></h2>
              </div>
              <button type="button" onClick={() => setReviewsPaused((paused) => !paused)} aria-pressed={reviewsPaused} className="rounded-full border border-[#B7E4DE] bg-white px-4 py-2 text-sm font-semibold text-[#0B1F3A] hover:bg-[#E0F5F3] focus:outline-none focus:ring-2 focus:ring-[#0E9F94]">{reviewsPaused ? "Resume stories" : "Pause stories"}</button>
            </div>

            <div className="relative mt-10 overflow-hidden">
              <div className="testimonial-track flex" style={{ animationPlayState: reviewsPaused ? "paused" : "running" }}>
                {[0, 1].map((copy) => (
                  <div key={copy} className="flex shrink-0 gap-5 pr-5" aria-hidden={copy === 1}>
                    {[
                      { name: "Ananya Sharma", role: "Trainee Billing Executive", city: "Bengaluru", course: "B.Com Graduate", quote: "The structured process training helped me understand how hospital operations work and where I could contribute from my first role." },
                      { name: "Vikramaditya Sengupta", role: "RCM Associate", city: "Kolkata", course: "Career Switcher", quote: "The structured process training helped me understand how hospital operations work and where I could contribute from my first role." },
                      { name: "Karthik Iyer", role: "Insurance Verification Analyst", city: "Mumbai", course: "Health Insurance Specialist", quote: "The structured process training helped me understand how hospital operations work and where I could contribute from my first role." },
                      { name: "Pooja Krishnan", role: "Hospital Billing Executive", city: "Chennai", course: "Hospital Billing Program", quote: "The modules made IPD and OPD billing easy to follow, especially tariff sheets, package charges and the handoff from admission to final clearance." },
                      { name: "Sneha Patel", role: "Insurance Operations Coordinator", city: "Ahmedabad", course: "Health Insurance Specialist", quote: "Learning cashless pre-authorisation and reimbursement workflows helped me understand how hospitals and TPAs coordinate throughout a patient case." },
                      { name: "Rohan Varma", role: "Revenue Cycle Associate", city: "Pune", course: "Revenue Cycle Management Program", quote: "The denial and accounts-receivable examples showed me how a claim moves through follow-up, resolution and final payment in a healthcare organisation." },
                    ].map(({ name, role, city, course, quote }) => (
                      <article key={name} className="w-[min(82vw,360px)] shrink-0 rounded-[16px] border border-[#E2E8F0] bg-white p-6 shadow-[0_4px_20px_rgba(11,31,58,.05)]">
                        <div className="flex items-center gap-4">
                          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#E0F5F3] text-lg font-bold text-[#0E9F94]">{name.split(" ").map((part) => part[0]).join("")}</div>
                          <div className="min-w-0"><h3 className="font-bold text-[#0B1F3A]">{name}</h3><p className="text-sm text-[#64748B]">{role} · {city}</p></div>
                        </div>
                        <p className="mt-5 min-h-20 text-base leading-relaxed text-[#334155]">&ldquo;{quote}&rdquo;</p>
                        <p className="mt-4 text-sm font-semibold text-[#0E9F94]">{course}</p>
                      </article>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section id="enquiry-form" className="scroll-mt-[96px] bg-[#0B1F3A] py-14 md:py-24">
          <div className="mx-auto max-w-[620px] px-6">
            <div className="rounded-[16px] bg-white p-6 shadow-2xl md:p-10">
              <p className="text-xs font-semibold uppercase tracking-[1.5px] text-[#0E9F94]">Programs Available Now</p>
              <h2 className="mt-3 text-[27px] font-extrabold leading-tight tracking-tight text-[#0B1F3A] md:text-4xl">Check Your Eligibility & Get the <span className="text-[#0E9F94]">Fee Structure</span></h2>
              <p className="mt-3 text-base leading-relaxed text-[#64748B]">Tell us a little about yourself and our academic counsellor will call you within 24 hours with the fee structure, batch dates and the right program for your background.</p>
              {error && <div className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{error}</div>}
              <form onSubmit={submitEnquiry} className="mt-6 space-y-5">
                <input type="text" name="fax_check_field" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
                <input type="hidden" name="cta_source" value="academy-page" />
                <label className="block text-sm font-semibold text-[#334155]">
                  <span className="flex items-center gap-2"><UserRound aria-hidden="true" className="h-4 w-4 shrink-0 text-[#0E9F94]" />Full Name <span aria-hidden="true" className="text-[#C84B4B]">*</span></span>
                  <input name="fullName" required minLength={3} pattern="[A-Za-z ]+" className="mt-2 w-full rounded-[8px] border border-[#CBD5E1] px-4 py-3 outline-none focus:border-[#0E9F94] focus:ring-2 focus:ring-[#0E9F94]/20" />
                </label>
                <label className="block text-sm font-semibold text-[#334155]">
                  <span className="flex items-center gap-2"><Phone aria-hidden="true" className="h-4 w-4 shrink-0 text-[#0E9F94]" />Phone Number (WhatsApp) <span aria-hidden="true" className="text-[#C84B4B]">*</span></span>
                  <input name="phone" type="tel" inputMode="numeric" required pattern="[6-9][0-9]{9}" maxLength={10} placeholder="10-digit mobile number" className="mt-2 w-full rounded-[8px] border border-[#CBD5E1] px-4 py-3 outline-none focus:border-[#0E9F94] focus:ring-2 focus:ring-[#0E9F94]/20" />
                </label>
                <label className="block text-sm font-semibold text-[#334155]">
                  <span className="flex items-center gap-2"><Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-[#0E9F94]" />Email Address <span aria-hidden="true" className="text-[#C84B4B]">*</span></span>
                  <input name="email" type="email" required className="mt-2 w-full rounded-[8px] border border-[#CBD5E1] px-4 py-3 outline-none focus:border-[#0E9F94] focus:ring-2 focus:ring-[#0E9F94]/20" />
                </label>
                <label className="block text-sm font-semibold text-[#334155]">
                  <span className="flex items-center gap-2"><MapPin aria-hidden="true" className="h-4 w-4 shrink-0 text-[#0E9F94]" />City <span aria-hidden="true" className="text-[#C84B4B]">*</span></span>
                  <input name="city" required placeholder="Search or enter your city" className="mt-2 w-full rounded-[8px] border border-[#CBD5E1] px-4 py-3 outline-none focus:border-[#0E9F94] focus:ring-2 focus:ring-[#0E9F94]/20" />
                </label>
                <label className="block text-sm font-semibold text-[#334155]">
                  <span className="flex items-center gap-2"><GraduationCap aria-hidden="true" className="h-4 w-4 shrink-0 text-[#0E9F94]" />Highest Qualification <span aria-hidden="true" className="text-[#C84B4B]">*</span></span>
                  <select name="qualification" required value={qualification} onChange={(event) => setQualification(event.target.value)} className="mt-2 w-full rounded-[8px] border border-[#CBD5E1] px-4 py-3 outline-none focus:border-[#0E9F94]">
                    <option value="">Select qualification</option><option>12th Pass</option><option>Diploma</option><option>Pursuing Graduation</option><option>Graduate</option><option>Post Graduate</option>
                  </select>
                </label>
                {qualification === "12th Pass" && <p className="rounded-lg bg-[#FFF7ED] px-4 py-3 text-sm text-[#92400E]">This program is designed for graduates and final-year students. Our counsellor will advise on your eligibility.</p>}
                <label className="block text-sm font-semibold text-[#334155]">
                  <span className="flex items-center gap-2"><Briefcase aria-hidden="true" className="h-4 w-4 shrink-0 text-[#0E9F94]" />Current Status <span aria-hidden="true" className="text-[#C84B4B]">*</span></span>
                  <select name="status" required className="mt-2 w-full rounded-[8px] border border-[#CBD5E1] px-4 py-3 outline-none focus:border-[#0E9F94]"><option value="">Select status</option><option>Student</option><option>Fresher</option><option>Working professional</option><option>Career switcher</option></select>
                </label>
                <label className="block text-sm font-semibold text-[#334155]">
                  <span className="flex items-center gap-2"><BookOpen aria-hidden="true" className="h-4 w-4 shrink-0 text-[#0E9F94]" />Program You Are Interested In <span aria-hidden="true" className="text-[#C84B4B]">*</span></span>
                  <select name="program" required value={selectedProgram} onChange={(event) => setSelectedProgram(event.target.value)} className="mt-2 w-full rounded-[8px] border border-[#CBD5E1] px-4 py-3 outline-none focus:border-[#0E9F94]">
                    {["Hospital Billing Learning System", "Health Insurance Specialist", "Revenue Cycle Management Mastery", "Complete 3-in-1 Bundle", "Not sure, please advise"].map((option) => <option key={option}>{option}</option>)}
                  </select>
                </label>
                <fieldset><legend className="text-sm font-semibold text-[#334155]"><span className="flex items-center gap-2"><CalendarDays aria-hidden="true" className="h-4 w-4 shrink-0 text-[#0E9F94]" />When Do You Want to Start? <span aria-hidden="true" className="text-[#C84B4B]">*</span></span></legend><div className="mt-3 grid gap-2 sm:grid-cols-2">{["Immediately", "Within 1 month", "In 2–3 months", "Just exploring"].map((option) => <label key={option} className="flex items-center gap-2 text-sm"><input name="start" type="radio" value={option} required />{option}</label>)}</div></fieldset>
                <label className="flex items-start gap-3 rounded-lg bg-[#F8FAFC] p-4 text-sm"><input type="checkbox" checked={feeAcknowledged} onChange={(event) => setFeeAcknowledged(event.target.checked)} required className="mt-1" /><span><ClipboardCheck aria-hidden="true" className="mr-2 inline h-4 w-4 align-[-3px] text-[#0E9F94]" />I understand this is a paid certification program and would like to receive the fee structure. <span aria-hidden="true" className="text-[#C84B4B]">*</span></span></label>
                <label className="block text-sm font-semibold text-[#334155]">Any Questions?
                  <textarea name="questions" maxLength={300} rows={3} className="mt-2 w-full rounded-[8px] border border-[#CBD5E1] px-4 py-3 outline-none focus:border-[#0E9F94]" />
                </label>
                <button type="submit" disabled={!feeAcknowledged || submitting} className="min-h-12 w-full rounded-[10px] bg-[#F59E0B] px-6 py-4 text-[17px] font-bold text-[#0B1F3A] shadow-[0_4px_14px_rgba(245,158,11,.35)] disabled:cursor-not-allowed disabled:opacity-50">
                  {submitting ? "Submitting..." : "Get Fee Structure & Book My Call"}
                </button>
                <p className="text-center text-[13px] text-[#64748B]">🔒 100% privacy. No spam. Your details are used only for academic counselling.</p>
              </form>
            </div>
          </div>
        </section>

        <section id="faqs" className="scroll-mt-[96px] bg-[#F8FAFC] py-14 md:py-24">
          <div className="mx-auto max-w-[900px] px-6">
            <p className="text-sm font-semibold uppercase tracking-[1.5px] text-[#0E9F94]">Frequently Asked Questions</p>
            <h2 className="mt-3 text-[26px] font-extrabold tracking-tight text-balance text-[#0B1F3A] md:text-[40px]">Everything You Need to Know <span className="text-[#0E9F94]">Before You Enquire</span></h2>
            <div className="mt-8 space-y-3">
              {faqs.map(([question, answer], index) => (
                <article key={question} className="overflow-hidden rounded-[12px] border border-[#E2E8F0] bg-white">
                  <button onClick={() => setOpenFaq(openFaq === index ? -1 : index)} className="flex w-full items-center justify-between px-5 py-4 text-left text-[17px] font-semibold leading-snug text-[#0B1F3A]" aria-expanded={openFaq === index}>{question}<ChevronDown className={`h-5 w-5 transition ${openFaq === index ? "rotate-180" : ""}`} /></button>
                  {openFaq === index && <p className="border-t border-[#E2E8F0] px-5 py-4 text-base leading-relaxed">{answer}</p>}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[linear-gradient(135deg,#0B1F3A,#13335C)] py-16 text-center">
          <div className="mx-auto max-w-[800px] px-6">
            <h2 className="text-[27px] font-extrabold tracking-tight text-balance text-white md:text-[40px]">Ready to Build a <span className="text-[#31C3B7]">Career in Healthcare Operations</span>?</h2>
            <p className="mt-4 text-lg leading-relaxed text-[#CBD5E1]">The Hospital Billing, Health Insurance and Revenue Cycle Management programs are available now.</p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <button onClick={() => scrollTo("enquiry-form")} className="rounded-[10px] bg-[#F59E0B] px-8 py-4 font-bold text-[#0B1F3A]">Check Eligibility & Fees <ArrowRight className="inline h-5 w-5" /></button>
              <a href="https://wa.me/917075734157" className="rounded-[10px] bg-[#25D366] px-8 py-4 font-bold text-white">Chat With Us on WhatsApp</a>
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm text-[#CBD5E1]">{["3 Certifications", "Any Graduate Stream", "Live + Recorded", "Academic MoU Partner"].map((item) => <span key={item}>✓ {item}</span>)}</div>
          </div>
        </section>
      </main>

      <footer className="bg-[#0B1F3A] text-[#94A3B8]">
        <div className="mx-auto grid max-w-[1200px] gap-8 px-6 py-12 md:grid-cols-4">
          <div><Image src="/images/cowrin-logo.png" alt="COWRIN" width={160} height={40} className="h-9 w-auto bg-white px-2 rounded" /><p className="mt-4 text-sm">COWRIN Learning offers paid, career-focused certification programs in hospital billing, health insurance operations and revenue cycle management.</p></div>
          <div><h3 className="text-sm font-bold text-white">Programs</h3><div className="mt-4 flex flex-col items-start gap-3 text-sm">{programs.map((p) => <button key={p.title} onClick={() => chooseProgram(p.title)} className="w-full text-left leading-relaxed transition hover:text-white">{p.title}</button>)}</div></div>
          <div><h3 className="text-sm font-bold text-white">Quick Links</h3><div className="mt-4 space-y-2 text-sm">{navItems.map(([label, id]) => <button key={id} onClick={() => scrollTo(id)} className="block">{label}</button>)}</div></div>
          <div>
            <h3 className="text-sm font-bold text-white">Contact</h3>
            <div className="mt-4 space-y-2 text-sm">
              <p>Admissions: <a href="tel:+917075734157" className="text-white hover:text-[#31C3B7]">+91 70757 34157</a></p>
              <p>Email: <a href="mailto:hello@cowrin.com" className="break-all text-white hover:text-[#31C3B7]">hello@cowrin.com</a></p>
              <p>WhatsApp: <a href="https://wa.me/917075734157" className="text-white hover:text-[#31C3B7]">Chat with our team</a></p>
              <p>Office: K/33, Ram Purshotham Villa, 8-2-268, Rd. No. 2, Sagar Society, Srinagar Colony, Banjara Hills, Hyderabad, Telangana 500034</p>
              <p>Counselling: 9 AM–6 PM IST</p>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 px-6 py-5 text-center text-sm">COWRIN certificates are awarded upon successful completion. COWRIN does not guarantee employment. © 2026 COWRIN Learning.</div>
      </footer>

      {stickyVisible && (
        <div className="fixed inset-x-0 bottom-0 z-50 border-t-4 border-[#F4B63F] bg-white px-4 py-2 shadow-[0_-8px_28px_rgba(11,31,58,.14)] sm:px-8 sm:py-4">
          <div className="mx-auto flex min-h-14 max-w-[1200px] items-center justify-between gap-4 sm:min-h-16">
            <div className="min-w-0">
              <p className="text-xs font-bold text-[#0B1F3A] sm:text-lg"><span className="sm:hidden">Start your healthcare journey.</span><span className="hidden sm:inline">Start your healthcare operations journey.</span></p>
              <p className="academy-numerals text-[10px] leading-4 text-[#64748B] sm:text-sm"><span className="sm:hidden">Fees from ₹21,000 · Bundle ₹60,000</span><span className="hidden sm:inline">Program fees from ₹21,000 · Bundle ₹60,000</span></p>
            </div>
            <button onClick={() => scrollTo("enquiry-form")} className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#F4B63F] px-4 py-3 text-xs font-bold uppercase tracking-wide text-[#0B1F3A] sm:px-7 sm:py-4 sm:text-base">
              <span className="sm:hidden">Enquire Now</span><span className="hidden sm:inline">Check Eligibility & Fees</span><ArrowRight aria-hidden="true" className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
