import React from 'react';
import { Shield, Trash2, Star, AlertTriangle, ArrowRight, TrendingUp, CheckCircle, Search, Menu } from 'lucide-react';

export default function ReputationArcRedesign() {
  return (
    <div className="min-h-screen font-sans text-slate-800 bg-slate-50">
      
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <Shield className="h-8 w-8 text-indigo-600" />
              <span className="text-2xl font-bold text-slate-900 tracking-tight">Reputation<span className="text-indigo-600">Arc</span></span>
            </div>
            <div className="hidden md:flex space-x-8 items-center">
              <a href="#" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition">Services</a>
              <a href="#" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition">Industries</a>
              <a href="#" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition">About Us</a>
              <div className="flex items-center gap-4 ml-4 border-l pl-6">
                <span className="text-sm font-semibold text-slate-900">1-800-ARC-REPU</span>
                <button className="bg-slate-900 hover:bg-indigo-600 hover:-translate-y-0.5 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-all shadow-md hover:shadow-lg">
                  Free Reputation Audit
                </button>
              </div>
            </div>
            <div className="md:hidden flex items-center">
              <Menu className="h-6 w-6 text-slate-600" />
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-28 lg:pt-32 lg:pb-40 overflow-hidden">
        {/* Subtle Background Gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-100/50 via-slate-50 to-white -z-10"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Hero Copy */}
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-sm font-semibold mb-6">
                <Star className="h-4 w-4 fill-indigo-700" /> America's Most Trusted ORM Agency
              </div>
              <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
                Protect Your Brand. <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-emerald-500">
                  Own Your Search Results.
                </span>
              </h1>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                ReputationArc is a full-service online reputation management company with 15 years of proven results. We remove negative content, grow review scores, and build bulletproof brand authority.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 hover:-translate-y-0.5 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all shadow-lg shadow-emerald-600/30">
                  Get Your Free Audit <ArrowRight className="h-5 w-5" />
                </button>
                <button className="flex items-center justify-center bg-white hover:bg-slate-50 hover:-translate-y-0.5 text-slate-700 border border-slate-200 hover:border-slate-300 px-8 py-4 rounded-xl text-lg font-semibold transition-all shadow-sm hover:shadow-md">
                  Explore Services
                </button>
              </div>
              <p className="mt-4 text-sm text-slate-500 flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-emerald-500" /> No credit card required. Delivered in 24 hours.
              </p>
            </div>

            {/* Hero Image & Interactive Card */}
            <div className="relative mt-12 lg:mt-0">
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500 to-emerald-400 rounded-[2rem] transform rotate-3 scale-105 opacity-20 blur-xl"></div>
              <div className="relative bg-white border border-slate-100 rounded-3xl shadow-2xl shadow-slate-200/50 overflow-hidden flex flex-col">
                <img 
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000" 
                  alt="Reputation Management Dashboard" 
                  className="w-full object-cover h-64 md:h-72 object-top opacity-90 hover:opacity-100 transition-opacity duration-500"
                />
                <div className="p-8 bg-white relative z-10 -mt-6 rounded-t-3xl shadow-[0_-10px_20px_rgba(0,0,0,0.05)] border-t border-slate-50">
                  <div className="flex items-center justify-between mb-6 pb-6 border-b border-slate-100">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">Live Audit Simulation</h3>
                      <p className="text-sm text-slate-500">Sample Brand Authority</p>
                    </div>
                    <div className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-sm font-bold border border-emerald-100">
                      Score: 92/100
                    </div>
                  </div>
                
                  <div className="space-y-5">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 shrink-0 rounded-full bg-emerald-100 flex items-center justify-center">
                        <Search className="h-5 w-5 text-emerald-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between mb-1">
                          <span className="text-sm font-semibold text-slate-700">Google Page 1 Sentiment</span>
                          <span className="text-sm font-bold text-emerald-600">100% Positive</span>
                        </div>
                        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-500 w-full rounded-full"></div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 shrink-0 rounded-full bg-indigo-100 flex items-center justify-center">
                        <Star className="h-5 w-5 text-indigo-600 fill-indigo-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between mb-1">
                          <span className="text-sm font-semibold text-slate-700">Average Review Score</span>
                          <span className="text-sm font-bold text-indigo-600">4.8 / 5.0</span>
                        </div>
                        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-indigo-600 w-[96%] rounded-full"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Trust Metrics Bar */}
      <section className="bg-slate-900 py-12 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-slate-800 text-center">
            <div>
              <div className="text-3xl lg:text-4xl font-extrabold text-white mb-1">10,000+</div>
              <div className="text-sm text-slate-400 font-medium uppercase tracking-wider">Brands Protected</div>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-extrabold text-white mb-1">15 <span className="text-indigo-400">Yrs</span></div>
              <div className="text-sm text-slate-400 font-medium uppercase tracking-wider">Industry Experience</div>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-extrabold text-white mb-1">98.4%</div>
              <div className="text-sm text-slate-400 font-medium uppercase tracking-wider">Client Retention</div>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-extrabold text-white mb-1">60 <span className="text-emerald-400">Min</span></div>
              <div className="text-sm text-slate-400 font-medium uppercase tracking-wider">Crisis Response Time</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-indigo-600 font-semibold tracking-wide uppercase text-sm mb-3">Our Core Expertise</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Complete Online Reputation Management Services</h3>
            <p className="text-slate-600 text-lg">From day-one reputation monitoring to full crisis recovery — every service is engineered to deliver measurable, lasting results for your brand.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service Card 1 */}
            <div className="group bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:border-indigo-100 hover:shadow-xl hover:shadow-indigo-100/50 transition-all duration-300">
              <div className="h-12 w-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                <Shield className="h-6 w-6" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">Reputation Management</h4>
              <p className="text-slate-600 mb-6 line-clamp-3">Full-service ORM strategy covering every aspect of your digital ecosystem, from brand monitoring to SERP control and authority building.</p>
              <a href="#" className="text-indigo-600 font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">Learn more <ArrowRight className="h-4 w-4" /></a>
            </div>

            {/* Service Card 2 */}
            <div className="group bg-white rounded-2xl p-8 border border-slate-100 hover:border-emerald-200 hover:shadow-2xl hover:-translate-y-1 hover:shadow-emerald-100/50 transition-all duration-300">
              <div className="h-12 w-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <Trash2 className="h-6 w-6" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">Negative Content Removal</h4>
              <p className="text-slate-600 mb-6 line-clamp-3">Remove and suppress damaging articles, false reviews, and defamatory content using proven legal and SEO suppression techniques.</p>
              <a href="#" className="text-emerald-600 font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">Learn more <ArrowRight className="h-4 w-4" /></a>
            </div>

            {/* Service Card 3 */}
            <div className="group bg-white rounded-2xl p-8 border border-slate-100 hover:border-amber-200 hover:shadow-2xl hover:-translate-y-1 hover:shadow-amber-100/50 transition-all duration-300">
              <div className="h-12 w-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-amber-500 group-hover:text-white transition-colors">
                <AlertTriangle className="h-6 w-6" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">Crisis Management</h4>
              <p className="text-slate-600 mb-6 line-clamp-3">When viral attacks or false news threaten your brand, our crisis response team activates within the hour to contain the damage.</p>
              <a href="#" className="text-amber-600 font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">Learn more <ArrowRight className="h-4 w-4" /></a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-indigo-900 py-20 relative overflow-hidden">
        {/* Background Accents */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-indigo-500/20 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-emerald-500/20 blur-3xl"></div>
        
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Your Reputation Is Being Searched Right Now.</h2>
          <p className="text-indigo-100 text-lg mb-10 max-w-2xl mx-auto">Get a complete reputation audit that reveals exactly how your brand appears online — and a prioritized action plan to fix it.</p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-emerald-500 hover:bg-emerald-400 hover:-translate-y-0.5 text-slate-900 px-8 py-4 rounded-xl text-lg font-bold transition-all shadow-xl shadow-emerald-500/30">
              Start Your Free Audit Today
            </button>
            <button className="bg-white/10 hover:bg-white/20 hover:-translate-y-0.5 text-white backdrop-blur-md border border-white/20 px-8 py-4 rounded-xl text-lg font-semibold transition-all shadow-lg">
              Call 1-800-ARC-REPU
            </button>
          </div>
          <p className="mt-6 text-sm text-indigo-200">100% Confidential. No Lock-in Contracts.</p>
        </div>
      </section>
      
    </div>
  );
}