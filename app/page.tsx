import React from 'react';
import { Logo } from '@/components/ui/Logo';

export default function Home() {
  return (
    <div className="min-h-screen bg-navy-900 text-white selection:bg-gold-500 selection:text-navy-900 overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed w-full z-50 top-0 left-0 border-b border-white/10 bg-navy-900/80 backdrop-blur-md">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <Logo />
          <div className="hidden md:flex space-x-8 text-sm font-medium text-gray-300">
            <a href="#vision" className="hover:text-gold-500 transition-colors">The Vision</a>
            <a href="#ecosystem" className="hover:text-gold-500 transition-colors">The Ecosystem</a>
            <a href="#join" className="hover:text-gold-500 transition-colors">Join Us</a>
          </div>
          <button className="bg-gold-500 hover:bg-gold-400 text-navy-900 px-6 py-2 rounded-md font-semibold transition-all shadow-[0_0_20px_rgba(251,191,36,0.3)] hover:shadow-[0_0_30px_rgba(251,191,36,0.5)]">
            Join the Empire
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-teal-500/20 rounded-full blur-[120px] -z-10 opacity-50"></div>
        <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-gold-500/10 rounded-full blur-[120px] -z-10 opacity-30"></div>

        <div className="container mx-auto px-6 text-center">
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-teal-500/30 bg-teal-500/10 text-teal-400 text-sm font-medium tracking-wide">
            THE EMPIRE OF UNITY
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-tight">
            Together We Are <br />
            <span className="text-gradient">Unstoppable</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed">
            One person is limited. One million people are a force of nature.
            We bring like-minded people together to solve problems, build wealth, and uplift each other through collective action.
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <button className="bg-gold-500 hover:bg-gold-400 text-navy-900 px-8 py-4 rounded-md font-bold text-lg transition-all shadow-[0_0_20px_rgba(251,191,36,0.3)] hover:shadow-[0_0_30px_rgba(251,191,36,0.5)]">
              Join the Movement
            </button>
            <button className="glass hover:bg-white/10 text-white px-8 py-4 rounded-md font-bold text-lg transition-all border border-white/10">
              Our Philosophy
            </button>
          </div>
        </div>
      </section>

      {/* The Vision (Philosophy) */}
      <section id="vision" className="py-24 bg-navy-800/50 relative">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold">
                The Power of <br />
                <span className="text-gold-500">Many vs. One</span>
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed">
                Why do people go hungry when 1 million of us can contribute just ₦100 each?
                That&apos;s ₦100 Million—enough to fund a farm, feed a community, and distribute the yield equally.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed">
                Hadaca is not just a product; it&apos;s a revolution. It&apos;s about love, shared vision, and making life easier for ourselves by coming together.
              </p>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-gold-500/20 to-teal-500/20 blur-3xl -z-10 rounded-full"></div>
              <div className="glass p-8 rounded-xl border border-white/10 text-center">
                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-2">👤</div>
                    <div className="text-xs text-gray-400">You</div>
                  </div>
                  <div className="flex items-center justify-center text-gold-500 text-xl">+</div>
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-2">👥</div>
                    <div className="text-xs text-gray-400">Us</div>
                  </div>
                </div>
                <div className="text-4xl font-bold text-white mb-2">Infinite Possibilities</div>
                <div className="text-teal-400 text-sm uppercase tracking-widest">Collective Impact</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Ecosystem */}
      <section id="ecosystem" className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">The Empire Ecosystem</h2>
            <p className="text-gray-400">One vision, many applications.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Hadaca Data */}
            <div className="glass p-8 rounded-md hover:bg-white/10 transition-all group cursor-default border border-teal-500/30">
              <div className="inline-block px-3 py-1 rounded-full bg-teal-500/20 text-teal-400 text-xs font-bold mb-6">
                LIVE NOW
              </div>
              <h3 className="text-2xl font-bold mb-3 text-white">Hadaca Data</h3>
              <p className="text-gray-400 leading-relaxed mb-6">
                Our first step. We pool funds to buy data in bulk (e.g., 50GB) and split it. Pay half the price, get the same value.
              </p>
              <ul className="space-y-2 text-sm text-gray-500">
                <li className="flex items-center gap-2">✓ Wholesale Rates</li>
                <li className="flex items-center gap-2">✓ Automated Distribution</li>
              </ul>
            </div>

            {/* Kaso */}
            <div className="glass p-8 rounded-md hover:bg-white/10 transition-all group cursor-default border border-gold-500/30">
              <div className="inline-block px-3 py-1 rounded-full bg-gold-500/20 text-gold-400 text-xs font-bold mb-6">
                COMING SOON
              </div>
              <h3 className="text-2xl font-bold mb-3 text-white">Kaso</h3>
              <p className="text-gray-400 leading-relaxed mb-6">
                The future of investing. Pool funds to start businesses or buy stocks. Share profits based on your contribution percentage.
              </p>
              <ul className="space-y-2 text-sm text-gray-500">
                <li className="flex items-center gap-2">✓ Equity Sharing</li>
                <li className="flex items-center gap-2">✓ Transparent Dividends</li>
              </ul>
            </div>

            {/* Crowdfunding / Charity */}
            <div className="glass p-8 rounded-md hover:bg-white/10 transition-all group cursor-default border border-white/10">
              <div className="inline-block px-3 py-1 rounded-full bg-white/10 text-gray-300 text-xs font-bold mb-6">
                FUTURE VISION
              </div>
              <h3 className="text-2xl font-bold mb-3 text-white">Crowd Impact</h3>
              <p className="text-gray-400 leading-relaxed mb-6">
                Helping the marginalized. Raising funds for education. Supporting farmers. When we come together, no one is left behind.
              </p>
              <ul className="space-y-2 text-sm text-gray-500">
                <li className="flex items-center gap-2">✓ Community Support</li>
                <li className="flex items-center gap-2">✓ Social Impact</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section id="join" className="py-24 bg-gradient-to-b from-navy-900 to-navy-800 text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-bold mb-8">Ready to Join the Empire?</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-12">
            Be part of the revolution. Start with Data, grow with Kaso, and build a future where we all win.
          </p>
          <button className="bg-gold-500 hover:bg-gold-400 text-navy-900 px-10 py-5 rounded-md font-bold text-xl transition-all shadow-[0_0_20px_rgba(251,191,36,0.3)] hover:shadow-[0_0_40px_rgba(251,191,36,0.6)]">
            Get Started Today
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10 bg-navy-900">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <Logo />
          <div className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Hadaca Empire. All rights reserved.
          </div>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Twitter</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Instagram</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
