
import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, Mail, MessageSquare, ExternalLink } from 'lucide-react';
import { CLINIC_NAME, ADDRESS, PHONE_NUMBER, EMAIL, OPERATING_HOURS, getWhatsAppLink, WHATSAPP_APPOINTMENT_MSG, MAP_URL } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-headingText text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Clinic Info */}
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold mb-4">{CLINIC_NAME}</h3>
              <p className="text-gray-300 leading-relaxed text-sm">
                Providing quality and compassionate primary care for families in Shah Alam and surrounding areas. Our mission is to ensure every patient receives professional attention.
              </p>
            </div>
            <div className="flex flex-col space-y-3">
              <a href={getWhatsAppLink(WHATSAPP_APPOINTMENT_MSG)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#25D366] text-white px-4 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity w-fit text-sm">
                <MessageSquare size={18} />
                WhatsApp Appointment
              </a>
              <a href={`tel:${PHONE_NUMBER}`} className="inline-flex items-center gap-2 border border-gray-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-gray-800 transition-colors w-fit text-sm">
                <Phone size={18} />
                Call: {PHONE_NUMBER}
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-gray-300 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-white transition-colors">Our Services</Link></li>
              <li><Link to="/panel" className="text-gray-300 hover:text-white transition-colors">Panel Partners</Link></li>
              <li><Link to="/doctors" className="text-gray-300 hover:text-white transition-colors">Our Doctors</Link></li>
              <li><Link to="/faq" className="text-gray-300 hover:text-white transition-colors">FAQs</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6">Find Us</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 items-start">
                <MapPin className="text-medicalBlue shrink-0 mt-1" size={20} />
                <span className="text-gray-300 text-sm">{ADDRESS}</span>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="text-medicalBlue shrink-0" size={20} />
                <span className="text-gray-300 text-sm">{EMAIL}</span>
              </li>
              <li className="pt-2">
                <a 
                  href={MAP_URL}
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-2 text-medicalBlue font-semibold hover:underline text-sm"
                >
                  Get Directions <ExternalLink size={14} />
                </a>
              </li>
            </ul>
          </div>

          {/* Operating Hours Summary */}
          <div>
            <h4 className="text-lg font-bold mb-6">Clinic Hours</h4>
            <ul className="space-y-2">
              {OPERATING_HOURS.slice(0, 7).map((oh) => (
                <li key={oh.day} className="flex justify-between text-sm text-gray-300 border-b border-gray-700 pb-1">
                  <span>{oh.day}</span>
                  <span className="font-medium text-white">{oh.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8 mt-12 flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
          <p>© {new Date().getFullYear()} {CLINIC_NAME}. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
             <Link to="/appointment" className="hover:text-white">Terms of Use</Link>
             <Link to="/appointment" className="hover:text-white">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
