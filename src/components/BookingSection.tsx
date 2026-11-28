import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import type { ServiceOption } from '../data/servicesData';

interface BookingSectionProps {
  selectedService: ServiceOption;
  prefilledDetails: string;
}

interface FormState {
  name: string;
  phone: string;
  email: string;
  serviceType: ServiceOption;
  environment: 'Home / Residential' | 'Small Business / Office';
  urgency: 'Standard (1-2 Business Days)' | 'Same-Day / Network Down';
  details: string;
}

interface SubmittedTicket {
  ticketId: string;
  name: string;
  serviceType: ServiceOption;
  urgency: string;
}

export function BookingSection({
  selectedService,
  prefilledDetails,
}: BookingSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    serviceType: selectedService,
    environment: 'Small Business / Office',
    urgency: 'Standard (1-2 Business Days)',
    details: prefilledDetails,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState<SubmittedTicket | null>(null);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      serviceType: selectedService,
      details: prefilledDetails || prev.details,
    }));
    setSubmitted(null);
  }, [selectedService, prefilledDetails]);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }

    const phoneDigits = form.phone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      nextErrors.phone = 'Enter a valid 10-digit phone number.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }

    if (form.details.trim().length < 10) {
      nextErrors.details = 'Please describe the issue or installation scope (at least 10 characters).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) return;

    const ticketNumber = Math.floor(1000 + Math.random() * 9000);
    setSubmitted({
      ticketId: `ZSOL-${ticketNumber}`,
      name: form.name.trim(),
      serviceType: form.serviceType,
      urgency: form.urgency,
    });
  };

  const handleReset = () => {
    setSubmitted(null);
    setErrors({});
    setForm({
      name: '',
      phone: '',
      email: '',
      serviceType: selectedService,
      environment: 'Small Business / Office',
      urgency: 'Standard (1-2 Business Days)',
      details: '',
    });
  };

  return (
    <section id="book" className="border-t border-slate-200 bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-sky-700">
            Schedule &amp; Quotes · Mon–Sat 8:00 AM – 8:00 PM
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl [text-wrap:balance]">
            Book a Technician or Request a Cabling Quote
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Tell us what needs repair or installation. We review every ticket directly and respond within 15 minutes during service hours.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8 space-y-6">
              <div>
                <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-900">
                  <Phone className="h-4 w-4 text-sky-700 shrink-0" />
                  <span>Direct Dispatch Line</span>
                </div>
                <p className="mt-1.5 text-base font-medium text-slate-900 tabular-nums">
                  <a href="tel:+15419994927" className="hover:text-sky-700 transition-colors">
                    541-999-4927
                  </a>
                </p>
                <p className="mt-0.5 text-sm text-slate-600">
                  Same-day emergency network outage dispatch available
                </p>
              </div>

              <div className="border-t border-slate-200 pt-5">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-900">
                  <Mail className="h-4 w-4 text-sky-700 shrink-0" />
                  <span>Website &amp; Support Email</span>
                </div>
                <p className="mt-1.5 text-base font-medium text-slate-900">
                  <a
                    href="https://www.itbyzsolutions.com"
                    className="hover:text-sky-700 transition-colors"
                  >
                    www.itbyzsolutions.com
                  </a>
                </p>
                <p className="mt-1 text-sm text-slate-700">
                  <a
                    href="mailto:support@itbyzsolutions.com"
                    className="hover:text-sky-700 transition-colors"
                  >
                    support@itbyzsolutions.com
                  </a>
                </p>
                <p className="mt-0.5 text-sm text-slate-600">
                  Send office layouts, rack photos, or cabling drop counts
                </p>
              </div>

              <div className="border-t border-slate-200 pt-5">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-900">
                  <MapPin className="h-4 w-4 text-sky-700 shrink-0" />
                  <span>Location &amp; Service Area</span>
                </div>
                <p className="mt-1.5 text-base font-medium text-slate-900">
                  Florence, Oregon
                </p>
                <p className="mt-1 text-sm text-slate-700 leading-relaxed">
                  On-site residential and commercial dispatch in Florence, Oregon and surrounding coastal communities. Encrypted remote computer &amp; router support available nationwide.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-8">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-xs font-medium text-emerald-800 tabular-nums">
                      Ticket Reference · {submitted.ticketId}
                    </p>
                    <h3 className="mt-1 text-xl font-bold text-slate-900">
                      Service Request Received
                    </h3>
                    <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                      Thank you, <span className="font-semibold">{submitted.name}</span>. Your{' '}
                      <span className="font-semibold">{submitted.serviceType}</span> request ({submitted.urgency}) has been logged with IT by Z Solutions LLC. A technician will reach out shortly to confirm arrival or remote connection timing.
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-5 inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                    >
                      Submit Another Request
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Jordan Taylor"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs font-medium text-rose-700">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="541-555-0199"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs font-medium text-rose-700">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-email"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs font-medium text-rose-700">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Service Needed
                    </label>
                    <select
                      id="booking-service"
                      value={form.serviceType}
                      onChange={(e) =>
                        setForm({ ...form, serviceType: e.target.value as ServiceOption })
                      }
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20"
                    >
                      <option value="Network Repair">Network &amp; Wi-Fi Repair</option>
                      <option value="Network Installation">Network Installation &amp; Cabling</option>
                      <option value="On-Site Support">On-Site Computer Support</option>
                      <option value="Remote Support">Remote Support Session</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-environment"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Environment
                    </label>
                    <select
                      id="booking-environment"
                      value={form.environment}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          environment: e.target.value as FormState['environment'],
                        })
                      }
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20"
                    >
                      <option value="Home / Residential">Home / Residential</option>
                      <option value="Small Business / Office">Small Business / Office</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-urgency"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Urgency
                    </label>
                    <select
                      id="booking-urgency"
                      value={form.urgency}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          urgency: e.target.value as FormState['urgency'],
                        })
                      }
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20"
                    >
                      <option value="Standard (1-2 Business Days)">Standard (1–2 Business Days)</option>
                      <option value="Same-Day / Network Down">Same-Day / Network Down</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-details"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    Describe the Issue or Installation Scope
                  </label>
                  <textarea
                    id="booking-details"
                    rows={4}
                    value={form.details}
                    onChange={(e) => setForm({ ...form, details: e.target.value })}
                    placeholder="Example: Second-floor office Wi-Fi drops during video calls, or we need 6 Cat6 drops and a PoE switch mounted..."
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20"
                  />
                  {errors.details && (
                    <p className="mt-1 text-xs font-medium text-rose-700">{errors.details}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full sm:w-auto items-center justify-center rounded-lg bg-sky-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 whitespace-nowrap"
                >
                  Submit Service Request
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
