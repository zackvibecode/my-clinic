
import React from 'react';
import Accordion from '../components/Accordion';
import { CLINIC_NAME } from '../constants';
import { HelpCircle } from 'lucide-react';

const FAQ: React.FC = () => {
  const faqs = [
    {
      title: "Do I need an appointment to visit the clinic?",
      content: "Walk-ins are welcome for general consultations. However, we recommend booking an appointment for specific screenings, vaccinations, or procedures to ensure minimal waiting time."
    },
    {
      title: "What are your operating hours?",
      content: `We are open Monday to Friday from 8:00 AM to 10:00 PM. On Saturdays, we operate from 9:00 AM to 9:00 PM, and on Sundays from 9:00 AM to 5:00 PM.`
    },
    {
      title: "How do I check if my company panel is accepted?",
      content: "You can check our Panel Clinic page for common partners. Alternatively, call us at our hotline or present your employee ID card at the reception for verification."
    },
    {
        title: "What documents should I bring as a panel patient?",
        content: "Please bring your original NRIC (MyKad) or Passport, along with your physical or digital employee ID card and your panel membership card (if applicable)."
    },
    {
        title: "Do you offer FOMEMA check-ups for foreign workers?",
        content: "Yes, we are a certified FOMEMA panel clinic. Please bring the employer details and worker's passport. Appointments for FOMEMA are encouraged."
    },
    {
        title: "Can I get my medical report on the same day?",
        content: "Basic physical check-up reports can often be provided on the same day. However, for reports requiring lab blood tests, it usually takes 24-48 hours for processing."
    },
    {
        title: "Do you provide home visit services?",
        content: "Currently, we operate primarily at our clinic facility. In exceptional cases for local residents, please call us to discuss availability."
    },
    {
        title: "What forms of payment do you accept?",
        content: "We accept cash, most major credit/debit cards (Visa/Mastercard), and major e-wallets (Touch 'n Go, GrabPay, Boost)."
    }
  ];

  return (
    <div className="pb-20">
      <section className="bg-lightBlue py-16">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-headingText mb-4">Frequently Asked Questions</h1>
          <p className="text-bodyText max-w-2xl mx-auto">Common questions about visiting {CLINIC_NAME}.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-4 mb-10 pb-6 border-b border-gray-100">
                <div className="bg-medicalBlue p-2 rounded-lg">
                    <HelpCircle className="text-white" size={24} />
                </div>
                <h2 className="text-2xl font-bold text-headingText tracking-tight">General & Billing Questions</h2>
            </div>
            <Accordion items={faqs} />
            
            <div className="mt-16 p-10 bg-lightBlue rounded-3xl text-center">
                <h3 className="text-xl font-bold text-headingText mb-4">Still have questions?</h3>
                <p className="text-bodyText mb-8">Our friendly team is ready to help you with any specific enquiries.</p>
                <div className="flex flex-wrap justify-center gap-4">
                    <a href="/#/contact" className="bg-medicalBlue text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-600 transition-colors">
                        Contact Us
                    </a>
                    <a href={`tel:+60XXXXXXXXX`} className="bg-white text-medicalBlue border border-medicalBlue px-8 py-3 rounded-xl font-bold hover:bg-gray-50 transition-colors">
                        Call +60XXXXXXXXX
                    </a>
                </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
