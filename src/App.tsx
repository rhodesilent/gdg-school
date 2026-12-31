/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FormEvent, useState } from 'react';
import { ArrowRight, BookOpen, Check, Landmark } from 'lucide-react';

import heroImage from './assets/images/noida_school_campus_hero_1798697381461.jpg';
import libraryImage from './assets/images/school_library_interior_1798697381502.jpg';

const ACADEMIC_STAGES = [
  {
    index: '01',
    title: 'Foundational Years',
    grades: 'Pre-Nursery – Grade II',
    summary:
      'Play-led literacy, numeracy, and sensory exploration in calm, sunlit studios designed for early learners.',
  },
  {
    index: '02',
    title: 'Middle & Secondary',
    grades: 'Grade III – Grade X',
    summary:
      'Structured CBSE curriculum balancing sciences, humanities, language fluency, and mentored project work.',
  },
  {
    index: '03',
    title: 'Senior Secondary',
    grades: 'Grade XI – Grade XII',
    summary:
      'Focused preparation across Science, Commerce, and Humanities streams with dedicated university counselling.',
  },
];

const CAMPUS_FACTS = [
  { label: 'Location', value: 'Sector 50, Noida 201301' },
  { label: 'Grades', value: 'Pre-Nursery – Grade XII' },
  { label: 'Office Hours', value: 'Mon–Sat, 08:30 – 14:30' },
  { label: 'Admissions', value: 'Session 2027–2028 Open' },
];

const ADMISSION_STEPS = [
  {
    step: '01',
    title: 'Campus Enquiry & Visit',
    detail:
      'Submit a brief enquiry or visit the Sector 50 campus between Monday and Saturday to tour classrooms, labs, and play areas.',
  },
  {
    step: '02',
    title: 'Registration & Interaction',
    detail:
      'Complete the application form with your child’s birth certificate and recent academic records, followed by an informal family meeting.',
  },
  {
    step: '03',
    title: 'Confirmation & Orientation',
    detail:
      'Selected families receive an offer letter with fee timelines, transport route options, and the pre-session orientation date.',
  },
];

const GRADE_OPTIONS = [
  'Pre-Nursery / Nursery',
  'KG – Grade II',
  'Grade III – Grade V',
  'Grade VI – Grade VIII',
  'Grade IX – Grade X',
  'Grade XI – Grade XII',
];

