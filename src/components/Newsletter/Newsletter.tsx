import { useState, type FormEvent } from 'react';
import { Mail, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';
import { validateNewsletterEmail } from '../../utils/validation';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateNewsletterEmail(email);

    if (!validation.valid) {
      setStatus('error');
      setFeedback(validation.error ?? 'Please enter a valid email address.');
      return;
    }

    setStatus('success');
    setFeedback(
      `Thank you. ${email.trim()} has been added to Channeliam briefings.`
    );
  };

  return (
    <section
      id="newsletter"
      aria-labelledby="newsletter-heading"
      className="scroll-mt-14 bg-white pb-10 sm:pb-12 pt-4"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-gradient-to-r from-[#D71920] via-[#B4131B] to-[#6B0B17] px-6 py-7 sm:px-10 sm:py-8 text-white shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left Mail Icon + Copy */}
            <div className="lg:col-span-6 flex items-start sm:items-center gap-4">
              <div
                className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-white/10"
                aria-hidden="true"
              >
                <Mail className="h-6 w-6 text-white" strokeWidth={1.75} />
              </div>
              <div>
                <h2
                  id="newsletter-heading"
                  className="font-sans text-xl sm:text-2xl font-bold text-white leading-tight"
                >
                  Stay Ahead with Channeliam
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-white/85">
                  Get the latest business news, insights, events and special
                  stories in your inbox.
                </p>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-6">
              {status === 'success' ? (
                <div
                  role="status"
                  className="rounded-xl border border-white/25 bg-white/15 px-4 py-3.5 text-white backdrop-blur-xs"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="h-5 w-5 text-white shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="flex-1">
                      <p className="text-sm font-bold">
                        Subscription Confirmed
                      </p>
                      <p className="mt-0.5 text-xs text-white/90">{feedback}</p>
                      <button
                        type="button"
                        onClick={() => {
                          setEmail('');
                          setStatus('idle');
                          setFeedback('');
                        }}
                        className="mt-2 text-xs font-semibold underline text-white hover:text-white/80 cursor-pointer"
                      >
                        Subscribe another address
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-2"
                  aria-label="Channeliam newsletter subscription"
                >
                  <label htmlFor="newsletter-email-input" className="sr-only">
                    Email Address
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <div className="relative flex-1">
                      <Mail
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400"
                        aria-hidden="true"
                      />
                      <input
                        id="newsletter-email-input"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (status === 'error') {
                            setStatus('idle');
                            setFeedback('');
                          }
                        }}
                        placeholder="Enter your email address"
                        aria-invalid={status === 'error'}
                        aria-describedby={
                          status === 'error' ? 'newsletter-error' : undefined
                        }
                        className={`w-full h-11 rounded-xl bg-white pl-10 pr-4 text-sm text-[#111111] placeholder:text-neutral-500 focus:outline-none ${
                          status === 'error'
                            ? 'ring-2 ring-amber-300'
                            : 'focus:ring-2 focus:ring-white/60'
                        }`}
                      />
                    </div>
                    <button
                      type="submit"
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#D71920] border border-white/30 px-6 text-sm font-semibold text-white hover:bg-[#9E0F14] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
                    >
                      <span>Subscribe</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>

                  {status === 'error' && (
                    <p
                      id="newsletter-error"
                      role="alert"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-200"
                    >
                      <AlertCircle
                        className="h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{feedback}</span>
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
