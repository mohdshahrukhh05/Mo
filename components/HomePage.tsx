
import React from 'react';
import { TEAM_MEMBERS, SERVICES } from '../constants';
import type { Translations } from '../types';

interface HomePageProps {
  t: (key: keyof Translations) => string;
}

const HeroSection: React.FC<HomePageProps> = ({ t }) => (
  <section className="bg-blue-600 text-white">
    <div className="container mx-auto px-6 py-20 text-center">
      <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4">{t('appName')}</h1>
      <p className="text-lg md:text-xl text-blue-100">{t('welcome')}</p>
    </div>
  </section>
);

const ServicesSection: React.FC<HomePageProps> = ({ t }) => (
  <section id="services" className="py-16 bg-white">
    <div className="container mx-auto px-6">
      <h2 className="text-3xl font-bold text-center mb-10">{t('ourServices')}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES.map(service => (
          <div key={service.nameKey} className="bg-slate-50 p-6 rounded-lg shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-center justify-center w-16 h-16 bg-blue-600 text-white rounded-full mb-4">
                {service.icon}
            </div>
            <h3 className="text-xl font-bold mb-2">{t(service.nameKey as keyof Translations)}</h3>
            <p className="text-slate-600 mb-4">{t(service.descriptionKey as keyof Translations)}</p>
            <div className="text-lg font-semibold text-blue-600">{t(service.priceKey as keyof Translations)}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const TeamSection: React.FC<HomePageProps> = ({ t }) => (
  <section id="team" className="py-16">
    <div className="container mx-auto px-6">
      <h2 className="text-3xl font-bold text-center mb-10">{t('meetOurTeam')}</h2>
      <div className="flex flex-wrap justify-center gap-8">
        {TEAM_MEMBERS.map(member => (
          <div key={member.name} className="bg-white text-center p-6 rounded-lg shadow-lg w-64">
            <img src={member.avatar} alt={member.name} className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-blue-200" />
            <h3 className="text-xl font-bold">{member.name}</h3>
            <p className="text-slate-500">{t(member.roleKey as keyof Translations)}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const ContactSection: React.FC<HomePageProps> = ({ t }) => (
  <section id="contact" className="py-16 bg-slate-800 text-white">
    <div className="container mx-auto px-6">
      <h2 className="text-3xl font-bold text-center mb-10">{t('contactUs')}</h2>
      <div className="max-w-4xl mx-auto bg-slate-700 p-8 rounded-lg shadow-xl grid md:grid-cols-2 gap-8">
        <div>
          <h3 className="text-2xl font-semibold mb-4 text-blue-300">{t('address')}</h3>
          <p className="text-slate-300 mb-6">{t('addressValue')}</p>
          <h3 className="text-2xl font-semibold mb-4 text-blue-300">Contact Details</h3>
          <p className="text-slate-300"><strong>{t('email')}:</strong> faizanjanseva@gmail.com</p>
          <p className="text-slate-300"><strong>{t('phone')}:</strong> +91 8534983041, +91 9045174146</p>
          <div className="mt-6 flex space-x-4">
              <a href="#" className="text-slate-300 hover:text-blue-400">Instagram</a>
              <a href="#" className="text-slate-300 hover:text-blue-400">WhatsApp</a>
          </div>
        </div>
        <div>
           <iframe
                title="Google Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3508.832269550794!2d78.78310061507797!3d28.84435648243642!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390afbde4aaaaaab%3A0x57388705f15c7e0b!2sNoor%20Nagar%2C%20Moradabad%2C%20Uttar%20Pradesh%20244001%2C%20India!5e0!3m2!1sen!2sus!4v1678886400000"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-lg"
            ></iframe>
        </div>
      </div>
    </div>
  </section>
);


const HomePage: React.FC<HomePageProps> = ({ t }) => {
  return (
    <>
      <HeroSection t={t} />
      <ServicesSection t={t} />
      <TeamSection t={t} />
      <ContactSection t={t} />
    </>
  );
};

export default HomePage;

