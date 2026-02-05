
import React from 'react';
import { Link } from 'react-router-dom';
import { Award, User, Stethoscope, Mail } from 'lucide-react';
import { CLINIC_NAME } from '../constants';

const Doctors: React.FC = () => {
  const doctors = [
    {
      name: "Dr. Nurul Fatimah Binti Abdullah",
      title: "Senior General Practitioner",
      qual: "MBBS (Malaya), Diploma in Family Medicine",
      area: "Family Medicine, Chronic Disease Management",
      img: "https://picsum.photos/seed/doc-1/400/500"
    },
    {
      name: "Dr. Ahmad Ridzuan",
      title: "Medical Officer",
      qual: "MBBS (UKM), Certified FOMEMA Doctor",
      area: "Occupational Health, Minor Surgery",
      img: "https://picsum.photos/seed/doc-2/400/500"
    },
    {
      name: "Dr. Siti Aminah",
      title: "General Practitioner",
      qual: "MD (USM), Maternal & Child Health Specialist",
      area: "Pediatrics, Women's Wellness",
      img: "https://picsum.photos/seed/doc-3/400/500"
    }
  ];

  return (
    <div className="pb-20">
      <section className="bg-lightBlue py-16">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-headingText mb-4">Our Doctors</h1>
          <p className="text-bodyText max-w-2xl mx-auto">Meet our dedicated team of medical professionals committed to your wellbeing.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {doctors.map((doc, i) => (
              <div key={i} className="group bg-white rounded-3xl overflow-hidden border border-gray-100 custom-shadow">
                <div className="aspect-[4/5] relative overflow-hidden">
                  <img 
                    src={doc.img} 
                    alt={doc.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur p-2 rounded-xl">
                     <Award className="text-medicalBlue" size={24} />
                  </div>
                </div>
                <div className="p-8 space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-headingText mb-1">{doc.name}</h3>
                    <p className="text-medicalBlue text-sm font-bold uppercase tracking-wide">{doc.title}</p>
                  </div>
                  <div className="space-y-3">
                    <div className="flex gap-3 text-sm">
                        <Stethoscope className="text-gray-400 shrink-0" size={18} />
                        <span className="text-bodyText"><strong>Care:</strong> {doc.area}</span>
                    </div>
                    <div className="flex gap-3 text-sm">
                        <User className="text-gray-400 shrink-0" size={18} />
                        <span className="text-bodyText italic">{doc.qual}</span>
                    </div>
                  </div>
                  <Link 
                    to="/appointment" 
                    className="block w-full text-center bg-lightBlue text-medicalBlue py-3 rounded-xl font-bold hover:bg-medicalBlue hover:text-white transition-all"
                  >
                    Request Appointment
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 p-8 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
            <div className="max-w-3xl mx-auto text-center space-y-4">
              <h3 className="text-xl font-bold text-headingText">Important Note</h3>
              <p className="text-bodyText text-sm italic leading-relaxed">
                Doctor availability is subject to change based on duty schedules and rotation. While we aim to accommodate specific requests, patients may be seen by another qualified doctor on duty for immediate care. For specific procedures, please call ahead to confirm the presence of the respective doctor.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Doctors;
