
import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Clock, Users, ChevronRight, Phone, MessageSquare, Star } from 'lucide-react';
import { CLINIC_NAME, getWhatsAppLink, WHATSAPP_APPOINTMENT_MSG, PHONE_NUMBER } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section with Custom Background Image */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Latar belakang - Menggunakan imej yang menyerupai komposisi gambar yang anda berikan */}
        <div 
          className="absolute inset-0 bg-cover bg-no-repeat z-0"
          style={{ 
            backgroundImage: `url('https://gemini.google.com/share/fa763a202e6a')`,
            backgroundPosition: 'right 35% center'
          }}
        >
          {/* Overlay kontras untuk memastikan teks di sebelah kiri sentiasa jelas */}
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 md:via-white/20 to-transparent z-10"></div>
        </div>

        <div className="container mx-auto px-4 md:px-8 relative z-20">
          <div className="max-w-2xl space-y-8 py-20 lg:py-32">
            <div className="flex items-center gap-2 px-4 py-2 bg-medicalBlue/10 border border-medicalBlue/20 rounded-full w-fit">
              <Star className="text-yellow-500 fill-yellow-500" size={14} />
              <span className="text-medicalBlue text-xs font-bold uppercase tracking-widest">Klinik Keluarga No. 1 di Shah Alam</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-extrabold text-headingText leading-[1.05] tracking-tight">
              Kesihatan Anda, <br />
              <span className="text-medicalBlue italic">Amanah Kami.</span>
            </h1>
            
            <p className="text-xl text-bodyText leading-relaxed max-w-lg font-medium">
              Selamat datang ke {CLINIC_NAME}. Kami menyediakan perkhidmatan perubatan profesional dengan sentuhan kasih sayang untuk kesejahteraan anda sekeluarga.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 pt-4">
              <Link
                to="/appointment"
                className="bg-medicalBlue text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-blue-600 transition-all shadow-2xl shadow-medicalBlue/30 flex items-center justify-center gap-3 group"
              >
                Tempah Slot Sekarang 
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href={getWhatsAppLink(WHATSAPP_APPOINTMENT_MSG)}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/90 backdrop-blur-sm text-medicalBlue border-2 border-medicalBlue px-10 py-5 rounded-2xl font-bold text-lg hover:bg-lightBlue transition-all flex items-center justify-center gap-3"
              >
                <MessageSquare size={20} /> Tanya Kami
              </a>
            </div>

            {/* Jam Operasi Ringkas di Hero */}
            <div className="pt-10 flex items-center gap-6 border-t border-gray-100 w-fit">
                <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-bold text-headingText uppercase tracking-wider">Dibuka Sekarang</span>
                </div>
                <div className="h-4 w-px bg-gray-200"></div>
                <div className="text-sm text-bodyText">
                    Isnin - Jumaat: <span className="font-bold text-headingText">8 pagi - 10 malam</span>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-5xl">
          <div className="mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-headingText mb-4">Kenapa Pesakit Memilih Kami?</h2>
            <div className="w-24 h-1.5 bg-medicalBlue mx-auto rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            <div className="p-10 rounded-[2.5rem] border border-gray-100 hover:border-medicalBlue/30 transition-all bg-white custom-shadow group hover:-translate-y-2">
              <div className="w-20 h-20 bg-lightBlue rounded-3xl flex items-center justify-center mx-auto mb-8 group-hover:rotate-6 transition-transform">
                <ShieldCheck className="text-medicalBlue" size={40} />
              </div>
              <h3 className="text-2xl font-bold text-headingText mb-4">Doktor Berpengalaman</h3>
              <p className="text-bodyText leading-relaxed">
                Pasukan perubatan kami mempunyai kepakaran bertahun-tahun dalam menangani pelbagai kes perubatan am dan kronik.
              </p>
            </div>
            <div className="p-10 rounded-[2.5rem] border border-gray-100 hover:border-medicalBlue/30 transition-all bg-white custom-shadow group hover:-translate-y-2">
              <div className="w-20 h-20 bg-lightBlue rounded-3xl flex items-center justify-center mx-auto mb-8 group-hover:rotate-6 transition-transform">
                <Clock className="text-medicalBlue" size={40} />
              </div>
              <h3 className="text-2xl font-bold text-headingText mb-4">Servis Pantas</h3>
              <p className="text-bodyText leading-relaxed">
                Kami faham masa anda berharga. Sistem janji temu kami direka untuk meminimakan masa menunggu anda di klinik.
              </p>
            </div>
            <div className="p-10 rounded-[2.5rem] border border-gray-100 hover:border-medicalBlue/30 transition-all bg-white custom-shadow group hover:-translate-y-2">
              <div className="w-20 h-20 bg-lightBlue rounded-3xl flex items-center justify-center mx-auto mb-8 group-hover:rotate-6 transition-transform">
                <Users className="text-medicalBlue" size={40} />
              </div>
              <h3 className="text-2xl font-bold text-headingText mb-4">Layanan Mesra</h3>
              <p className="text-bodyText leading-relaxed">
                Kakitangan kami sentiasa bersedia membantu dengan senyuman, memastikan anda berasa selesa seperti di rumah sendiri.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Services Preview */}
      <section className="py-24 bg-lightBlue rounded-[3rem] md:rounded-[5rem] mx-4 md:mx-6 mb-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl text-left">
              <h2 className="text-3xl lg:text-5xl font-bold text-headingText mb-6 tracking-tight">Kepakaran Kami</h2>
              <p className="text-bodyText text-lg">Menyediakan penyelesaian perubatan menyeluruh mengikut keperluan kesihatan anda.</p>
            </div>
            <Link to="/services" className="bg-white text-medicalBlue px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-medicalBlue hover:text-white transition-all shadow-sm">
              Semua Perkhidmatan <ChevronRight size={18} />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Rawatan Umum", desc: "Pemeriksaan untuk demam, batuk, selesema dan jangkitan kuman.", icon: "🩺" },
              { title: "Kecederaan & Luka", desc: "Cuci luka, jahitan minor, dan rawatan kecemasan ringan.", icon: "🩹" },
              { title: "Saringan Darah", desc: "Ujian darah penuh untuk kolesterol, kencing manis dan fungsi organ.", icon: "🔬" },
              { title: "Imunisasi", desc: "Vaksinasi bayi, kanak-kanak dan suntikan influenza untuk dewasa.", icon: "💉" },
            ].map((service, i) => (
              <div key={i} className="bg-white p-8 rounded-[2rem] shadow-sm border border-transparent hover:border-medicalBlue/20 transition-all group">
                <div className="text-5xl mb-6">{service.icon}</div>
                <h3 className="text-2xl font-bold text-headingText mb-3">{service.title}</h3>
                <p className="text-bodyText text-sm mb-8 leading-relaxed font-medium">{service.desc}</p>
                <Link to="/appointment" className="text-medicalBlue font-bold flex items-center gap-2 group-hover:gap-3 transition-all">
                  Tempah Sekarang <ChevronRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-headingText rounded-[4rem] p-12 md:p-24 text-center text-white relative overflow-hidden shadow-2xl">
             <div className="relative z-10 max-w-3xl mx-auto space-y-10">
                <h2 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight">Kesihatan Adalah <br /><span className="text-medicalBlue italic">Kekayaan Sebenar.</span></h2>
                <p className="text-gray-300 text-xl max-w-xl mx-auto font-medium">Jangan tunggu sehingga sakit. Mulakan pemeriksaan rutin anda hari ini bersama kami.</p>
                <div className="flex flex-wrap justify-center gap-6">
                   <a href={`tel:${PHONE_NUMBER}`} className="bg-white text-medicalBlue px-12 py-6 rounded-2xl font-bold text-xl flex items-center gap-4 hover:scale-105 transition-transform">
                      <Phone size={24} /> Hubungi Klinik
                   </a>
                   <Link to="/appointment" className="bg-medicalBlue text-white px-12 py-6 rounded-2xl font-bold text-xl hover:bg-blue-600 transition-all shadow-lg shadow-medicalBlue/20 hover:scale-105">
                      Tempah Slot
                   </Link>
                </div>
             </div>
             {/* Abstract design elements */}
             <div className="absolute top-0 right-0 w-96 h-96 bg-medicalBlue/10 rounded-full blur-3xl -mr-48 -mt-48"></div>
             <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -ml-48 -mb-48"></div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
