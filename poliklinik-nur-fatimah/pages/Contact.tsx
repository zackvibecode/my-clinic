
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageSquare } from 'lucide-react';
import { CLINIC_NAME, ADDRESS, PHONE_NUMBER, EMAIL, OPERATING_HOURS, MAP_URL, getWhatsAppLink, WHATSAPP_APPOINTMENT_MSG } from '../constants';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
        setSubmitted(true);
    }, 500);
  };

  return (
    <div className="pb-20">
      <section className="bg-lightBlue py-16">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-headingText mb-4">Contact Us</h1>
          <p className="text-bodyText max-w-2xl mx-auto">Get in touch with us for enquiries, feedback, or general information.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            
            {/* Contact Details */}
            <div className="space-y-10">
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-headingText">Contact Information</h2>
                <div className="space-y-6">
                   <div className="flex gap-4">
                      <div className="bg-lightBlue p-3 rounded-xl shrink-0">
                         <Phone className="text-medicalBlue" size={24} />
                      </div>
                      <div>
                         <p className="text-sm font-bold text-headingText">Call Us</p>
                         <p className="text-bodyText">{PHONE_NUMBER}</p>
                      </div>
                   </div>
                   <div className="flex gap-4">
                      <div className="bg-lightBlue p-3 rounded-xl shrink-0">
                         <Mail className="text-medicalBlue" size={24} />
                      </div>
                      <div>
                         <p className="text-sm font-bold text-headingText">Email Us</p>
                         <p className="text-bodyText">{EMAIL}</p>
                      </div>
                   </div>
                   <div className="flex gap-4">
                      <div className="bg-lightBlue p-3 rounded-xl shrink-0">
                         <MapPin className="text-medicalBlue" size={24} />
                      </div>
                      <div>
                         <p className="text-sm font-bold text-headingText">Visit Us</p>
                         <p className="text-bodyText leading-relaxed text-sm">{ADDRESS}</p>
                      </div>
                   </div>
                </div>
              </div>

              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-headingText">Operating Hours</h2>
                <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm">
                  <table className="w-full text-sm">
                    <tbody>
                      {OPERATING_HOURS.map((oh, i) => (
                        <tr key={oh.day} className={i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                           <td className="p-4 font-semibold text-headingText">{oh.day}</td>
                           <td className="p-4 text-bodyText text-right">{oh.hours}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Form Section */}
            <div className="lg:col-span-2">
              <div className="bg-white border border-gray-100 rounded-[2.5rem] p-8 md:p-12 custom-shadow h-full">
                {!submitted ? (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <h2 className="text-2xl font-bold text-headingText mb-8">Send Us a Message</h2>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-headingText">Full Name</label>
                        <input 
                          required
                          type="text" 
                          placeholder="Your Name"
                          className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-medicalBlue/20 focus:border-medicalBlue transition-all"
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-headingText">Email Address</label>
                        <input 
                          required
                          type="email" 
                          placeholder="your@email.com"
                          className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-medicalBlue/20 focus:border-medicalBlue transition-all"
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-headingText">Subject</label>
                        <input 
                          required
                          type="text" 
                          placeholder="Enquiry / Feedback"
                          className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-medicalBlue/20 focus:border-medicalBlue transition-all"
                          value={formData.subject}
                          onChange={(e) => setFormData({...formData, subject: e.target.value})}
                        />
                      </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-headingText">Message</label>
                        <textarea 
                          required
                          rows={5}
                          placeholder="How can we help you?"
                          className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-medicalBlue/20 focus:border-medicalBlue transition-all resize-none"
                          value={formData.message}
                          onChange={(e) => setFormData({...formData, message: e.target.value})}
                        ></textarea>
                      </div>
                    <button 
                      type="submit" 
                      className="w-full bg-medicalBlue text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-600 transition-all flex items-center justify-center gap-2"
                    >
                      <Send size={20} /> Send Message
                    </button>
                  </form>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-6 py-12">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
                        <CheckCircle2 className="text-green-600" size={48} />
                    </div>
                    <h2 className="text-3xl font-bold text-headingText">Thank You!</h2>
                    <p className="text-bodyText max-w-sm">We've received your message. Our team will get back to you shortly via the email provided.</p>
                    <div className="pt-8 flex flex-col gap-4 w-full max-w-xs">
                        <button 
                            onClick={() => setSubmitted(false)}
                            className="bg-lightBlue text-medicalBlue font-bold py-3 rounded-xl"
                        >
                            Send another message
                        </button>
                        <a 
                            href={getWhatsAppLink(WHATSAPP_APPOINTMENT_MSG)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold py-3 rounded-xl"
                        >
                            <MessageSquare size={18} /> Chat on WhatsApp
                        </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 md:px-6">
              <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
                  <div>
                    <h2 className="text-3xl font-bold text-headingText">Our Location</h2>
                    <p className="text-bodyText">{ADDRESS}</p>
                  </div>
                  <a 
                    href={MAP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-medicalBlue text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-600 transition-colors"
                  >
                    Open in Google Maps
                  </a>
              </div>
              <div className="w-full h-96 bg-gray-200 rounded-3xl overflow-hidden relative shadow-inner">
                  {/* Placeholder for iframe */}
                  <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-medium">
                      Google Maps Integrated View Placeholder
                  </div>
                  <iframe 
                    title="Clinic Location"
                    className="w-full h-full border-0 relative z-10 opacity-70"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15937.143719114668!2d101.4925763!3d3.0733!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cc52e000000000%3A0x0!2zM8KwMDQnMzQuMCJOIDEwMcKwMjknMzMuMyJF!5e0!3m2!1sen!2smy!4v1620000000000!5m2!1sen!2smy"
                    loading="lazy"
                  ></iframe>
              </div>
          </div>
      </section>
    </div>
  );
};

export default Contact;
