
import React from 'react';
import { CLINIC_NAME } from '../constants';
import { Heart, Target, Award } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="pb-20">
      <section className="bg-lightBlue py-16">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-headingText mb-4">About Us</h1>
          <p className="text-bodyText max-w-2xl mx-auto">Learn about our journey, our values, and our commitment to your health.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <img 
                src="https://picsum.photos/seed/about-clinic/800/600" 
                alt="Our Clinic" 
                className="rounded-3xl shadow-xl w-full object-cover"
              />
            </div>
            <div className="lg:w-1/2 space-y-6">
              <h2 className="text-3xl font-bold text-headingText">Our Story</h2>
              <p className="text-bodyText leading-relaxed">
                Established with a vision to provide accessible, high-quality primary healthcare, <strong>{CLINIC_NAME}</strong> has grown into a trusted medical hub for the local community. We believe that every patient deserves dedicated time, thorough investigation, and compassionate treatment.
              </p>
              <p className="text-bodyText leading-relaxed">
                Our facility is equipped with modern medical tools to assist our doctors in providing accurate diagnoses. From general illnesses to chronic disease management, we strive to be your first point of contact for all health concerns.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-6">
                <div className="p-4 bg-lightBlue rounded-2xl">
                    <p className="text-2xl font-bold text-medicalBlue">10+</p>
                    <p className="text-sm font-semibold text-headingText">Years Experience</p>
                </div>
                <div className="p-4 bg-lightBlue rounded-2xl">
                    <p className="text-2xl font-bold text-medicalBlue">50k+</p>
                    <p className="text-sm font-semibold text-headingText">Happy Patients</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-lightBlue py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center space-y-4">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm">
                <Heart className="text-medicalBlue" size={36} />
              </div>
              <h3 className="text-xl font-bold text-headingText">Our Mission</h3>
              <p className="text-bodyText text-sm leading-relaxed">
                To deliver patient-centered healthcare through excellence in medical practice, empathy, and professional integrity.
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm">
                <Target className="text-medicalBlue" size={36} />
              </div>
              <h3 className="text-xl font-bold text-headingText">Our Vision</h3>
              <p className="text-bodyText text-sm leading-relaxed">
                To be the leading primary care clinic in Malaysia, recognized for quality medical services and community wellness.
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm">
                <Award className="text-medicalBlue" size={36} />
              </div>
              <h3 className="text-xl font-bold text-headingText">Core Values</h3>
              <p className="text-bodyText text-sm leading-relaxed">
                Integrity in diagnosis, Excellence in service, and Compassion in treatment for every individual who walks through our doors.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
