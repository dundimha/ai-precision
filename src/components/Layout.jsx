import { Outlet, Link, useNavigate } from 'react-router-dom';
import { Shield, Menu, X, LogOut, User } from 'lucide-react';
import { useState } from 'react';

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white font-sans selection:bg-purple-500/30">
      <nav className="sticky top-0 z-50 bg-[#0a0a0f]/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl group-hover:shadow-[0_0_15px_rgba(168,85,247,0.5)] transition-all duration-300">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
                DeepShield AI
              </span>
            </Link>
            
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <Link to="/" className="hover:text-purple-400 transition-colors px-3 py-2 rounded-md text-sm font-medium">Home</Link>
                <Link to="/about" className="hover:text-purple-400 transition-colors px-3 py-2 rounded-md text-sm font-medium">About</Link>
                <Link to="/contact" className="hover:text-purple-400 transition-colors px-3 py-2 rounded-md text-sm font-medium">Contact</Link>
                {user ? (
                  <div className="flex items-center gap-2 relative">
                    <Link to="/dashboard" className="hover:text-purple-400 transition-colors px-3 py-2 rounded-md text-sm font-medium">Dashboard</Link>
                    
                    <button 
                      onClick={() => setIsProfileOpen(!isProfileOpen)} 
                      className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full ml-2 hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                    >
                      <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-full p-1">
                        <User className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-sm font-medium text-gray-200">{user.name}</span>
                    </button>

                    {isProfileOpen && (
                      <>
                        <div className="fixed inset-0 z-40" onClick={() => setIsProfileOpen(false)}></div>
                        <div className="absolute right-0 top-full mt-2 w-56 bg-[#0a0a0f] border border-white/10 rounded-xl shadow-2xl py-2 z-50">
                          <div className="px-4 py-3 border-b border-white/10 mb-2">
                            <p className="text-sm font-medium text-white">{user.name}</p>
                            <p className="text-xs text-gray-400 truncate mt-1">{user.email}</p>
                          </div>
                          <button 
                            onClick={() => { setIsProfileOpen(false); handleLogout(); }} 
                            className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-400 hover:bg-white/5 transition-colors"
                          >
                            <LogOut className="w-4 h-4" /> Logout
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                ) : (
                  <>
                    <Link to="/demo" className="hover:text-purple-400 transition-colors px-3 py-2 rounded-md text-sm font-medium">Try Demo</Link>
                    <Link to="/login" className="hover:text-purple-400 transition-colors px-3 py-2 rounded-md text-sm font-medium">Login</Link>
                    <Link to="/register" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-[0_0_15px_rgba(168,85,247,0.3)] hover:shadow-[0_0_25px_rgba(168,85,247,0.5)]">
                      Get Started
                    </Link>
                  </>
                )}
              </div>
            </div>
            
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-300 hover:text-white p-2">
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-[#0a0a0f] border-b border-white/10">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link to="/" className="block hover:bg-white/5 px-3 py-2 rounded-md text-base font-medium">Home</Link>
              <Link to="/about" className="block hover:bg-white/5 px-3 py-2 rounded-md text-base font-medium">About</Link>
              <Link to="/contact" className="block hover:bg-white/5 px-3 py-2 rounded-md text-base font-medium">Contact</Link>
              {user ? (
                <>
                  <div className="px-3 py-3 mb-2 border-b border-white/10 flex items-center gap-3">
                    <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-full p-2">
                      <User className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-white">{user.name}</div>
                      <div className="text-xs text-gray-400">{user.email}</div>
                    </div>
                  </div>
                  <Link to="/dashboard" className="block hover:bg-white/5 px-3 py-2 rounded-md text-base font-medium">Dashboard</Link>
                  <button onClick={handleLogout} className="block w-full text-left hover:bg-white/5 px-3 py-2 rounded-md text-base font-medium text-red-400">Logout</button>
                </>
              ) : (
                <>
                  <Link to="/demo" className="block hover:bg-white/5 px-3 py-2 rounded-md text-base font-medium">Try Demo</Link>
                  <Link to="/login" className="block hover:bg-white/5 px-3 py-2 rounded-md text-base font-medium">Login</Link>
                  <Link to="/register" className="block hover:bg-white/5 px-3 py-2 rounded-md text-base font-medium text-purple-400">Get Started</Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>

      <main>
        <Outlet />
      </main>

      <footer className="border-t border-white/10 bg-[#0a0a0f] py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-purple-500" />
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
              DeepShield AI
            </span>
          </div>
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} DeepShield AI. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link to="#" className="text-gray-400 hover:text-white transition-colors">Twitter</Link>
            <Link to="#" className="text-gray-400 hover:text-white transition-colors">GitHub</Link>
            <Link to="#" className="text-gray-400 hover:text-white transition-colors">LinkedIn</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
