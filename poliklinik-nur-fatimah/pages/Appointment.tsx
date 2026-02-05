
import React, { useState } from 'react';
import { Calendar, Clock, User, Phone, FileText, CheckCircle2, MessageSquare, RefreshCcw } from 'lucide-react';
import { CLINIC_NAME, WHATSAPP_NUMBER } from '../constants';

const services = [
  "General Consultation",
  "Fever / Flu / Cough",
  "Minor Procedure (Stitching/Dressing)",
  "Health Screening / Blood Test",
  "Vaccination / Immunization",
  "Fomema Check-up",
  "Chronic Disease Management",
  "Maternal & Child Care",
  "Others"
];

const Appointment: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    time: '',
    notes: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name) newErrors.name = "Full name is required";
    if (!formData.phone) {
        newErrors.phone = "Phone number is required";
    } else if (!/^(\+60|0)1[0-9]-?[0-9]{7,8}$/.test(formData.phone)) {
        newErrors.phone = "Invalid Malaysia phone format";
    }
    if (!formData.service) newErrors.service = "Please select a service";
    if (!formData.date) newErrors.date = "Please select a preferred date";
    if (!formData.time) newErrors.time = "Please select a preferred time";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
        setSubmitted(true);
    }
  };

  const generateWhatsAppLink = () => {
    const message = `*Appointment Request - ${CLINIC_NAME}*
------------------------------
*Name:* ${formData.name}
*Phone:* ${formData.phone}
*Service:* ${formData.service}
*Date:* ${formData.date}
*Time:* ${formData.time}
*Notes:* ${formData.notes || 'N/A'}
------------------------------
Please confirm my slot. Thank you.`;

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  const resetForm = () => {
    setFormData({
        name: '',
        phone: '',
        service: '',
        date: '',
        time: '',
        notes: ''
    });
    setSubmitted(false);
    setErrors({});
  };

  return (
    <div className="pb-20">
      <section className="bg-lightBlue py-16">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-headingText mb-4">Book An Appointment</h1>
          <p className="text-bodyText max-w-2xl mx-auto">Fill in the details below to request your preferred slot. We will confirm with you shortly.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-2xl mx-auto">
             <div className="bg-white border border-gray-100 rounded-[2.5rem] p-8 md:p-12 custom-shadow">
                {!submitted ? (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name */}
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-headingText flex items-center gap-2">
                            <User size={16} /> Full Name <span className="text-red-500">*</span>
                        </label>
                        <input 
                            type="text" 
                            placeholder="e.g. Ahmad bin Ali"
                            className={`w-full px-5 py-4 rounded-xl border ${errors.name ? 'border-red-500' : 'border-gray-200'} focus:outline-none focus:ring-2 focus:ring-medicalBlue/20 transition-all`}
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                        />
                        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                    </div>

                    {/* Phone */}
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-headingText flex items-center gap-2">
                            <Phone size={16} /> Phone Number <span className="text-red-500">*</span>
                        </label>
                        <input 
                            type="tel" 
                            placeholder="e.g. 0123456789"
                            className={`w-full px-5 py-4 rounded-xl border ${errors.phone ? 'border-red-500' : 'border-gray-200'} focus:outline-none focus:ring-2 focus:ring-medicalBlue/20 transition-all`}
                            value={formData.phone}
                            onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        />
                        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                    </div>

                    {/* Service */}
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-headingText flex items-center gap-2">
                            <FileText size={16} /> Service Needed <span className="text-red-500">*</span>
                        </label>
                        <select 
                            className={`w-full px-5 py-4 rounded-xl border ${errors.service ? 'border-red-500' : 'border-gray-200'} focus:outline-none focus:ring-2 focus:ring-medicalBlue/20 transition-all bg-white`}
                            value={formData.service}
                            onChange={(e) => setFormData({...formData, service: e.target.value})}
                        >
                            <option value="">Select a service</option>
                            {services.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                        {errors.service && <p className="text-red-500 text-xs mt-1">{errors.service}</p>}
                    </div>

                    {/* Date & Time */}
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-headingText flex items-center gap-2">
                                <Calendar size={16} /> Preferred Date <span className="text-red-500">*</span>
                            </label>
                            <input 
                                type="date" 
                                className={`w-full px-5 py-4 rounded-xl border ${errors.date ? 'border-red-500' : 'border-gray-200'} focus:outline-none focus:ring-2 focus:ring-medicalBlue/20 transition-all bg-white`}
                                value={formData.date}
                                min={new Date().toISOString().split('T')[0]}
                                onChange={(e) => setFormData({...formData, date: e.target.value})}
                            />
                            {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date}</p>}
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-headingText flex items-center gap-2">
                                <Clock size={16} /> Preferred Time <span className="text-red-500">*</span>
                            </label>
                            <input 
                                type="time" 
                                className={`w-full px-5 py-4 rounded-xl border ${errors.time ? 'border-red-500' : 'border-gray-200'} focus:outline-none focus:ring-2 focus:ring-medicalBlue/20 transition-all bg-white`}
                                value={formData.time}
                                onChange={(e) => setFormData({...formData, time: e.target.value})}
                            />
                            {errors.time && <p className="text-red-500 text-xs mt-1">{errors.time}</p>}
                        </div>
                    </div>

                    {/* Notes */}
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-headingText">Special Notes (Optional)</label>
                        <textarea 
                            rows={3}
                            placeholder="Symptoms, previous treatment, or specific requests..."
                            className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-medicalBlue/20 transition-all resize-none"
                            value={formData.notes}
                            onChange={(e) => setFormData({...formData, notes: e.target.value})}
                        ></textarea>
                    </div>

                    <button 
                        type="submit"
                        className="w-full bg-medicalBlue text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-600 transition-all shadow-lg"
                    >
                        Submit Request
                    </button>
                  </form>
                ) : (
                  <div className="flex flex-col items-center text-center py-10">
                     <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-8">
                        <CheckCircle2 className="text-green-600" size={48} />
                     </div>
                     <h2 className="text-3xl font-bold text-headingText mb-4">Request Received!</h2>
                     <p className="text-bodyText mb-10 max-w-sm">
                        Thank you for your appointment request. For a faster response, please click the button below to send your details to us via WhatsApp.
                     </p>
                     
                     <div className="w-full space-y-4">
                        <a 
                            href={generateWhatsAppLink()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-3 bg-[#25D366] text-white w-full py-4 rounded-xl font-bold text-lg shadow-lg hover:opacity-90 transition-opacity"
                        >
                            <MessageSquare size={24} /> Send via WhatsApp
                        </a>
                        <button 
                            onClick={resetForm}
                            className="flex items-center justify-center gap-2 text-medicalBlue font-bold w-full py-4 rounded-xl hover:bg-lightBlue transition-all"
                        >
                            <RefreshCcw size={18} /> Reset Form
                        </button>
                     </div>
                  </div>
                )}
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Appointment;
