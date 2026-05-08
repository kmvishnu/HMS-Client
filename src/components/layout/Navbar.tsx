import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { User, LogOut, Menu, X, Hotel } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Button from '../ui/Button';

const Navbar: React.FC = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-primary-600 p-2 rounded-xl text-white group-hover:scale-110 transition-transform">
            <Hotel size={24} />
          </div>
          <span className="text-2xl font-display font-bold tracking-tight text-slate-900">
            BookMyStay<span className="text-primary-600">.</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">
            Home
          </Link>
          <Link to="/search" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">
            Explore
          </Link>
          {isAuthenticated && (
            <Link to="/my-bookings" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">
              My Bookings
            </Link>
          )}
        </div>

        {/* Desktop User Actions */}
        <div className="hidden md:flex items-center gap-4">
          {isAuthenticated ? (
            <div className="relative">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-2 p-1.5 rounded-full border border-slate-200 hover:bg-slate-50 transition-all"
              >
                <div className="bg-slate-100 p-2 rounded-full text-slate-600">
                  <User size={18} />
                </div>
                <span className="text-sm font-medium text-slate-700 pr-2">
                  {user?.name?.split(' ')[0]}
                </span>
              </button>

              {isProfileOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setIsProfileOpen(false)}></div>
                  <div className="absolute right-0 mt-3 w-48 rounded-2xl bg-white shadow-xl border border-slate-100 z-20 py-2">
                    <Link
                      to="/my-bookings"
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50 transition-colors"
                      onClick={() => setIsProfileOpen(false)}
                    >
                      <Hotel size={16} /> My Bookings
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        setIsProfileOpen(false);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors text-left"
                    >
                      <LogOut size={16} /> Logout
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link to="/login">
                <Button variant="ghost" size="sm">Login</Button>
              </Link>
              <Link to="/register">
                <Button size="sm">Register</Button>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden p-2 text-slate-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 py-6 px-6 space-y-6">
          <div className="flex flex-col gap-4">
            <Link to="/" className="text-lg font-medium text-slate-700" onClick={() => setIsMenuOpen(false)}>Home</Link>
            <Link to="/search" className="text-lg font-medium text-slate-700" onClick={() => setIsMenuOpen(false)}>Explore</Link>
            {isAuthenticated && (
              <Link to="/my-bookings" className="text-lg font-medium text-slate-700" onClick={() => setIsMenuOpen(false)}>My Bookings</Link>
            )}
          </div>
          <div className="pt-6 border-t border-slate-100">
            {isAuthenticated ? (
              <Button variant="outline" className="w-full" onClick={() => { logout(); setIsMenuOpen(false); }}>Logout</Button>
            ) : (
              <div className="flex flex-col gap-3">
                <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="outline" className="w-full">Login</Button>
                </Link>
                <Link to="/register" onClick={() => setIsMenuOpen(false)}>
                  <Button className="w-full">Register</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