export default function App() {
  const [heroError, setHeroError] = useState(false);
  const [libraryError, setLibraryError] = useState(false);

  const [parentName, setParentName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [grade, setGrade] = useState(GRADE_OPTIONS[0]);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleJumpToAdmissions = () => {
    const section = document.getElementById('admissions');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmitEnquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = parentName.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName) {
      setFormError('Please enter the parent or guardian name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (trimmedPhone.replace(/\D/g, '').length < 10) {
      setFormError('Please enter a valid 10-digit phone number.');
      return;
    }

    setFormError(null);
    setSubmitted(true);
  };

  const handleResetForm = () => {
    setParentName('');
    setEmail('');
    setPhone('');
    setGrade(GRADE_OPTIONS[0]);
    setFormError(null);
    setSubmitted(false);
  };

  return (
    <div id="top" className="min-h-screen bg-canvas text-ink">
      {/* Header: strict 3-zone single-row contract */}
      <header className="sticky top-0 z-30 border-b border-hairline bg-canvas/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 md:px-10">
          <a
            href="#top"
            className="font-serif text-xl font-semibold tracking-tight text-ink whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            GDG School
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-muted"
          >
            <a
              href="#campus"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-ink hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              Campus
            </a>
            <a
              href="#academics"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-ink hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              Academics
            </a>
            <a
              href="#admissions"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-ink hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              Admissions
            </a>
            <a
              href="#contact"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-ink hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              Contact
            </a>
          </nav>

          <button
            type="button"
            onClick={handleJumpToAdmissions}
            className="shrink-0 whitespace-nowrap rounded-sm bg-accent px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent min-h-[40px] cursor-pointer"
          >
            Schedule Visit
          </button>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section id="campus" className="mx-auto max-w-6xl px-6 pt-16 pb-12 md:px-10 md:pt-24 md:pb-16">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-wide text-muted">
              <span>Sector 50, Noida</span>
              <span aria-hidden="true" className="mx-2 text-hairline">·</span>
              <span>CBSE Affiliated</span>
              <span aria-hidden="true" className="mx-2 text-hairline">·</span>
              <span>Pre-Nursery – XII</span>
            </p>

            <h1 className="mt-5 font-serif text-[clamp(2.25rem,4.4vw,3.75rem)] font-medium leading-[1.1] tracking-tight text-ink [text-wrap:balance]">
              Calm, rigorous schooling in the heart of Noida.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
              A co-educational day school focused on strong academic foundations, thoughtful
              mentorship, and generous space for reading, science, and sport.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={handleJumpToAdmissions}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-sm bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent min-h-[44px] cursor-pointer"
              >
                <span>Admissions 2027–2028</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#academics"
                className="whitespace-nowrap shrink-0 text-sm font-medium text-ink underline decoration-hairline underline-offset-4 transition-colors hover:decoration-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                Explore academics
              </a>
            </div>
          </div>

          <figure className="mt-14 md:mt-16">
            <div className="aspect-[16/9] w-full overflow-hidden rounded-sm bg-surface border border-hairline">
              {!heroError ? (
                <img
                  src={heroImage}
                  alt="Architectural view of the Noida school campus exterior with sandstone facade and green lawn"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-surface text-muted">
                  <Landmark className="h-8 w-8 stroke-[1.5]" aria-hidden="true" />
                  <p className="text-sm">Sector 50 Campus — Main Academic Block</p>
                </div>
              )}
            </div>
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
              <span className="font-serif italic">
                Fig. 01 — Main academic block, Sector 50 campus courtyard
              </span>
              <span className="tabular-nums">Noida · Uttar Pradesh</span>
            </figcaption>
          </figure>
        </section>

        {/* Operational Utility Strip */}
        <section aria-label="Campus quick facts" className="border-y border-hairline bg-surface/60">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-6 py-8 sm:grid-cols-2 lg:grid-cols-4 md:px-10">
            {CAMPUS_FACTS.map((fact) => (
              <div key={fact.label} className="space-y-1">
                <p className="text-xs font-medium text-muted">{fact.label}</p>
                <p className="text-sm font-medium text-ink tabular-nums">{fact.value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Academics Section */}
        <section id="academics" className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-24">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="flex flex-col lg:col-span-5">
              <div className="aspect-[4/3] w-full flex-1 overflow-hidden rounded-sm border border-hairline bg-surface">
                {!libraryError ? (
                  <img
                    src={libraryImage}
                    alt="Sunlit school library reading hall with pale oak tables and floor-to-ceiling windows"
                    referrerPolicy="no-referrer"
                    onError={() => setLibraryError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-surface text-muted">
                    <BookOpen className="h-8 w-8 stroke-[1.5]" aria-hidden="true" />
                    <p className="text-sm">Campus Reading Hall & Library</p>
                  </div>
                )}
              </div>
              <p className="mt-3 font-serif text-xs italic text-muted">
                Fig. 02 — Reading hall and resource library, east wing
              </p>
            </div>

            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p className="text-xs font-medium text-muted">Academic Structure</p>
                <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink md:text-4xl [text-wrap:balance]">
                  Three stages built around quiet rigour.
                </h2>
              </div>

              <div className="mt-10 divide-y divide-hairline border-y border-hairline">
                {ACADEMIC_STAGES.map((stage) => (
                  <article
                    key={stage.index}
                    className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:gap-6"
                  >
                    <div className="sm:col-span-4">
                      <p className="text-xs font-medium text-muted tabular-nums">
                        {stage.index}. {stage.grades}
                      </p>
                      <h3 className="mt-1 text-base font-semibold text-ink">{stage.title}</h3>
                    </div>
                    <p className="text-sm leading-relaxed text-muted sm:col-span-8">
                      {stage.summary}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Admissions Section */}
        <section id="admissions" className="border-t border-hairline bg-surface/50">
          <div className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-24">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-6">
                <p className="text-xs font-medium text-muted">Admissions · 2027–2028</p>
                <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink md:text-4xl [text-wrap:balance]">
                  A straightforward path to joining the campus.
                </h2>
                <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
                  Applications are open for Pre-Nursery through Grade XI for the 2027–2028 academic
                  session. We welcome families for morning campus visits throughout the week.
                </p>

                <div className="mt-10 divide-y divide-hairline border-y border-hairline">
                  {ADMISSION_STEPS.map((item) => (
                    <div key={item.step} className="grid grid-cols-12 gap-4 py-5">
                      <span className="col-span-2 text-xs font-medium text-muted tabular-nums">
                        {item.step}.
                      </span>
                      <div className="col-span-10 space-y-1">
                        <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
                        <p className="text-sm leading-relaxed text-muted">{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-sm border border-hairline bg-canvas p-6 md:p-8">
                  {submitted ? (
                    <div className="flex flex-col items-start gap-4 py-8">
                      <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-surface text-accent">
                        <Check className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-serif text-2xl font-medium text-ink">
                          Enquiry received
                        </h3>
                        <p className="text-sm leading-relaxed text-muted">
                          Thank you, {parentName}. Our admissions office will reach out regarding{' '}
                          {grade} within two working days.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleResetForm}
                        className="mt-2 whitespace-nowrap rounded-sm border border-hairline px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent min-h-[40px] cursor-pointer"
                      >
                        Submit another enquiry
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmitEnquiry} noValidate className="space-y-5">
                      <div>
                        <h3 className="font-serif text-2xl font-medium text-ink">
                          Request a campus visit
                        </h3>
                        <p className="mt-1 text-sm text-muted">
                          Leave your details and our office will confirm a convenient slot.
                        </p>
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="parent-name"
                          className="block text-xs font-medium text-ink"
                        >
                          Parent or Guardian Name
                        </label>
                        <input
                          id="parent-name"
                          type="text"
                          value={parentName}
                          onChange={(e) => setParentName(e.target.value)}
                          placeholder="e.g. Ananya Sharma"
                          className="w-full rounded-sm border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none min-h-[44px]"
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="space-y-1.5">
                          <label htmlFor="parent-email" className="block text-xs font-medium text-ink">
                            Email Address
                          </label>
                          <input
                            id="parent-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="name@example.com"
                            className="w-full rounded-sm border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none min-h-[44px]"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label htmlFor="parent-phone" className="block text-xs font-medium text-ink">
                            Phone Number
                          </label>
                          <input
                            id="parent-phone"
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+91 98100 00000"
                            className="w-full rounded-sm border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink tabular-nums placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none min-h-[44px]"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="student-grade" className="block text-xs font-medium text-ink">
                          Grade Seeking Admission
                        </label>
                        <select
                          id="student-grade"
                          value={grade}
                          onChange={(e) => setGrade(e.target.value)}
                          className="w-full rounded-sm border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink transition-colors focus:border-accent focus:outline-none min-h-[44px]"
                        >
                          {GRADE_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>

                      {formError ? (
                        <p role="alert" className="text-xs font-medium text-red-700">
                          {formError}
                        </p>
                      ) : null}

                      <button
                        type="submit"
                        className="w-full rounded-sm bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent min-h-[44px] cursor-pointer"
                      >
                        Request Visit Slot
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Contact & Quiet Footer */}
      <footer id="contact" className="border-t border-hairline bg-canvas">
        <div className="mx-auto max-w-6xl px-6 py-16 md:px-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-serif text-lg font-semibold text-ink">GDG School</p>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
                Co-educational CBSE day school in Sector 50, Noida.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:col-span-7">
              <div className="space-y-1.5 text-sm">
                <p className="text-xs font-medium text-muted">Campus Address</p>
                <p className="text-ink">Plot B-12, Sector 50</p>
                <p className="text-muted tabular-nums">Noida, Uttar Pradesh 201301</p>
              </div>

              <div className="space-y-1.5 text-sm">
                <p className="text-xs font-medium text-muted">Admissions Desk</p>
                <p className="text-ink tabular-nums">+91 120 400 0000</p>
                <p className="text-muted">admissions@gdgschool.edu.in</p>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-3 border-t border-hairline pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
            <p className="tabular-nums">© 2027 GDG School, Noida.</p>
            <p>Mon–Sat · 08:30 – 14:30</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
