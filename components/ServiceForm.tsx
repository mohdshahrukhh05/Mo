
import React, { useState } from 'react';
import type { Translations, ServiceRequest } from '../types';
import { SERVICES } from '../constants';

interface ServiceFormProps {
  t: (key: keyof Translations) => string;
  onSubmit: (request: Omit<ServiceRequest, 'id' | 'status' | 'timestamp'>) => string;
}

const ThankYouCard: React.FC<{ t: (key: keyof Translations) => string; requestId: string }> = ({ t, requestId }) => (
    <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-6 rounded-lg shadow-md text-center">
        <h3 className="text-2xl font-bold mb-2">{t('thankYou')}</h3>
        <p className="mb-4">{t('applicationReceived')}</p>
        <p className="font-semibold">{t('yourRequestId')}</p>
        <p className="text-2xl font-mono bg-green-200 inline-block px-4 py-2 rounded my-2">{requestId}</p>
        <p className="text-sm">{t('keepIdSafe')}</p>
    </div>
);

const ServiceForm: React.FC<ServiceFormProps> = ({ t, onSubmit }) => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [service, setService] = useState('');
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && contact && service) {
      const newId = onSubmit({ name, contact, service });
      setSubmittedId(newId);
      setName('');
      setContact('');
      setService('');
    }
  };

  if (submittedId) {
    return (
      <div className="max-w-md mx-auto p-4 sm:p-6 lg:p-8">
        <ThankYouCard t={t} requestId={submittedId} />
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto p-4 sm:p-6 lg:p-8 bg-white rounded-xl shadow-lg">
      <h2 className="text-3xl font-bold text-center mb-6 text-slate-800">{t('serviceApplicationForm')}</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-700">{t('fullName')}</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
        </div>
        <div>
          <label htmlFor="contact" className="block text-sm font-medium text-slate-700">{t('contactNumber')}</label>
          <input
            type="tel"
            id="contact"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            required
            className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
        </div>
        <div>
          <label htmlFor="service" className="block text-sm font-medium text-slate-700">{t('selectService')}</label>
          <select
            id="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            required
            className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          >
            <option value="" disabled>{t('selectService')}</option>
            {SERVICES.map(s => (
              <option key={s.nameKey} value={t(s.nameKey as keyof Translations)}>{t(s.nameKey as keyof Translations)}</option>
            ))}
          </select>
        </div>
        <div className="text-center">
            <p className="text-sm text-slate-500 mb-4">{t('formInstructions')}</p>
            <button
                type="submit"
                className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 disabled:bg-slate-400 transition-colors"
            >
                {t('submitApplication')}
            </button>
        </div>
      </form>
    </div>
  );
};

export default ServiceForm;
