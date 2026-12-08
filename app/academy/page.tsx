"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Award,
  Check,
  ChevronDown,
  ClipboardCheck,
  GraduationCap,
  HeartPulse,
  Menu,
  ShieldCheck,
  X,
} from "lucide-react";
import { FormEvent, useEffect, useState } from "react";

const navItems = [
  ["About", "eligibility"],
  ["Courses", "courses"],
  ["Curriculum", "rcm"],
  ["Fees", "fees"],
  ["Reviews", "reviews"],
  ["FAQs", "faqs"],
] as const;

const programs = [
  {
    number: "01",
    tag: "CORE FOUNDATION",
    title: "Hospital Billing Learning System",
    promise: "Learn exactly how a hospital converts patient care into an accurate bill.",
    bullets: [
      "Patient registration, OPD/IPD workflows and tariff structures",
      "Pharmacy, diagnostics, surgical package and itemised billing",
      "Discharge clearance, collections and billing audit basics",
    ],
    duration: "[XX] weeks",
    modules: "[XX] modules",
    certificate: "Certified Hospital Billing Associate",
  },
  {
    number: "02",
    tag: "HIGH-DEMAND SKILL",
    title: "Health Insurance Specialist",
    promise: "Learn how hospitals get insurers and TPAs to approve and pay claims.",
    bullets: [
      "Policy verification, coverage checks and pre-authorisation",
      "Cashless approvals versus reimbursement claim flows",
      "TPA coordination, portals, exclusions and query handling",
    ],
    duration: "[XX] weeks",
    modules: "[XX] modules",
    certificate: "Certified Health Insurance & TPA Coordinator",
  },
  {
    number: "03",
    tag: "END-TO-END RCM",
    title: "Revenue Cycle Management Mastery",
    promise: "Learn the complete revenue journey — from registration to final rupee collected.",
    bullets: [
      "Full revenue cycle workflow and KPI structure",
      "Claim denials, resubmission and accounts receivable ageing",
      "Revenue analytics, reporting and process optimisation",
    ],
    duration: "[XX] weeks",
    modules: "[XX] modules",
    certificate: "Certified Revenue Cycle Management Professional",
  },
];

