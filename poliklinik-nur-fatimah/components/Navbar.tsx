
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageSquare } from 'lucide-react';
import { CLINIC_NAME, getWhatsAppLink, WHATSAPP_APPOINTMENT_MSG } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on navigation
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Panel Clinic', path: '/panel' },
    { name: 'Doctors', path: '/doctors' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-white py-5'}`}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-medicalBlue rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">NF</span>
            </div>
            <span className="font-bold text-headingText text-lg md:text-xl tracking-tight uppercase">
              {CLINIC_NAME}
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-medicalBlue ${
                  location.pathname === link.path ? 'text-medicalBlue font-semibold' : 'text-bodyText'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/appointment"
              className="bg-medicalBlue text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-600 transition-all shadow-sm"
            >
              Book Appointment
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={toggleMenu}
            className="lg:hidden p-2 text-headingText focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-white z-40 transition-transform duration-300 lg:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ top: '64px' }}
      >
        <div className="flex flex-col p-6 space-y-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-xl font-medium ${
                location.pathname === link.path ? 'text-medicalBlue' : 'text-headingText'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 flex flex-col gap-4">
             <Link
                to="/appointment"
                className="w-full bg-medicalBlue text-white py-4 rounded-xl text-center font-bold text-lg"
              >
                Book Appointment
              </Link>
              <a
                href={getWhatsAppLink(WHATSAPP_APPOINTMENT_MSG)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full border-2 border-medicalBlue text-medicalBlue py-4 rounded-xl text-center font-bold text-lg flex items-center justify-center gap-2"
              >
                <MessageSquare size={20} />
                WhatsApp Us
              </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
