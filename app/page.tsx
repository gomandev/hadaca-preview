import React from 'react';

export default function Home() {
  return (
    <div className="min-h-screen bg-navy-900 text-white selection:bg-gold-500 selection:text-navy-900 overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed w-full z-50 top-0 left-0 border-b border-white/10 bg-navy-900/80 backdrop-blur-md">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold tracking-tighter">
            HADACA<span className="text-gold-500">.</span>
          </div>
          <div className="hidden md:flex space-x-8 text-sm font-medium text-gray-300">
            <a href="#mission" className="hover:text-gold-500 transition-colors">Mission</a>
            <a href="#how-it-works" className="hover:text-gold-500 transition-colors">How it Works</a>
            <a href="#vision" className="hover:text-gold-500 transition-colors">Vision</a>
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
            THE REVOLUTION OF UNITY
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-tight">
            Build Wealth Through <br />
            <span className="text-gradient">Collective Power</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed">
            Stop overpaying alone. Join the Empire to pool resources, unlock wholesale rates, and distribute the yield equally. Starting with Data, expanding to Everything.
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <button className="bg-gold-500 hover:bg-gold-400 text-navy-900 px-8 py-4 rounded-md font-bold text-lg transition-all shadow-[0_0_20px_rgba(251,191,36,0.3)] hover:shadow-[0_0_30px_rgba(251,191,36,0.5)]">
              Start Saving Now
            </button>
            <button className="glass hover:bg-white/10 text-white px-8 py-4 rounded-md font-bold text-lg transition-all border border-white/10">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Value Proposition (The Problem vs The Solution) */}
      <section id="mission" className="py-24 bg-navy-800/50 relative">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold">
                Why pay double <br />
                <span className="text-gray-400">when you can pay half?</span>
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed">
                In the current system, you buy 1GB of data individually at a premium price.
                But when 50 people come together, we can buy 50GB at a wholesale rate.
              </p>

              <div className="space-y-4">
                <div className="glass p-6 rounded-md border-l-4 border-red-500">
                  <div className="text-sm text-gray-400 uppercase tracking-wider mb-1">The Old Way</div>
                  <div className="text-xl font-semibold">Individual Purchase</div>
                  <div className="mt-2 text-red-400">High Cost • Low Value • Zero Leverage</div>
                </div>
                <div className="glass p-6 rounded-md border-l-4 border-teal-500 bg-teal-500/5">
                  <div className="text-sm text-teal-400 uppercase tracking-wider mb-1">The Hadaca Way</div>
                  <div className="text-xl font-semibold text-white">Collective Buying</div>
                  <div className="mt-2 text-teal-400">Wholesale Rates • Maximum Yield • Shared Power</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-gold-500/20 to-teal-500/20 blur-3xl -z-10 rounded-full"></div>
              <div className="glass p-8 rounded-xl border border-white/10">
                <div className="flex justify-between items-end mb-8">
                  <div>
                    <div className="text-gray-400 text-sm mb-1">Total Pool Size</div>
                    <div className="text-4xl font-bold text-white">500 GB</div>
                  </div>
                  <div className="text-right">
                    <div className="text-gray-400 text-sm mb-1">Participants</div>
                    <div className="text-2xl font-bold text-gold-500">50+</div>
                  </div>
                </div>

                {/* Visual Representation of Distribution */}
                <div className="space-y-3">
                  <div className="h-2 bg-navy-900 rounded-full overflow-hidden">
                    <div className="h-full w-[85%] bg-gradient-to-r from-gold-500 to-teal-400"></div>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Pool Filling...</span>
                    <span>85% Complete</span>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-white/10 grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-gray-400">Your Contribution</div>
                    <div className="text-lg font-semibold text-white">₦1,000</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">Your Yield</div>
                    <div className="text-lg font-semibold text-teal-400">5 GB</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">How the Empire Works</h2>
            <p className="text-gray-400">Simple steps to reclaim your financial power.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Join a Pool",
                desc: "Find a data pool that fits your needs. Connect with like-minded individuals ready to save."
              },
              {
                step: "02",
                title: "Contribute",
                desc: "Securely deposit your share. Your funds are combined with others to unlock wholesale power."
              },
              {
                step: "03",
                title: "Distribute Yield",
                desc: "Once the target is met, the bulk data is purchased and distributed equally to all wallets."
              }
            ].map((item, i) => (
              <div key={i} className="glass p-8 rounded-md hover:bg-white/10 transition-all group cursor-default">
                <div className="text-6xl font-bold text-white/5 group-hover:text-gold-500/20 transition-colors mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Vision (Kaso) */}
      <section id="vision" className="py-24 bg-gradient-to-b from-navy-900 to-navy-800">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-gold-500/30 bg-gold-500/10 text-gold-400 text-sm font-medium tracking-wide">
              THE FUTURE
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Beyond Data: <span className="text-gold-500">Kaso</span></h2>
            <p className="text-lg text-gray-400 mb-12 leading-relaxed">
              Data is just the beginning. We are building <strong>Kaso</strong> — a stock and equity sharing platform.
              Imagine investing in businesses together, sharing profits based on contribution, and trading fractional shares
              in a transparent, community-driven market.
            </p>
            <div className="glass inline-block p-8 rounded-xl border border-gold-500/20">
              <p className="text-gold-200 italic font-medium">
                &quot;From collective buying to collective ownership. This is the Empire.&quot;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10 bg-navy-900">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-2xl font-bold tracking-tighter">
            HADACA<span className="text-gold-500">.</span>
          </div>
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
