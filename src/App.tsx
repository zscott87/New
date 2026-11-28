import { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Menu,
  Monitor,
  Wrench,
  X,
} from 'lucide-react';
import {
  CAPABILITIES,
  CASE_OUTCOMES,
  FAQ_ENTRIES,
  HERO_IMAGE,
  PRICING_TIERS,
  SYMPTOM_TRIAGE,
  type ServiceOption,
} from './data/servicesData';
import { ResilientImage } from './components/ResilientImage';
import { RemoteSessionModal } from './components/RemoteSessionModal';
import { BookingSection } from './components/BookingSection';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [supportMode, setSupportMode] = useState<'onsite' | 'remote'>('onsite');
  const [selectedSymptomId, setSelectedSymptomId] = useState<string>(SYMPTOM_TRIAGE[0].id);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [remoteModalOpen, setRemoteModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceOption>('Network Repair');
  const [prefilledDetails, setPrefilledDetails] = useState('');

  const activeSymptom =
    SYMPTOM_TRIAGE.find((item) => item.id === selectedSymptomId) ?? SYMPTOM_TRIAGE[0];

  const scrollToBooking = (service?: ServiceOption, details?: string) => {
    if (service) setSelectedService(service);
    if (details !== undefined) setPrefilledDetails(details);
    setMobileMenuOpen(false);
    const el = document.getElementById('book');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSymptomSelect = (symptomId: string) => {
    setSelectedSymptomId(symptomId);
    const match = SYMPTOM_TRIAGE.find((item) => item.id === symptomId);
    if (match) {
      setSupportMode(match.recommendedMode);
    }
  };

  const handleRemoteCallback = (code: string) => {
    setRemoteModalOpen(false);
    scrollToBooking(
      'Remote Support',
      `Requesting a remote support callback. Generated one-time session code: ${code}. Issue description: `
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Bar: Strict 3-zone, 1-row contract */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
          <a
            href="#top"
            className="text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            IT by Z Solutions LLC
          </a>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            <a
              href="#services"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Services
            </a>
            <a
              href="#support-modes"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Support Modes
            </a>
            <a
              href="#pricing"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Pricing
            </a>
            <a
              href="#book"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Book Service
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollToBooking()}
              className="hidden md:inline-flex items-center justify-center rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 whitespace-nowrap shrink-0"
            >
              Schedule Visit
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-6 py-4 md:hidden">
            <nav aria-label="Mobile" className="flex flex-col space-y-3 text-sm font-medium text-slate-700">
              <a
                href="#services"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-slate-900"
              >
                Services
              </a>
              <a
                href="#support-modes"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-slate-900"
              >
                Support Modes
              </a>
              <a
                href="#pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-slate-900"
              >
                Pricing
              </a>
              <a
                href="#book"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-slate-900"
              >
                Book Service
              </a>
              <button
                type="button"
                onClick={() => scrollToBooking()}
                className="mt-2 inline-flex w-full items-center justify-center rounded-lg bg-sky-600 px-4 py-3 text-sm font-semibold text-white"
              >
                Schedule Visit
              </button>
            </nav>
          </div>
        )}
      </header>

      <main id="top">
        {/* Hero Section */}
        <section className="bg-white border-b border-slate-200">
          <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-sm font-medium text-sky-700">
                  Network Repair &amp; Installation · On-Site &amp; Remote Support
                </p>
                <h1 className="mt-3 max-w-2xl text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold leading-[1.08] tracking-tight text-slate-900 [text-wrap:balance]">
                  Reliable Network Repair, Cat6 Cabling &amp; Computer Support
                </h1>
                <p className="mt-5 max-w-xl text-base sm:text-lg text-slate-600 leading-relaxed">
                  Whether your office Wi-Fi keeps dropping, you need clean Cat6 drops and ceiling access points installed, or a workstation needs fast troubleshooting—IT by Z Solutions LLC resolves it on-site at your door or remotely in minutes.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => scrollToBooking('Network Repair')}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-sky-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 whitespace-nowrap shrink-0"
                  >
                    <span>Schedule On-Site Service</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setRemoteModalOpen(true)}
                    className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 whitespace-nowrap shrink-0"
                  >
                    Start Remote Session
                  </button>
                </div>

                <p className="mt-6 text-xs sm:text-sm text-slate-500">
                  Serving Florence, Oregon &amp; surrounding communities · Direct line{' '}
                  <a
                    href="tel:+15419994927"
                    className="font-semibold text-slate-700 hover:text-sky-700 tabular-nums"
                  >
                    541-999-4927
                  </a>
                </p>
              </div>

              <div className="lg:col-span-6 flex">
                <div className="relative w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                  <ResilientImage
                    src={HERO_IMAGE}
                    alt="Cleanly organized wall-mounted commercial network rack with blue Cat6 patch cables and PoE switches installed by IT by Z Solutions LLC"
                    fallbackTitle="Structured Network Rack & PoE Cabling"
                    className="h-64 w-full object-cover sm:h-80 lg:h-full"
                  />
                  <div className="border-t border-slate-200 bg-white px-5 py-3.5 lg:absolute lg:inset-x-0 lg:bottom-0 lg:border-t lg:border-white/20 lg:bg-slate-950/75 lg:backdrop-blur-sm">
                    <p className="text-xs sm:text-sm font-medium text-slate-800 lg:text-white">
                      Labeled Cat6 patch panels, PoE switching &amp; clean rack builds tested to full gigabit speed.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-width 4-column proof/guarantee strip */}
            <div className="mt-12 grid grid-cols-2 gap-6 border-t border-slate-200 pt-8 lg:grid-cols-4">
              <div>
                <p className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                  &lt; 15 Min
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Average encrypted remote connect time
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-slate-900">
                  Same-Day
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Local on-site outage &amp; hardware dispatch
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                  Cat6 / 10G
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Terminated, labeled &amp; digitally qualified drops
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-slate-900">
                  Upfront Rates
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Clear quotes approved before work begins
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Capabilities Bento Grid */}
        <section id="services" className="py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-sky-700">
                Core Capabilities · Residential &amp; Commercial
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl [text-wrap:balance]">
                Network Infrastructure &amp; Computer Repair Built to Last
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                From fixing intermittent Wi-Fi dropouts to wiring multi-office Ethernet runs and tuning workstations, we handle every layer cleanly without temporary shortcuts.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
              {CAPABILITIES.map((cap) => {
                const colSpan =
                  cap.span === 'wide' ? 'lg:col-span-7' : 'lg:col-span-5';

                return (
                  <article
                    key={cap.number}
                    className={`${colSpan} flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white`}
                  >
                    {cap.image && (
                      <div className="aspect-[16/9] w-full overflow-hidden border-b border-slate-200 bg-slate-100">
                        <ResilientImage
                          src={cap.image}
                          alt={cap.imageAlt ?? cap.title}
                          fallbackTitle={cap.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}

                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                      <div>
                        <p className="text-xs font-medium text-slate-500">
                          <span className="font-mono text-sky-700 tabular-nums">{cap.number}</span>
                          <span aria-hidden="true"> · </span>
                          <span>{cap.category}</span>
                        </p>
                        <h3 className="mt-2 text-xl font-bold tracking-tight text-slate-900">
                          {cap.title}
                        </h3>
                        <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                          {cap.summary}
                        </p>

                        <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5">
                          {cap.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-slate-700"
                            >
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 pt-2">
                        <button
                          type="button"
                          onClick={() =>
                            cap.serviceOption === 'Remote Support'
                              ? setRemoteModalOpen(true)
                              : scrollToBooking(cap.serviceOption)
                          }
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-800 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                        >
                          <span>
                            {cap.serviceOption === 'Remote Support'
                              ? 'Start remote support session'
                              : `Request ${cap.serviceOption.toLowerCase()}`}
                          </span>
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Adjacent Proof / Project Outcomes */}
            <div className="mt-12 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-slate-200 pb-6">
                <div>
                  <p className="text-xs font-medium text-sky-700">
                    Recent Field Outcomes
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-slate-900">
                    Verified Results Across Local Homes &amp; Businesses
                  </h3>
                </div>
                <p className="text-sm text-slate-500">
                  Measured post-installation &amp; remediation performance
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-3">
                {CASE_OUTCOMES.map((outcome) => (
                  <div key={outcome.clientType} className="space-y-2">
                    <p className="font-display text-3xl font-extrabold tracking-tight text-slate-900 tabular-nums">
                      {outcome.metric}
                    </p>
                    <p className="text-xs font-semibold text-sky-700">
                      {outcome.metricLabel}
                    </p>
                    <p className="pt-1 text-sm font-semibold text-slate-900">
                      {outcome.clientType}
                    </p>
                    <p className="text-xs text-slate-500">{outcome.locationContext}</p>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {outcome.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* On-Site vs Remote Support Modes + Interactive Triage */}
        <section id="support-modes" className="border-y border-slate-200 bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-sky-700">
                  On-Site Dispatch &amp; Encrypted Remote Help
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl [text-wrap:balance]">
                  Choose the Right Support Mode for Your Issue
                </h2>
                <p className="mt-3 text-base text-slate-600 leading-relaxed">
                  Compare physical technician visits against live remote screen-share sessions, or pick your symptom below for an instant recommendation.
                </p>
              </div>

              {/* Segmented Filter Control */}
              <div
                role="tablist"
                aria-label="Support mode selector"
                className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1 self-start shrink-0"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={supportMode === 'onsite'}
                  onClick={() => setSupportMode('onsite')}
                  className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    supportMode === 'onsite'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Wrench className="h-4 w-4" />
                  <span>On-Site Dispatch</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={supportMode === 'remote'}
                  onClick={() => setSupportMode('remote')}
                  className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    supportMode === 'remote'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Monitor className="h-4 w-4" />
                  <span>Remote Screen-Share</span>
                </button>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
              {/* Active Support Mode Details */}
              <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8 flex flex-col justify-between">
                {supportMode === 'onsite' ? (
                  <div>
                    <p className="text-xs font-medium text-sky-700">
                      Local Technician Dispatch · Same-Day &amp; Scheduled
                    </p>
                    <h3 className="mt-2 text-2xl font-bold text-slate-900">
                      On-Site Network &amp; Hardware Support
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                      Required when physical cabling, dead modems/routers, hardware component swaps, or multi-room Wi-Fi surveys prevent remote access—or when you want clean structured wiring installed properly the first time.
                    </p>

                    <ul className="mt-6 space-y-3">
                      <li className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                        <span>Complete internet outages, damaged wall jacks, and faulty ISP handoffs</span>
                      </li>
                      <li className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                        <span>Cat6/Cat6a cable drops, patch panels, PoE switches, and ceiling Wi-Fi access points</span>
                      </li>
                      <li className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                        <span>Workstations that fail to power on, failed NVMe SSDs, RAM upgrades, and NAS installs</span>
                      </li>
                      <li className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                        <span>Evening and weekend office cutovers to avoid daytime staff downtime</span>
                      </li>
                    </ul>
                  </div>
                ) : (
                  <div>
                    <p className="text-xs font-medium text-sky-700">
                      Nationwide Online Support · Connects in &lt; 15 Minutes
                    </p>
                    <h3 className="mt-2 text-2xl font-bold text-slate-900">
                      Encrypted Remote Screen-Share Support
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                      As long as your Windows PC or Mac powers on and has an internet connection, our technicians securely connect using a one-time session code while you watch every step live.
                    </p>

                    <ul className="mt-6 space-y-3">
                      <li className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                        <span>Slow computers, malware/adware removal, and browser-hijack cleanup</span>
                      </li>
                      <li className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                        <span>Microsoft 365, Google Workspace, Outlook sync, and VPN troubleshooting</span>
                      </li>
                      <li className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                        <span>Router firewall rules, port forwarding, DNS tuning, and network printer drivers</span>
                      </li>
                      <li className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                        <span>Zero unattended background access—one click ends the session permanently</span>
                      </li>
                    </ul>
                  </div>
                )}

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
                  <div className="text-xs sm:text-sm text-slate-600">
                    {supportMode === 'onsite'
                      ? 'Arrival window: Same-day or scheduled 2-hour window'
                      : 'Security: 256-bit TLS encrypted · No persistent agent'}
                  </div>
                  {supportMode === 'onsite' ? (
                    <button
                      type="button"
                      onClick={() => scrollToBooking('On-Site Support')}
                      className="inline-flex items-center justify-center rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-700 whitespace-nowrap"
                    >
                      Book On-Site Visit
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setRemoteModalOpen(true)}
                      className="inline-flex items-center justify-center rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-700 whitespace-nowrap"
                    >
                      Start Remote Session
                    </button>
                  )}
                </div>
              </div>

              {/* Interactive Symptom Quick-Triage */}
              <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Not sure which you need?
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Select what you are experiencing for a direct recommendation:
                  </p>

                  <div className="mt-5 space-y-2.5">
                    {SYMPTOM_TRIAGE.map((symptom) => {
                      const isSelected = symptom.id === selectedSymptomId;
                      return (
                        <button
                          key={symptom.id}
                          type="button"
                          onClick={() => handleSymptomSelect(symptom.id)}
                          className={`w-full text-left rounded-lg border px-4 py-3 text-sm font-medium transition-colors ${
                            isSelected
                              ? 'border-sky-600 bg-sky-50 text-sky-950'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          {symptom.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-semibold text-sky-700">
                    {activeSymptom.recommendationTitle}
                  </p>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {activeSymptom.explanation}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      activeSymptom.recommendedMode === 'remote'
                        ? setRemoteModalOpen(true)
                        : scrollToBooking(
                            activeSymptom.serviceOption,
                            `Symptom reported: ${activeSymptom.label}. `
                          )
                    }
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-800"
                  >
                    <span>
                      {activeSymptom.recommendedMode === 'remote'
                        ? 'Launch remote session code'
                        : 'Pre-fill service request'}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Transparent Pricing */}
        <section id="pricing" className="py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-sky-700">
                Upfront Rates · No Hidden Dispatch Fees
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl [text-wrap:balance]">
                Clear Service Rates Before Any Work Begins
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Straightforward flat-rate remote support, transparent hourly on-site diagnostics, and custom quotes for multi-drop network installations.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3 items-stretch">
              {PRICING_TIERS.map((tier) => (
                <div
                  key={tier.id}
                  className={`flex flex-col justify-between rounded-xl bg-white p-6 sm:p-8 ${
                    tier.featured
                      ? 'border-2 border-sky-600'
                      : 'border border-slate-200'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg font-bold text-slate-900">
                        {tier.name}
                      </h3>
                      {tier.featured && (
                        <span className="text-xs font-semibold text-sky-700">
                          Most Popular
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-sm text-slate-600">{tier.subtitle}</p>

                    <div className="mt-6 flex items-baseline gap-2 border-b border-slate-100 pb-6">
                      <span className="font-display text-4xl font-extrabold tracking-tight text-slate-900 tabular-nums">
                        {tier.price}
                      </span>
                      <span className="text-sm text-slate-500">/ {tier.unit}</span>
                    </div>

                    <ul className="mt-6 space-y-3">
                      {tier.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm text-slate-700"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={() =>
                        tier.action === 'remote-modal'
                          ? setRemoteModalOpen(true)
                          : scrollToBooking(tier.serviceOption)
                      }
                      className={`inline-flex w-full items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold transition-colors whitespace-nowrap ${
                        tier.featured
                          ? 'bg-sky-600 text-white hover:bg-sky-700'
                          : 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
                      }`}
                    >
                      {tier.ctaLabel}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-t border-slate-200 bg-slate-50 py-20 lg:py-24">
          <div className="mx-auto max-w-4xl px-6">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-sky-700">
                Common Questions
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="mt-10 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
              {FAQ_ENTRIES.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-base font-semibold text-slate-900 hover:bg-slate-50/70 transition-colors"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Interactive Lead Capture / Booking */}
        <BookingSection
          selectedService={selectedService}
          prefilledDetails={prefilledDetails}
        />
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-slate-50 py-12">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-base font-bold text-slate-900">
              IT by Z Solutions LLC
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Florence, Oregon ·{' '}
              <a href="tel:+15419994927" className="hover:text-sky-700 tabular-nums">
                541-999-4927
              </a>{' '}
              ·{' '}
              <a
                href="https://www.itbyzsolutions.com"
                className="hover:text-sky-700"
              >
                www.itbyzsolutions.com
              </a>
            </p>
            <p className="mt-2 text-xs text-slate-500">
              &copy; {new Date().getFullYear()} IT by Z Solutions LLC. All rights reserved.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-6 text-sm text-slate-600">
            <a href="#services" className="hover:text-slate-900 transition-colors">
              Services
            </a>
            <a href="#support-modes" className="hover:text-slate-900 transition-colors">
              On-Site &amp; Remote
            </a>
            <a href="#pricing" className="hover:text-slate-900 transition-colors">
              Pricing
            </a>
            <a href="#book" className="hover:text-slate-900 transition-colors">
              Book Service
            </a>
          </nav>
        </div>
      </footer>

      <RemoteSessionModal
        isOpen={remoteModalOpen}
        onClose={() => setRemoteModalOpen(false)}
        onRequestCallback={handleRemoteCallback}
      />
    </div>
  );
}
