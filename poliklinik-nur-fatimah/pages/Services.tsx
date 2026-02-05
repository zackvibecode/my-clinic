
import React from 'react';
import { Link } from 'react-router-dom';
import { Stethoscope, Activity, Scissors, Syringe, ClipboardList, BriefcaseMedical } from 'lucide-react';

const Services: React.FC = () => {
  const serviceCategories = [
    {
      title: "General Healthcare",
      icon: <Stethoscope size={24} className="text-medicalBlue" />,
      items: [
        "Common Cold, Flu & Fever",
        "Respiratory Infections",
        "Digestive Issues",
        "Allergies & Skin Conditions",
        "Chronic Disease Management (Diabetes, Hypertension)",
        "Asthma Management"
      ]
    },
    {
      title: "Health Screenings",
      icon: <ClipboardList size={24} className="text-medicalBlue" />,
      items: [
        "Basic Medical Check-up",
        "Comprehensive Blood Screening",
        "Pre-employment Check-up",
        "University Entry Health Form",
        "Fomema (Work Permit for Foreigners)",
        "Cancer Marker Screenings"
      ]
    },
    {
        title: "Minor Procedures",
        icon: <Scissors size={24} className="text-medicalBlue" />,
        items: [
          "Wound Dressing & Suturing",
          "Nebulizer for Asthma",
          "Injections & Infusions",
          "Small Cyst/Abscess Removals",
          "Ear Syringing",
          "Ingrown Toenail Management"
        ]
    },
    {
        title: "Preventive & Family",
        icon: <Activity size={24} className="text-medicalBlue" />,
        items: [
          "Childhood Immunizations",
          "Adult Vaccinations (Flu, Hepatitis, etc.)",
          "Women's Health (Pap Smear, etc.)",
          "Men's Health",
          "Family Planning Consultation",
          "Nutritional Counseling"
        ]
    }
  ];

  return (
    <div className="pb-20">
      <section className="bg-lightBlue py-16">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-headingText mb-4">Our Services</h1>
          <p className="text-bodyText max-w-2xl mx-auto">Comprehensive medical care tailored for every member of your family.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-10">
            {serviceCategories.map((cat, i) => (
              <div key={i} className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-lightBlue rounded-xl">
                    {cat.icon}
                  </div>
                  <h2 className="text-2xl font-bold text-headingText">{cat.title}</h2>
                </div>
                <ul className="grid sm:grid-cols-2 gap-4 mb-8">
                  {cat.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-bodyText">
                      <div className="w-1.5 h-1.5 bg-medicalBlue rounded-full mt-1.5 shrink-0"></div>
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/appointment"
                  className="inline-flex items-center gap-2 text-medicalBlue font-bold hover:underline"
                >
                  Book this service <Activity size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-lightBlue rounded-[40px] mx-4 md:mx-6">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="max-w-3xl mx-auto">
             <div className="w-16 h-16 bg-medicalBlue rounded-full flex items-center justify-center mx-auto mb-6">
                <BriefcaseMedical className="text-white" size={32} />
             </div>
             <h2 className="text-3xl font-bold text-headingText mb-4">Corporate & Panel Services</h2>
             <p className="text-bodyText mb-8">
               We partner with various insurance providers and corporations to provide seamless healthcare for employees. If you are representing a company, visit our panel clinic page.
             </p>
             <Link to="/panel" className="bg-medicalBlue text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-600 transition-colors shadow-lg inline-block">
                View Panel Partners
             </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
