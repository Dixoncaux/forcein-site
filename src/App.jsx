import React from "react";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Navbar */}
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-2xl bg-gray-900 grid place-items-center">
              <span className="text-white font-bold">F</span>
            </div>
            <span className="text-xl font-bold tracking-tight">ForceIn</span>
          </div>
          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#features" className="hover:opacity-80">Features</a>
            <a href="#pricing" className="hover:opacity-80">Pricing</a>
            <a href="#contact" className="hover:opacity-80">Contact</a>
          </nav>
          <a href="#cta" className="rounded-xl bg-gray-900 text-white px-4 py-2 text-sm font-medium">
            Get Started
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-white to-gray-100">
        <div className="mx-auto max-w-6xl px-4 py-20 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight tracking-tight">
              Launch your product with{" "}
              <span className="underline decoration-wavy decoration-2 underline-offset-4">confidence</span>
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              A clean, modern landing page for your idea. Swap the copy, drop in your brand, and ship today.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3" id="cta">
              <a href="#pricing" className="rounded-xl bg-gray-900 text-white px-5 py-3 text-sm font-semibold">
                Start free
              </a>
              <a href="#features" className="rounded-xl border border-gray-300 px-5 py-3 text-sm font-semibold">
                See features
              </a>
            </div>
            <p className="mt-3 text-xs text-gray-500">No credit card required. Cancel anytime.</p>
          </div>

          <div className="relative rounded-3xl border border-gray-200 shadow-xl overflow-hidden bg-white">
            <div className="aspect-video grid place-items-center p-8 text-center">
              <p className="text-sm uppercase tracking-widest text-gray-500">Product Screenshot</p>
              <p className="text-2xl font-semibold mt-2">Drop your hero image here</p>
              <p className="text-sm text-gray-500 mt-2">/public/hero.png</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20">
        <div className="mx-auto max-w-6xl px-4 grid md:grid-cols-3 gap-8">
          {[
            ["Fast by default", "Lightweight and responsive with modern best practices."],
            ["SEO-friendly", "Semantic HTML and clear CTAs baked in."],
            ["Easy to customize", "Swap colors, text, and images without breaking layout."],
          ].map(([title, body]) => (
            <div key={title} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-gray-600">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 bg-gray-100">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-3xl md:text-4xl font-bold tracking-tight">Simple pricing</h2>
          <p className="text-center text-gray-600 mt-2">Pick a plan and start building.</p>

          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {[
              { name: "Starter", price: "$0", perks: ["Basic components", "Email support", "Community access"] },
              { name: "Pro", price: "$19", perks: ["Everything in Starter", "Extra sections", "Priority support"] },
              { name: "Business", price: "$49", perks: ["Everything in Pro", "Custom blocks", "Onboarding"] },
            ].map((t, i) => (
              <div key={t.name} className={`rounded-2xl border border-gray-200 bg-white p-6 shadow-sm ${i===1 ? "ring-2 ring-gray-900" : ""}`}>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">{t.name}</h3>
                  <div className="text-2xl font-extrabold">{t.price}<span className="text-base font-medium text-gray-500">/mo</span></div>
                </div>
                <ul className="mt-4 space-y-2 text-sm">
                  {t.perks.map(p => <li key={p} className="flex gap-2"><span>✔</span><span>{p}</span></li>)}
                </ul>
                <a href="#contact" className="mt-6 block text-center rounded-xl bg-gray-900 text-white px-4 py-2 font-semibold">
                  Choose {t.name}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Get updates</h2>
          <p className="mt-2 text-gray-600">Join the waitlist and be first to know when ForceIn launches.</p>
          <form className="mt-6 flex flex-col sm:flex-row gap-3 justify-center" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              required
              placeholder="you@company.com"
              className="w-full sm:w-80 rounded-xl border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-gray-300"
            />
            <button className="rounded-xl bg-gray-900 text-white px-5 py-3 font-semibold">Join</button>
          </form>
          <p className="text-xs text-gray-500 mt-2">Hook this up to Formspree, Resend, or your backend.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t border-gray-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-gray-500">© {new Date().getFullYear()} ForceIn. All rights reserved.</div>
          <div className="text-sm text-gray-500">Built with Vite + React + Tailwind</div>
        </div>
      </footer>
    </div>
  );
}
