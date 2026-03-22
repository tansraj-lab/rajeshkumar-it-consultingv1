'use client';

import { useState } from 'react';

export default function HomePage() {
  const logoSrc = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAPAAAADwCAIAAACxN37FAAB5fklEQVR4nO3deVhTZ/8H8G8SpAly2WXZN4oCCi47KIti6i5r+64z6lDbMavWWtua1q0Ntf5mWm2trbXW1lpp1LrWrR11UNwVBBci7LJEEuT+/nhCCSQCIRDg5/M88/Bx7j33fQ+Q8D3nnHOmKIoChBBCiHhQ2d0AQgghxMshwYQQQoh4MWEQQggh4sWEQQghhIgXE0wIIYSIFxNMCCGEiBcTBiGEECJOTDAhhBAiXkwwIYQQIl5MMCGEECJeTDAhhBAiXkwwIYQQIl5MMCGEECJeTDAhhBAiXkwwIYQQIl5MMCGEECJeTDAhhBAiXkwwIYQQIl5MMCGEECJeTDAhhBAiXkwwIYQQIl5MMCGEECJeTDAhhBAiXkwwIYQQIl5MMCGEECJeTDAhhBAiXkwwIYQQIl5MMCGEECJeTDAhhBAiXkwwIYQQIl5MMCGEECJeTDAhhBAiXkwwIYQQIl5MMCGEECJeTDAhhBAiXkwwIYQQIl5MMCGEECJeTDAhhBAiXkwwIYQQIl5MMCGEECJeTDAhhBAiXkwwIYQQIl5MMCGEECJeTDAhhBAiXkwwIYQQIl5MMCGEECJeTDAhhBAiXkwwIYQQIl5MMCGEECJeTDAhhBAiXkwwIYQQIl5MMCGEECJeTDAhhBAiXkwwIYQQIl5MMCGEECJeTDAhhBAiXkwwIYQQIl5MMCGEECJeTDAhhBAiXkwwIYQQIl5MMCGEECJeTDAhhBAiXkwwIYQQIl5MMCGEECJeTDAhhBAiXkwwIYQQIl5MMCGEECJeTDAhhBAiXkwwIYQQIl5MMCGEECJeTDAhhBAiXkwwIYQQIl5MMCGEECJeTDAhhBAiXkwwIYQQIl5MMCGEECJeTDAhhBAiXkwwIYQQIl5MMCGEECJeTDAhhBAiXkwwIYQQIl5MMCGEECJeTDAhhBAiXkwwIYQQIl5MMCGEECJeTDAhhBAiXkwwIYQQIl5MMCGEECJeTDAhhBAiXkwwIYQQIl5MMCGEECJeTDAhhBAiXkwwIYQQIl5MMCGEECJeTDAhhBAiXkwwIYQQIl5MMCGEECJeTDAhhBAiXkwwIYQQIl5MMCGEECJeTDAhhBAiXkwwIYQQIl5MMCGEECJeTDAhhBAiXkwwIYQQIl5MMCGEECJeTDAhhBAiXkwwIYQQIl5MMCGEECJeTDCh6MkS3tLGjv+fKcW4A0ZlHyF8O2qxGwDjWHR7yfm7/s8tvLbo2dKxeGjGdkGlsh8TLmnnA8Cc4tPVwt6BOd36kxH+HVi6O7x+6RlQujvuKNDVDwA1OmWG2UmWyWn6ACi3vdJmmTadfCSLjwoeqlv3r8k6nV+6l3T1vUR2bgVgYp7y5tdfF719Y02O3s7mVf3RarOQkV3+v9ZFOfjMf0iCvmpdUkH2IRgIxShvj+30YRYfBfDLd48lbgFD9gJ8hSu7vbjt12J2rQ+WW92WcU7mV3MMrn5Y61ccoszD90b5Cw/uqr8urvXuYenZBxZc+SO4K3IBsJLu0kK0tTbM+L6MIO7Mkr0AIG+P/itdHxvUfMPOUW7rpQtiC4x0XqrskU73f11vqu8cK0vt7gV4tNcxUbi2bvlaF9Pz26IzG/cp+nh8rJfGk3tb+oBhioGW1J9mG8eWol4MWEQBy8T+Wa11rE4YQxbSKktGXa4uHlqx11hy1qHk9M4Hap6Xv9g8su8L/OzzC66vWhNwPPqqxrAEJe2yJq9KCvI8F6+Wc7M09ScRrzj7bSI7txJxY4IJH/OQTZLGmPdbYgNlq21eKWfnUHJOqjPaO0C5Pwwj6H/PHrTgVi1c4/zSvYiqRk9H39AQU73v+ZqaE5F2fZZqbi3nfvLFAnuJtQd0Hb+g3brf0e/HL2wqMY7oh7InJ/iH0nRUKWID5WPN9ULtMXHHWj9SWklIq7wJTJb+0k7rdgMvwDfLaKBLqWB9LOv7+lrdBBgThVvB6Ywf0Kw3WQXAl1dH4AgFmP/0UL7X3StUM3jzvfe2HjvFLlGm8UezGSF33sXCto0vPrRnYxms9SWh0CWV3tcQkGLq70Jx1jcXfYmOqfzt7RlDc2gfj0MvN75rTpfzT9vveEtHa1gMYNhl4OYErx6f2zaO5KJOVY1Fb9/GTtQm2/y/UhfmD+4Tc3fsabn13gQhfa6NVRM0w+QPlb27+/omP13hmuF9TGX2L+T4E9gFyWjvz0gXV7W/RuH56zW9+11JeWdr9G0/UDVr3bxmN5ba+z4YFvkE0Alh49Pfmy7+m+7wksHvwByD/09j9Yt2vRjO6W7kWUNjXfNuAvVLcrFtd3eb8ezPkBAGEQQggh4sWEQQghhIgXE0wIIYSIFxNMCCGEiBcTBiGEECJefgOeRq4Y6LtUKAAAAABJRU5ErkJggg==';

  const services = [
    {
      title: 'Power BI & Analytics',
      desc: 'Interactive dashboards, KPI reporting, forecasting models, DAX optimization, and executive reporting for better business decisions.',
    },
    {
      title: 'Azure & Cloud Solutions',
      desc: 'Azure integrations, identity workflows, automation, secure architecture, and cloud modernization for scalable operations.',
    },
    {
      title: 'Business Analysis',
      desc: 'Requirements gathering, process mapping, stakeholder workshops, and solution design to turn business needs into delivery-ready plans.',
    },
    {
      title: 'Data Integration & Automation',
      desc: 'SQL, APIs, ETL pipelines, reporting automation, and connected data solutions that reduce manual effort and improve accuracy.',
    },
  ];

  const highlights = [
    'Power BI dashboards and reporting solutions',
    'Azure, Entra ID, and secure cloud integrations',
    'Business analysis and process improvement',
    'Data automation, SQL, APIs, and analytics delivery',
  ];

  const projects = [
    {
      name: 'Executive Reporting Dashboards',
      text: 'Designed management dashboards with KPI tracking, drill-through reporting, and automated refresh pipelines for faster decision-making.',
    },
    {
      name: 'Cloud & Identity Workflows',
      text: 'Supported Azure-based solutions with secure authentication, automation, and enterprise-ready integration patterns.',
    },
    {
      name: 'Business Process Optimization',
      text: 'Translated business requirements into structured analysis, implementation plans, and measurable reporting outcomes.',
    },
  ];

  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: '', text: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong.');
      }

      setStatus({ type: 'success', text: 'Thanks for your inquiry. Your message has been sent successfully.' });
      setForm({ name: '', email: '', company: '', message: '' });
    } catch (error) {
      setStatus({ type: 'error', text: error.message || 'Unable to send your message right now.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'RajeshKumar IT Consulting',
    email: 'S_rajeshkumar@hotmail.com',
    telephone: '+41795709208',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Steinmaur',
      addressCountry: 'CH',
    },
    areaServed: 'Switzerland',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.rajeshkumaritconsulting.com',
    serviceType: ['Azure Consulting', 'Power BI Consulting', 'Business Analysis'],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="min-h-screen bg-slate-950 text-white">
        <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
            <a href="#top" className="flex items-center gap-3">
              <img src={logoSrc} alt="RajeshKumar IT Consulting logo" className="h-11 w-11 rounded-full border border-cyan-400/30 bg-white object-contain p-1" />
              <div>
                <p className="text-sm font-semibold text-white">RajeshKumar IT Consulting</p>
                <p className="text-xs text-slate-400">Azure • Power BI • Business Analysis</p>
              </div>
            </a>
            <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
              <a href="#services" className="transition hover:text-cyan-300">Services</a>
              <a href="#about" className="transition hover:text-cyan-300">About</a>
              <a href="#contact" className="transition hover:text-cyan-300">Contact</a>
            </nav>
            <a href="#contact" className="rounded-2xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-400/20">
              Get in Touch
            </a>
          </div>
        </header>

        <section id="top" className="relative overflow-hidden border-b border-white/10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.22),transparent_30%),radial-gradient(circle_at_left,rgba(14,165,233,0.16),transparent_35%)]" />
          <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <div className="mb-6 flex items-center gap-4">
                  <img src={logoSrc} alt="RajeshKumar IT Consulting logo" className="h-20 w-20 rounded-full border border-cyan-400/30 bg-white object-contain p-1 shadow-lg" />
                  <div className="inline-flex items-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1 text-sm text-cyan-200">
                    RajeshKumar IT Consulting
                  </div>
                </div>
                <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                  Smart IT consulting for data, cloud, and business growth.
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                  We help organizations design better reporting, modernize data workflows, and deliver practical Azure, Power BI, and business analysis solutions with a strong business focus.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <a href="#contact" className="rounded-2xl bg-cyan-400 px-6 py-3 font-semibold text-slate-950 shadow-lg transition hover:scale-[1.02]">
                    Contact Us
                  </a>
                  <a href="#services" className="rounded-2xl border border-white/15 px-6 py-3 font-semibold text-white transition hover:bg-white/5">
                    Explore Services
                  </a>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur">
                  <p className="text-sm uppercase tracking-[0.2em] text-cyan-200">Focus</p>
                  <p className="mt-3 text-2xl font-semibold">Azure, Power BI, Business Analysis</p>
                  <p className="mt-3 text-sm leading-6 text-slate-300">
                    Practical consulting that connects business needs with secure, scalable technical solutions.
                  </p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur">
                  <p className="text-sm uppercase tracking-[0.2em] text-cyan-200">Approach</p>
                  <p className="mt-3 text-2xl font-semibold">Business-first delivery</p>
                  <p className="mt-3 text-sm leading-6 text-slate-300">
                    Clear analysis, usable dashboards, automation, and structured implementation support.
                  </p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur sm:col-span-2">
                  <p className="text-sm uppercase tracking-[0.2em] text-cyan-200">Why us</p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {highlights.map((item) => (
                      <div key={item} className="rounded-2xl bg-slate-900/70 p-4 text-sm text-slate-200">
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">Services</p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Consulting services tailored to modern business needs</h2>
            <p className="mt-4 text-slate-300">
              From strategic reporting to cloud integration and process analysis, RajeshKumar IT Consulting helps clients move from complex requirements to clear, usable solutions.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service) => (
              <div key={service.title} className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl transition hover:-translate-y-1 hover:bg-white/[0.07]">
                <h3 className="text-xl font-semibold">{service.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{service.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="border-y border-white/10 bg-white/5">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-2 lg:px-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">About</p>
              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">A consulting partner focused on clarity, delivery, and measurable outcomes</h2>
              <p className="mt-6 text-slate-300 leading-7">
                RajeshKumar IT Consulting supports organizations that need reliable reporting, stronger analytics, secure Azure-based solutions, and structured business analysis. The goal is simple: solve real operational problems with practical, professional delivery.
              </p>
              <p className="mt-4 text-slate-300 leading-7">
                Whether the need is a Power BI dashboard, a cloud integration, a process review, or an end-to-end data workflow, the focus stays on usability, quality, and long-term value.
              </p>
            </div>
            <div className="grid gap-6">
              {projects.map((project) => (
                <div key={project.name} className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
                  <h3 className="text-xl font-semibold">{project.name}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{project.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="rounded-[2rem] border border-cyan-400/20 bg-gradient-to-br from-cyan-400/10 to-blue-500/10 p-8 shadow-2xl lg:p-12">
            <div className="grid gap-8 lg:grid-cols-3">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">Why choose us</p>
                <h2 className="mt-4 text-3xl font-bold">Built for business impact</h2>
              </div>
              <div className="lg:col-span-2 grid gap-4 sm:grid-cols-3">
                {[
                  ['Practical Solutions', 'Focused on real business needs, not unnecessary complexity.'],
                  ['Enterprise Experience', 'Strong alignment with reporting, cloud, analytics, and governance.'],
                  ['Flexible Delivery', 'Available for project-based work, enhancements, and consulting support.'],
                ].map(([title, desc]) => (
                  <div key={title} className="rounded-3xl bg-slate-950/70 p-5">
                    <h3 className="text-lg font-semibold">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-300">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="border-t border-white/10 bg-slate-900/80">
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-2">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">Contact</p>
                <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Let’s discuss your project</h2>
                <p className="mt-4 max-w-xl text-slate-300 leading-7">
                  Looking for support with Power BI, Azure, data integration, or business analysis? Reach out to discuss your requirements and the best delivery approach for your organization.
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <p className="text-sm text-slate-400">Company</p>
                    <p className="mt-1 text-lg font-semibold">RajeshKumar IT Consulting</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Location</p>
                    <p className="mt-1 text-lg font-semibold">Steinmaur, Switzerland</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Services</p>
                    <p className="mt-1 text-lg font-semibold">Azure, Power BI, Business Analysis</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Engagements</p>
                    <p className="mt-1 text-lg font-semibold">Consulting, Delivery, Advisory</p>
                  </div>
                </div>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-cyan-400/20 bg-slate-950/60 p-4">
                    <p className="text-sm text-slate-400">Email</p>
                    <a href="mailto:S_rajeshkumar@hotmail.com" className="mt-1 block text-base font-semibold text-cyan-300 hover:text-cyan-200">S_rajeshkumar@hotmail.com</a>
                  </div>
                  <div className="rounded-2xl border border-cyan-400/20 bg-slate-950/60 p-4">
                    <p className="text-sm text-slate-400">Phone</p>
                    <a href="tel:+41795709208" className="mt-1 block text-base font-semibold text-cyan-300 hover:text-cyan-200">+41 79 570 92 08</a>
                  </div>
                </div>
                <form onSubmit={handleSubmit} className="mt-8 space-y-4 rounded-3xl border border-white/10 bg-slate-950/60 p-6">
                  <h3 className="text-xl font-semibold">Send an inquiry</h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input name="name" value={form.name} onChange={handleChange} type="text" required placeholder="Your name" className="rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/40" />
                    <input name="email" value={form.email} onChange={handleChange} type="email" required placeholder="Your email" className="rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/40" />
                  </div>
                  <input name="company" value={form.company} onChange={handleChange} type="text" placeholder="Company or project" className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/40" />
                  <textarea name="message" value={form.message} onChange={handleChange} rows={5} required placeholder="Tell us about your Azure, Power BI, or business analysis requirement" className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/40" />
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className={`text-xs ${status.type === 'error' ? 'text-rose-300' : status.type === 'success' ? 'text-emerald-300' : 'text-slate-400'}`}>
                      {status.text || 'Messages are sent directly to your email inbox via the website backend.'}
                    </p>
                    <button disabled={isSubmitting} type="submit" className="rounded-2xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-70">
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>

        <footer className="border-t border-white/10 bg-slate-950">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-slate-400 lg:flex-row lg:items-center lg:justify-between lg:px-8">
            <div className="flex items-center gap-3">
              <img src={logoSrc} alt="RajeshKumar IT Consulting logo" className="h-10 w-10 rounded-full border border-cyan-400/30 bg-white object-contain p-1" />
              <div>
                <p className="font-semibold text-slate-200">RajeshKumar IT Consulting</p>
                <p>Azure • Power BI • Business Analysis</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-5">
              <a href="#services" className="hover:text-cyan-300">Services</a>
              <a href="#about" className="hover:text-cyan-300">About</a>
              <a href="#contact" className="hover:text-cyan-300">Contact</a>
            </div>
            <p>© 2026 RajeshKumar IT Consulting. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </>
  );
}
