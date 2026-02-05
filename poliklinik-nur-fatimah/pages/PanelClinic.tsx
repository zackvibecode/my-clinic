
import React from 'react';
import { CLINIC_NAME, getWhatsAppLink, WHATSAPP_PANEL_MSG } from '../constants';
import { Building2, CheckCircle2, FileText, HelpCircle } from 'lucide-react';

const PanelClinic: React.FC = () => {
  return (
    <div className="pb-20">
      <section className="bg-lightBlue py-16">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-headingText mb-4">Panel Clinic Services</h1>
          <p className="text-bodyText max-w-2xl mx-auto">Seamless healthcare solutions for corporate employees and insurance holders.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-headingText">What is a Panel Clinic?</h2>
                <p className="text-bodyText leading-relaxed">
                  A panel clinic is a medical facility appointed by insurance companies or corporations to provide medical services to their employees or policyholders.
                </p>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <CheckCircle2 className="text-medicalBlue shrink-0" />
                    <div>
                      <p className="font-bold text-headingText">Cashless Transactions</p>
                      <p className="text-sm text-bodyText">Eligible patients can receive treatment without upfront payment.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <CheckCircle2 className="text-medicalBlue shrink-0" />
                    <div>
                      <p className="font-bold text-headingText">Simplified Billing</p>
                      <p className="text-sm text-bodyText">We handle the billing directly with your provider.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-lightBlue p-8 rounded-3xl">
                 <Building2 className="text-medicalBlue mb-6" size={64} />
                 <h3 className="text-xl font-bold text-headingText mb-4">Who can use this?</h3>
                 <ul className="space-y-3 text-bodyText text-sm">
                   <li className="flex gap-2"><span>•</span> <span>Corporate Employees</span></li>
                   <li className="flex gap-2"><span>•</span> <span>Insurance Policy Holders</span></li>
                   <li className="flex gap-2"><span>•</span> <span>Goverment Servants (GL)</span></li>
                   <li className="flex gap-2"><span>•</span> <span>Third Party Administrators (TPAs)</span></li>
                 </ul>
              </div>
            </div>

            <div className="bg-white border border-gray-100 rounded-[2.5rem] p-8 md:p-12 custom-shadow mb-20">
                <h2 className="text-2xl font-bold text-headingText mb-8 flex items-center gap-3">
                    <FileText className="text-medicalBlue" /> What Patients Should Bring
                </h2>
                <div className="grid sm:grid-cols-2 gap-8">
                    <div className="bg-lightBlue p-6 rounded-2xl">
                        <h4 className="font-bold text-headingText mb-2">Compulsory</h4>
                        <ul className="space-y-2 text-sm text-bodyText">
                            <li>• Original MyKad (NRIC)</li>
                            <li>• Employee ID Card</li>
                            <li>• Physical or Digital Panel Card</li>
                        </ul>
                    </div>
                    <div className="bg-lightBlue p-6 rounded-2xl">
                        <h4 className="font-bold text-headingText mb-2">Optional / As Needed</h4>
                        <ul className="space-y-2 text-sm text-bodyText">
                            <li>• Guarantee Letter (GL)</li>
                            <li>• Referral Letter from Specialist</li>
                            <li>• Authorization from HR</li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className="text-center bg-headingText text-white p-12 rounded-[2.5rem]">
                <HelpCircle className="mx-auto mb-6 text-medicalBlue" size={48} />
                <h2 className="text-3xl font-bold mb-4">Corporate Partnership Enquiry</h2>
                <p className="text-gray-300 mb-8 max-w-xl mx-auto">
                    Interested in listing {CLINIC_NAME} as your company's official panel clinic? Contact our administration today.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                    <a href={getWhatsAppLink(WHATSAPP_PANEL_MSG)} target="_blank" rel="noopener noreferrer" className="bg-[#25D366] text-white px-8 py-4 rounded-xl font-bold hover:opacity-90 transition-opacity flex items-center gap-2">
                        Enquire via WhatsApp
                    </a>
                    <a href="mailto:admin@nurfatimah.com.my" className="bg-medicalBlue text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-600 transition-colors">
                        Send Email
                    </a>
                </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PanelClinic;