const faqs = [
  ["What are the course fees?", "Fees range from ₹[XX,XXX] for a single program to ₹[XX,XXX] for the complete three-course bundle. EMI options are available. The full fee structure is shared on your counselling call."],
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

  useEffect(() => {
    const onScroll = () => setStickyVisible(window.scrollY / document.documentElement.scrollHeight > 0.25);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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
    <div className="min-h-screen bg-white text-[#334155]">
      <header className="sticky top-0 z-50 h-[72px] border-b border-[#E2E8F0] bg-white/95 shadow-[0_2px_12px_rgba(11,31,58,.06)] backdrop-blur">
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-6">
          <Link href="/" aria-label="COWRIN home">
            <Image src="/images/cowrin-logo.png" alt="COWRIN" width={180} height={44} priority className="h-10 w-auto" />
          </Link>
          <nav className="hidden items-center gap-7 text-[15px] font-medium lg:flex">
            {navItems.map(([label, id]) => (
              <button key={id} onClick={() => scrollTo(id)} className="text-[#334155] transition hover:text-[#0E9F94]">{label}</button>
            ))}
          </nav>
          <button onClick={() => scrollTo("enquiry-form")} className="hidden rounded-[10px] bg-[#F59E0B] px-5 py-3 text-[15px] font-bold text-[#0B1F3A] shadow-[0_4px_14px_rgba(245,158,11,.35)] sm:block">
            Check Eligibility & Fees
          </button>
          <button onClick={() => setMenuOpen(!menuOpen)} className="rounded-lg border border-[#E2E8F0] p-2 lg:hidden" aria-label="Toggle navigation">
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        {menuOpen && (
          <nav className="border-t border-[#E2E8F0] bg-white px-6 py-4 lg:hidden">
            {navItems.map(([label, id]) => (
              <button key={id} onClick={() => scrollTo(id)} className="block w-full border-b border-[#F1F5F9] py-3 text-left">{label}</button>
            ))}
          </nav>
        )}
      </header>

      <main>
        <section className="relative overflow-hidden bg-[#0B1F3A] py-16 md:py-24">
          <div className="absolute right-0 top-0 h-full w-1/2 bg-[radial-gradient(circle_at_top_right,rgba(14,159,148,.22),transparent_60%)]" />
          <div className="relative mx-auto grid max-w-[1200px] items-center gap-12 px-6 lg:grid-cols-[55%_45%]">
            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[1.5px] text-[#31C3B7]">Paid Certification Program · In Academic MoU with Presidency University</p>
              <h1 className="max-w-[680px] text-[32px] font-extrabold leading-[1.15] text-white md:text-[52px]">
                Become a Hospital Billing, Insurance Claims & RCM Professional in [XX] Weeks
              </h1>
              <p className="mt-6 max-w-[640px] text-[17px] leading-[1.55] text-[#CBD5E1] md:text-[20px]">
                A structured, paid certification pathway that trains commerce, science and arts graduates for back-office careers in hospitals, TPAs and RCM companies. No medical background required.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                {["[XX] Weeks", "3 Industry Certifications", "Live + Recorded Classes", "Fees from ₹[XX,XXX]"].map((item) => (
                  <span key={item} className="rounded-full border border-white/20 bg-white/10 px-3 py-2 text-[13px] text-white">✓ {item}</span>
                ))}
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button onClick={() => scrollTo("enquiry-form")} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] bg-[#F59E0B] px-8 py-4 text-[17px] font-bold text-[#0B1F3A] shadow-[0_4px_14px_rgba(245,158,11,.35)]">
                  Check Eligibility & Fees <ArrowRight className="h-5 w-5" />
                </button>
                <button onClick={() => scrollTo("courses")} className="min-h-12 rounded-[10px] border-2 border-white px-8 py-4 text-[16px] font-semibold text-white">
                  View Programs
                </button>
              </div>
              <p className="mt-5 text-[13px] text-[#94A3B8]">[XXX]+ learners trained · Academic MoU with Presidency University · Certificate on completion</p>
            </div>
            <div className="overflow-hidden rounded-[16px] border border-white/10 bg-[#13335C] shadow-2xl">
              <div className="relative aspect-video">
                <Image src="/images/hospital-billing-desk.jpg" alt="Healthcare billing team working in a hospital office" fill priority sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-[#0B1F3A]/90 via-transparent to-transparent p-6">
                  <p className="text-white font-semibold">What is Healthcare RCM — and who hires for it?</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="eligibility" className="scroll-mt-[72px] bg-[#F8FAFC] py-14 md:py-24">
          <div className="mx-auto max-w-[1200px] px-6">
            <p className="text-xs font-semibold uppercase tracking-[1.5px] text-[#0E9F94]">Honest Eligibility Check</p>
            <h2 className="mt-3 text-[26px] font-bold leading-[1.2] text-[#0B1F3A] md:text-[36px]">Before You Enquire, Check If This Is Right for You</h2>
            <p className="mt-3 text-[17px]">We would rather you find out now than after a counselling call.</p>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <article className="overflow-hidden rounded-[16px] border-[3px] border-[#15803D] bg-white shadow-[0_4px_20px_rgba(21,128,61,.16)]">
                <h3 className="flex items-center gap-2 bg-[#16A34A] px-6 py-4 text-lg font-bold text-white"><Check className="h-5 w-5" /> THIS PROGRAM IS FOR YOU IF</h3>
                <ul className="space-y-4 p-6">
                  {["You are a graduate or final-year student from any stream — commerce, science, arts or management", "You want a back-office career in hospitals, TPAs, insurance desks or RCM companies", "You can commit [XX] hours per week for [XX] weeks", "You are ready to invest in a paid certification program", "You want practical process training, not academic theory"].map((item) => (
                    <li key={item} className="flex gap-3"><Check className="mt-1 h-5 w-5 shrink-0 text-[#15803D]" /><span>{item}</span></li>
                  ))}
                </ul>
              </article>
              <article className="overflow-hidden rounded-[16px] border border-[#C84B4B] bg-white shadow-[0_4px_20px_rgba(11,31,58,.06)]">
                <h3 className="flex items-center gap-2 bg-[#C84B4B] px-6 py-4 text-lg font-bold text-white"><X className="h-5 w-5" /> THIS PROGRAM IS NOT FOR YOU IF</h3>
                <ul className="space-y-4 p-6">
                  {["You are looking for a free course or a free certificate", "You want a clinical role — doctor, nurse, lab technician or paramedic", "You expect a guaranteed job or a government posting", "You cannot commit study time or course fees at this stage", "You are only browsing with no intention to enrol"].map((item) => (
                    <li key={item} className="flex gap-3"><X className="mt-1 h-5 w-5 shrink-0 text-[#C84B4B]" /><span>{item}</span></li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section id="rcm" className="bg-white py-14 md:py-24">
          <div className="mx-auto max-w-[1200px] px-6">
            <p className="text-xs font-semibold uppercase tracking-[1.5px] text-[#0E9F94]">Behind the Scenes of Every Hospital</p>
            <h2 className="mt-3 text-[26px] font-bold text-[#0B1F3A] md:text-[36px]">The ₹[XX] Crore Function Most Graduates Have Never Heard Of</h2>
            <p className="mt-4 max-w-[850px] text-[17px] leading-[1.65]">Every hospital visit creates a bill, an insurance claim and a payment that someone has to chase. The teams who manage this keep hospitals financially stable. This function is called Revenue Cycle Management — and India's hospitals, TPAs and RCM firms hire for it continuously.</p>
            <div className="mt-8 grid overflow-hidden rounded-[16px] border border-[#E2E8F0] bg-white md:grid-cols-[55%_45%]">
              <div className="relative min-h-[260px]">
                <Image
                  src="/images/doctor-insurance-coordination.jpg"
                  alt="Insurance coordination discussion between a healthcare professional and patient"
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
                  <h3 className="mt-3 text-[19px] font-bold text-[#0B1F3A]">{title}</h3>
                  <p className="mt-3 text-[15px] leading-6">{text}</p>
                </article>
              ))}
            </div>
            <div className="mt-8 rounded-[16px] border border-[#FDE68A] bg-[#FFF7ED] px-6 py-5 text-center font-semibold text-[#0B1F3A]">
              Each of these four desks is a separate job role. COWRIN's three programs train you for all of them.
            </div>
          </div>
        </section>

        <section id="courses" className="bg-[#F8FAFC] py-14 md:py-24">
          <div className="mx-auto max-w-[1200px] px-6">
            <p className="text-xs font-semibold uppercase tracking-[1.5px] text-[#0E9F94]">Our Certification Programs</p>
            <h2 className="mt-3 text-[26px] font-bold text-[#0B1F3A] md:text-[36px]">Three Programs. One Complete Career Pathway.</h2>
            <p className="mt-3 text-[17px]">Enrol in any single program, or take all three as a bundle for the complete revenue cycle picture.</p>
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {programs.map((program) => (
                <article key={program.number} className="flex flex-col rounded-[16px] border border-[#E2E8F0] bg-white p-6 shadow-[0_4px_20px_rgba(11,31,58,.08)]">
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0B1F3A] text-sm font-bold text-white">{program.number}</span>
                    <span className="rounded-full bg-[#E0F5F3] px-3 py-1 text-xs font-bold text-[#0E9F94]">{program.tag}</span>
                  </div>
                  <h3 className="mt-5 text-[22px] font-bold text-[#0B1F3A]">{program.title}</h3>
                  <p className="mt-2 text-[15px]">{program.promise}</p>
                  <ul className="mt-5 flex-1 space-y-3 text-[15px]">
                    {program.bullets.map((bullet) => <li key={bullet} className="flex gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-[#0E9F94]" />{bullet}</li>)}
                  </ul>
                  <div className="mt-5 border-t border-[#E2E8F0] pt-5 text-[13px] text-[#64748B]">
                    <p>{program.duration} · {program.modules} · Live + recorded</p>
                    <p className="mt-2 font-semibold text-[#334155]">Certificate: {program.certificate}</p>
                    <p className="mt-3 text-lg font-bold text-[#0B1F3A]">₹[XX,XXX]</p>
                  </div>
                  <button onClick={() => chooseProgram(program.title)} className="mt-5 min-h-12 rounded-[10px] bg-[#F59E0B] px-5 py-3 text-[15px] font-bold text-[#0B1F3A]">
                    Get Fees & Syllabus
                  </button>
                </article>
              ))}
            </div>
            <article className="mt-6 grid gap-6 rounded-[16px] border-2 border-[#F59E0B] bg-[#FFF7ED] p-6 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <span className="inline-block rounded-full bg-[#F59E0B] px-3 py-1 text-xs font-bold text-[#0B1F3A]">MOST ENROLLED</span>
                <h3 className="mt-4 text-[22px] font-bold text-[#0B1F3A]">Healthcare Revenue Operations Mastery — Complete 3-in-1 Pathway</h3>
                <p className="mt-2">All three certifications, taken in sequence, so you understand how billing, insurance and revenue management connect.</p>
                <p className="mt-4 text-sm">✓ All 3 certifications · ✓ [XX] total weeks · ✓ Bonus: Medical Terminology & Human Anatomy · ✓ Priority doubt-clearing support</p>
              </div>
              <div className="md:min-w-[220px] md:text-right">
                <p className="text-2xl font-bold text-[#0B1F3A]">₹[XX,XXX]</p>
                <p className="mt-1 text-sm text-[#64748B]">EMI from ₹[X,XXX]/month · Save ₹[X,XXX]</p>
                <button onClick={() => chooseProgram("Complete 3-in-1 Bundle")} className="mt-4 min-h-12 w-full rounded-[10px] bg-[#F59E0B] px-6 py-3 font-bold text-[#0B1F3A]">Enquire About the Bundle</button>
              </div>
            </article>
          </div>
        </section>

        <section id="fees" className="bg-white py-14 md:py-24">
          <div className="mx-auto max-w-[1200px] px-6">
            <p className="text-xs font-semibold uppercase tracking-[1.5px] text-[#0E9F94]">Transparent Pricing</p>
            <h2 className="mt-3 text-[26px] font-bold text-[#0B1F3A] md:text-[36px]">Program Fees & How to Join</h2>
            <div className="mt-8 overflow-x-auto rounded-[16px] border border-[#E2E8F0]">
              <table className="w-full min-w-[650px] border-collapse text-left">
                <thead className="bg-[#0B1F3A] text-white"><tr>{["Program", "Duration", "Fee", "EMI option"].map((h) => <th key={h} className="px-5 py-4">{h}</th>)}</tr></thead>
                <tbody>
                  {[["Hospital Billing Learning System", "[XX] weeks", "₹[XX,XXX]", "₹[X,XXX]/mo"], ["Health Insurance Specialist", "[XX] weeks", "₹[XX,XXX]", "₹[X,XXX]/mo"], ["Revenue Cycle Management Mastery", "[XX] weeks", "₹[XX,XXX]", "₹[X,XXX]/mo"], ["Complete 3-in-1 Bundle", "[XX] weeks", "₹[XX,XXX]", "₹[X,XXX]/mo"]].map((row) => (
                    <tr key={row[0]} className="border-t border-[#E2E8F0] odd:bg-[#F8FAFC]">{row.map((cell) => <td key={cell} className="px-5 py-4">{cell}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-[#64748B]">All fees include study material, certification and the bonus Medical Terminology & Human Anatomy module.</p>
            <div className="mt-10 grid gap-4 md:grid-cols-4">
              {["Submit your enquiry — takes under 60 seconds", "Counselling call — eligibility and fit check within 24 hours", "Confirm your seat — complete enrolment and fee payment", "Batch onboarding — receive schedule, login and study material"].map((step, index) => (
                <article key={step} className="rounded-[16px] border border-[#E2E8F0] p-5"><span className="text-sm font-bold text-[#0E9F94]">0{index + 1}</span><p className="mt-2 font-semibold text-[#0B1F3A]">{step}</p></article>
              ))}
            </div>
          </div>
        </section>

        <section id="reviews" className="bg-[#F8FAFC] py-14 md:py-24">
          <div className="mx-auto max-w-[1200px] px-6">
            <p className="text-xs font-semibold uppercase tracking-[1.5px] text-[#0E9F94]">Learner Success Stories</p>
            <h2 className="mt-3 text-[26px] font-bold text-[#0B1F3A] md:text-[36px]">From Confused Graduate to Healthcare Operations Professional</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {[
                ["Ananya Sharma", "Trainee Billing Executive", "Bengaluru", "B.Com Graduate"],
                ["Vikramaditya Sengupta", "RCM Associate", "Kolkata", "Career Switcher"],
                ["Karthik Iyer", "Insurance Verification Analyst", "Mumbai", "Health Insurance Specialist"],
              ].map(([name, role, city, course]) => (
                <article key={name} className="rounded-[16px] border border-[#E2E8F0] bg-white p-6">
                  <div className="flex items-center gap-4"><div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E0F5F3] text-lg font-bold text-[#0E9F94]">{name.split(" ").map((part) => part[0]).join("")}</div><div><h3 className="font-bold text-[#0B1F3A]">{name}</h3><p className="text-sm text-[#64748B]">{role} · {city}</p></div></div>
                  <p className="mt-5 text-[15px] leading-6">“The structured process training helped me understand how hospital operations work and where I could contribute from my first role.”</p>
                  <p className="mt-4 text-xs font-semibold text-[#0E9F94]">{course}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="enquiry-form" className="bg-[#0B1F3A] py-14 md:py-24">
          <div className="mx-auto max-w-[620px] px-6">
            <div className="rounded-[16px] bg-white p-6 shadow-2xl md:p-10">
              <p className="text-xs font-semibold uppercase tracking-[1.5px] text-[#0E9F94]">Admissions Open · Next Batch [DATE]</p>
              <h2 className="mt-3 text-[30px] font-bold leading-[1.2] text-[#0B1F3A]">Check Your Eligibility & Get the Fee Structure</h2>
              <p className="mt-3 text-[15px] text-[#64748B]">Tell us a little about yourself and our academic counsellor will call you within 24 hours with the fee structure, batch dates and the right program for your background.</p>
              {error && <div className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{error}</div>}
              <form onSubmit={submitEnquiry} className="mt-6 space-y-5">
                <input type="text" name="fax_check_field" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
                <input type="hidden" name="cta_source" value="academy-page" />
                <label className="block text-sm font-semibold text-[#334155]">Full Name *
                  <input name="fullName" required minLength={3} pattern="[A-Za-z ]+" className="mt-2 w-full rounded-[8px] border border-[#CBD5E1] px-4 py-3 outline-none focus:border-[#0E9F94] focus:ring-2 focus:ring-[#0E9F94]/20" />
                </label>
                <label className="block text-sm font-semibold text-[#334155]">Phone Number (WhatsApp) *
                  <input name="phone" type="tel" inputMode="numeric" required pattern="[6-9][0-9]{9}" maxLength={10} placeholder="10-digit mobile number" className="mt-2 w-full rounded-[8px] border border-[#CBD5E1] px-4 py-3 outline-none focus:border-[#0E9F94] focus:ring-2 focus:ring-[#0E9F94]/20" />
                </label>
                <label className="block text-sm font-semibold text-[#334155]">Email Address *
                  <input name="email" type="email" required className="mt-2 w-full rounded-[8px] border border-[#CBD5E1] px-4 py-3 outline-none focus:border-[#0E9F94] focus:ring-2 focus:ring-[#0E9F94]/20" />
                </label>
                <label className="block text-sm font-semibold text-[#334155]">City *
                  <input name="city" required placeholder="Search or enter your city" className="mt-2 w-full rounded-[8px] border border-[#CBD5E1] px-4 py-3 outline-none focus:border-[#0E9F94] focus:ring-2 focus:ring-[#0E9F94]/20" />
                </label>
                <label className="block text-sm font-semibold text-[#334155]">Highest Qualification *
                  <select name="qualification" required value={qualification} onChange={(event) => setQualification(event.target.value)} className="mt-2 w-full rounded-[8px] border border-[#CBD5E1] px-4 py-3 outline-none focus:border-[#0E9F94]">
                    <option value="">Select qualification</option><option>12th Pass</option><option>Diploma</option><option>Pursuing Graduation</option><option>Graduate</option><option>Post Graduate</option>
                  </select>
                </label>
                {qualification === "12th Pass" && <p className="rounded-lg bg-[#FFF7ED] px-4 py-3 text-sm text-[#92400E]">This program is designed for graduates and final-year students. Our counsellor will advise on your eligibility.</p>}
                <label className="block text-sm font-semibold text-[#334155]">Current Status *
                  <select name="status" required className="mt-2 w-full rounded-[8px] border border-[#CBD5E1] px-4 py-3 outline-none focus:border-[#0E9F94]"><option value="">Select status</option><option>Student</option><option>Fresher</option><option>Working professional</option><option>Career switcher</option></select>
                </label>
                <label className="block text-sm font-semibold text-[#334155]">Program You Are Interested In *
                  <select name="program" required value={selectedProgram} onChange={(event) => setSelectedProgram(event.target.value)} className="mt-2 w-full rounded-[8px] border border-[#CBD5E1] px-4 py-3 outline-none focus:border-[#0E9F94]">
                    {["Hospital Billing Learning System", "Health Insurance Specialist", "Revenue Cycle Management Mastery", "Complete 3-in-1 Bundle", "Not sure, please advise"].map((option) => <option key={option}>{option}</option>)}
                  </select>
                </label>
                <fieldset><legend className="text-sm font-semibold text-[#334155]">When Do You Want to Start? *</legend><div className="mt-3 grid gap-2 sm:grid-cols-2">{["Immediately", "Within 1 month", "In 2–3 months", "Just exploring"].map((option) => <label key={option} className="flex items-center gap-2 text-sm"><input name="start" type="radio" value={option} required />{option}</label>)}</div></fieldset>
                <label className="flex items-start gap-3 rounded-lg bg-[#F8FAFC] p-4 text-sm"><input type="checkbox" checked={feeAcknowledged} onChange={(event) => setFeeAcknowledged(event.target.checked)} required className="mt-1" /><span>I understand this is a paid certification program and would like to receive the fee structure.</span></label>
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

        <section id="faqs" className="bg-[#F8FAFC] py-14 md:py-24">
          <div className="mx-auto max-w-[900px] px-6">
            <p className="text-xs font-semibold uppercase tracking-[1.5px] text-[#0E9F94]">Frequently Asked Questions</p>
            <h2 className="mt-3 text-[26px] font-bold text-[#0B1F3A] md:text-[36px]">Everything You Need to Know Before You Enquire</h2>
            <div className="mt-8 space-y-3">
              {faqs.map(([question, answer], index) => (
                <article key={question} className="overflow-hidden rounded-[12px] border border-[#E2E8F0] bg-white">
                  <button onClick={() => setOpenFaq(openFaq === index ? -1 : index)} className="flex w-full items-center justify-between px-5 py-4 text-left font-semibold text-[#0B1F3A]" aria-expanded={openFaq === index}>{question}<ChevronDown className={`h-5 w-5 transition ${openFaq === index ? "rotate-180" : ""}`} /></button>
                  {openFaq === index && <p className="border-t border-[#E2E8F0] px-5 py-4 text-[15px] leading-6">{answer}</p>}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[linear-gradient(135deg,#0B1F3A,#13335C)] py-16 text-center">
          <div className="mx-auto max-w-[800px] px-6">
            <h2 className="text-[30px] font-bold text-white md:text-[36px]">Ready to Build a Career in Healthcare Operations?</h2>
            <p className="mt-4 text-[#CBD5E1]">Next batch starts [DATE]. Seats are limited and allocated after a counselling call.</p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <button onClick={() => scrollTo("enquiry-form")} className="rounded-[10px] bg-[#F59E0B] px-8 py-4 font-bold text-[#0B1F3A]">Check Eligibility & Fees <ArrowRight className="inline h-5 w-5" /></button>
              <a href="https://wa.me/917075846102" className="rounded-[10px] bg-[#25D366] px-8 py-4 font-bold text-white">Chat With Us on WhatsApp</a>
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm text-[#CBD5E1]">{["3 Certifications", "Any Graduate Stream", "Live + Recorded", "Academic MoU Partner"].map((item) => <span key={item}>✓ {item}</span>)}</div>
          </div>
        </section>
      </main>

      <footer className="bg-[#0B1F3A] text-[#94A3B8]">
        <div className="mx-auto grid max-w-[1200px] gap-8 px-6 py-12 md:grid-cols-4">
          <div><Image src="/images/cowrin-logo.png" alt="COWRIN" width={160} height={40} className="h-9 w-auto bg-white px-2 rounded" /><p className="mt-4 text-sm">COWRIN Learning offers paid, career-focused certification programs in hospital billing, health insurance operations and revenue cycle management.</p></div>
          <div><h3 className="text-sm font-bold text-white">Programs</h3><div className="mt-4 space-y-2 text-sm">{programs.map((p) => <button key={p.title} onClick={() => chooseProgram(p.title)} className="block">{p.title}</button>)}</div></div>
          <div><h3 className="text-sm font-bold text-white">Quick Links</h3><div className="mt-4 space-y-2 text-sm">{navItems.map(([label, id]) => <button key={id} onClick={() => scrollTo(id)} className="block">{label}</button>)}</div></div>
          <div>
            <h3 className="text-sm font-bold text-white">Contact</h3>
            <div className="mt-4 space-y-2 text-sm">
              <p>Admissions: <a href="tel:+917075846102" className="text-white hover:text-[#31C3B7]">+91 70758 46102</a></p>
              <p>Email: <a href="mailto:hello@cowrin.com" className="break-all text-white hover:text-[#31C3B7]">hello@cowrin.com</a></p>
              <p>WhatsApp: <a href="https://wa.me/917075846102" className="text-white hover:text-[#31C3B7]">Chat with our team</a></p>
              <p>Office: K/33, Ram Purshotham Villa, 8-2-268, Rd. No. 2, Sagar Society, Srinagar Colony, Banjara Hills, Hyderabad, Telangana 500034</p>
              <p>Counselling: 9 AM–6 PM IST</p>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 px-6 py-5 text-center text-xs">COWRIN certificates are awarded upon successful completion. COWRIN does not guarantee employment. © 2026 COWRIN Learning.</div>
      </footer>

      {stickyVisible && (
        <div className="fixed inset-x-0 bottom-0 z-50 flex h-16 items-center justify-between border-t border-[#E2E8F0] bg-white px-4 shadow-[0_-4px_20px_rgba(11,31,58,.12)] sm:hidden">
          <div className="text-[13px] font-semibold text-[#0B1F3A]"><p>Next batch [DATE]</p><p className="text-[#64748B]">Limited seats</p></div>
          <button onClick={() => scrollTo("enquiry-form")} className="rounded-[10px] bg-[#F59E0B] px-5 py-3 text-sm font-bold text-[#0B1F3A]">Check Fees</button>
        </div>
      )}
    </div>
  );
}
