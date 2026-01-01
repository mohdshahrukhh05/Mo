
import React, { useState } from 'react';
import type { Translations, ServiceRequest } from '../types';

interface StatusCheckerProps {
  t: (key: keyof Translations) => string;
  findRequest: (id: string) => ServiceRequest | undefined;
}

const StatusChecker: React.FC<StatusCheckerProps> = ({ t, findRequest }) => {
  const [requestId, setRequestId] = useState('');
  const [foundRequest, setFoundRequest] = useState<ServiceRequest | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCheckStatus = () => {
    setError(null);
    setFoundRequest(null);
    const request = findRequest(requestId.trim().toUpperCase());
    if (request) {
      setFoundRequest(request);
    } else {
      setError(t('requestNotFound'));
    }
  };
  
  const getStatusColor = (status: ServiceRequest['status']) => {
    switch (status) {
        case 'Pending': return 'bg-yellow-100 text-yellow-800';
        case 'In Progress': return 'bg-blue-100 text-blue-800';
        case 'Completed': return 'bg-green-100 text-green-800';
        case 'Cancelled': return 'bg-red-100 text-red-800';
        default: return 'bg-slate-100 text-slate-800';
    }
  }

  return (
    <div className="max-w-md mx-auto p-4 sm:p-6 lg:p-8 bg-white rounded-xl shadow-lg">
      <h2 className="text-3xl font-bold text-center mb-6 text-slate-800">{t('checkRequestStatus')}</h2>
      <div className="flex space-x-2">
        <input
          type="text"
          value={requestId}
          onChange={(e) => setRequestId(e.target.value)}
          placeholder={t('enterRequestId')}
          className="flex-grow block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        />
        <button
          onClick={handleCheckStatus}
          className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
        >
          {t('checkStatus')}
        </button>
      </div>

      {error && <p className="text-red-500 text-center mt-4">{error}</p>}

      {foundRequest && (
        <div className="mt-6 border-t border-slate-200 pt-6">
          <div className="space-y-3">
            <div className="flex justify-between">
                <span className="font-semibold text-slate-600">{t('status')}:</span>
                <span className={`px-3 py-1 text-sm font-bold rounded-full ${getStatusColor(foundRequest.status)}`}>
                    {t(foundRequest.status as keyof Translations)}
                </span>
            </div>
            <div className="flex justify-between">
                <span className="font-semibold text-slate-600">{t('fullName')}:</span>
                <span>{foundRequest.name}</span>
            </div>
             <div className="flex justify-between">
                <span className="font-semibold text-slate-600">{t('service')}:</span>
                <span>{foundRequest.service}</span>
            </div>
             <div className="flex justify-between">
                <span className="font-semibold text-slate-600">{t('submittedOn')}:</span>
                <span>{foundRequest.timestamp.toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StatusChecker;
