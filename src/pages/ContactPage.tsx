import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    role: '',
    interest: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  const inputClasses =
    'w-full px-4 py-3 rounded-xl border border-slate-700 bg-slate-900/50 text-sm text-slate-50 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500/50 transition-all';

  return (
    <>
      <section className="relative bg-slate-950 pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-brand-500/[0.02] rounded-full blur-[120px]" />
        </div>
        <div className="container-max mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">
              Early Access
            </p>
            <h1 className="text-display-sm md:text-display font-extrabold text-white mb-6">
              Request access
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed">
              We are currently onboarding early access users. Tell us about yourself
              and how you plan to use LegalBreeze.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-950 border-t border-slate-800/50">
        <div className="container-max mx-auto">
          <div className="grid lg:grid-cols-5 gap-16">
            <div className="lg:col-span-3">
              {submitted ? (
                <div className="p-12 rounded-2xl border border-slate-800 bg-slate-900/30 text-center">
                  <div className="w-14 h-14 rounded-full bg-slate-800 flex items-center justify-center mx-auto mb-6">
                    <Check className="w-7 h-7 text-brand-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">You are on the list</h3>
                  <p className="text-slate-300 max-w-md mx-auto">
                    Thank you for your interest in LegalBreeze. We will review your request
                    and reach out with next steps.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className={inputClasses}
                        placeholder="Jane Smith"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className={inputClasses}
                        placeholder="jane@lawfirm.com"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="company" className="block text-sm font-medium text-slate-300 mb-2">
                        Firm / Organization
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className={inputClasses}
                        placeholder="Smith & Associates LLP"
                      />
                    </div>
                    <div>
                      <label htmlFor="role" className="block text-sm font-medium text-slate-300 mb-2">
                        Your Role
                      </label>
                      <select
                        id="role"
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                        className={inputClasses}
                      >
                        <option value="">Select your role</option>
                        <option value="solo">Solo Attorney</option>
                        <option value="partner">Partner</option>
                        <option value="associate">Associate</option>
                        <option value="paralegal">Paralegal</option>
                        <option value="legal-ops">Legal Operations</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="interest" className="block text-sm font-medium text-slate-300 mb-2">
                      Primary Interest
                    </label>
                    <select
                      id="interest"
                      name="interest"
                      value={formData.interest}
                      onChange={handleChange}
                      className={inputClasses}
                    >
                      <option value="">What are you most interested in?</option>
                      <option value="contract-analysis">Contract Analysis & Review</option>
                      <option value="legal-research">Legal Research Engine</option>
                      <option value="document-automation">Document Automation</option>
                      <option value="full-platform">Full Platform Access</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">
                      Tell us about your use case
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className={`${inputClasses} resize-none`}
                      placeholder="Tell us about your practice, firm size, and what problems you are looking to solve..."
                    />
                  </div>

                  <button type="submit" className="btn-primary text-sm px-8 py-3.5 gap-2">
                    Request Early Access
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p className="text-xs text-slate-500">
                    No commitment required. We respect your privacy and will never share your information.
                  </p>
                </form>
              )}
            </div>

            <div className="lg:col-span-2 space-y-6">
              <div className="p-8 rounded-2xl border border-slate-800 bg-slate-900/30">
                <h3 className="text-lg font-semibold text-slate-50 mb-6">Early access includes</h3>
                <div className="space-y-4">
                  {[
                    'Priority access before public launch',
                    'Direct input on product development',
                    'Founding member pricing at launch',
                    'One-on-one onboarding with our team',
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-500 mt-2 shrink-0" />
                      <span className="text-sm text-slate-300">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-8 rounded-2xl border border-slate-800 bg-slate-900/30">
                <h3 className="text-lg font-semibold text-slate-50 mb-4">Contact</h3>
                <div className="space-y-3 text-sm text-slate-400">
                  <p>hello@legalbreeze.com</p>
                  <p>30 N Gould St, Ste R<br />Sheridan, WY 82801</p>
                </div>
              </div>

              <div className="p-8 rounded-2xl border border-slate-800 bg-slate-900/30">
                <p className="text-sm text-slate-400 leading-relaxed">
                  Our team personally reviews each early access request
                  and responds within 48 hours.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
