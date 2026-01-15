import { Link } from 'react-router-dom';
import { FiBriefcase, FiUsers, FiCheck, FiArrowRight, FiZap, FiShield, FiGlobe, FiTrendingUp } from 'react-icons/fi';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8 animate-fade-in">
              <FiZap className="text-yellow-400" />
              <span className="text-sm font-medium">The #1 Freelance Marketplace</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
              Find the Perfect
              <span className="block mt-2 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
                Freelancer
              </span>
            </h1>

            <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
              Post jobs, receive competitive bids, and hire talented freelancers for your projects.
              Join thousands who trust GigFlow.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <Link
                to="/gigs"
                className="group inline-flex items-center justify-center gap-2 bg-white text-gray-900 px-8 py-4 rounded-2xl font-semibold hover:bg-gray-100 transition-all duration-300 shadow-2xl shadow-white/20"
              >
                Browse Gigs
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-2xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 shadow-2xl shadow-purple-500/30"
              >
                Get Started Free
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="mt-16 pt-8 border-t border-white/10 animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <p className="text-gray-400 text-sm mb-4">Trusted by freelancers worldwide</p>
              <div className="flex justify-center items-center gap-8 text-gray-500">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">10K+</div>
                  <div className="text-xs">Active Users</div>
                </div>
                <div className="w-px h-8 bg-gray-700"></div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">5K+</div>
                  <div className="text-xs">Projects Done</div>
                </div>
                <div className="w-px h-8 bg-gray-700"></div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">$2M+</div>
                  <div className="text-xs">Paid Out</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-28 mesh-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How GigFlow Works
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Get your project done in three simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: FiBriefcase,
                color: 'indigo',
                title: 'Post a Gig',
                description: 'Describe your project, set a budget, and post it for freelancers to see',
                step: '01'
              },
              {
                icon: FiUsers,
                color: 'emerald',
                title: 'Receive Bids',
                description: 'Talented freelancers will bid on your project with their proposals',
                step: '02'
              },
              {
                icon: FiCheck,
                color: 'purple',
                title: 'Hire & Work',
                description: 'Choose the best freelancer and get your project done',
                step: '03'
              }
            ].map((feature, index) => (
              <div
                key={index}
                className="relative bg-white p-8 rounded-3xl shadow-xl shadow-gray-200/50 card-hover group"
              >
                <div className="absolute -top-4 -right-4 text-6xl font-bold text-gray-100 group-hover:text-indigo-100 transition-colors">
                  {feature.step}
                </div>
                <div className={`w-16 h-16 bg-${feature.color}-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={`text-2xl text-${feature.color}-600`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Why Choose
                <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"> GigFlow?</span>
              </h2>
              <p className="text-gray-600 mb-8 text-lg">
                We've built the most efficient platform for connecting clients with top freelance talent.
              </p>

              <div className="space-y-6">
                {[
                  { icon: FiShield, title: 'Secure Payments', desc: 'Your payments are protected with our secure escrow system' },
                  { icon: FiZap, title: 'Fast Hiring', desc: 'Find and hire the right freelancer within hours, not days' },
                  { icon: FiGlobe, title: 'Global Talent', desc: 'Access skilled professionals from around the world' },
                  { icon: FiTrendingUp, title: 'Quality Work', desc: 'Only verified freelancers with proven track records' }
                ].map((item, index) => (
                  <div key={index} className="flex gap-4 items-start group">
                    <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-indigo-600 transition-colors duration-300">
                      <item.icon className="text-xl text-indigo-600 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{item.title}</h4>
                      <p className="text-gray-600 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl transform rotate-3"></div>
              <div className="relative bg-white rounded-3xl p-8 shadow-2xl">
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-semibold">J</div>
                      <div>
                        <div className="font-semibold text-gray-900">John D.</div>
                        <div className="text-xs text-gray-500">Web Developer</div>
                      </div>
                    </div>
                    <div className="text-emerald-600 font-bold">$500</div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-2xl border-2 border-emerald-200">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white font-semibold">S</div>
                      <div>
                        <div className="font-semibold text-gray-900">Sarah M.</div>
                        <div className="text-xs text-emerald-600 font-medium">Hired!</div>
                      </div>
                    </div>
                    <div className="text-emerald-600 font-bold">$450</div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center text-white font-semibold">M</div>
                      <div>
                        <div className="font-semibold text-gray-900">Mike R.</div>
                        <div className="text-xs text-gray-500">Full Stack Dev</div>
                      </div>
                    </div>
                    <div className="text-emerald-600 font-bold">$600</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRoLTJ2LTRoMnY0em0wLTZ2LTRoLTJ2NGgyem0tNiA2di00aC00djRoNHptMC02di00aC00djRoNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30"></div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
            Join thousands of clients and freelancers who are already building amazing projects together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="group inline-flex items-center justify-center gap-2 bg-white text-indigo-600 px-8 py-4 rounded-2xl font-semibold hover:bg-gray-100 transition-all duration-300 shadow-2xl"
            >
              Create Free Account
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/gigs"
              className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white px-8 py-4 rounded-2xl font-semibold hover:bg-white/20 transition-all duration-300"
            >
              Browse Gigs
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                <FiBriefcase className="text-xl text-white" />
              </div>
              <span className="text-xl font-bold text-white">GigFlow</span>
            </div>
            <div className="flex gap-8 text-sm">
              <Link to="/gigs" className="hover:text-white transition-colors">Browse Gigs</Link>
              <Link to="/register" className="hover:text-white transition-colors">Sign Up</Link>
              <Link to="/login" className="hover:text-white transition-colors">Login</Link>
            </div>
            <p className="text-sm">
              © 2024 GigFlow. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
