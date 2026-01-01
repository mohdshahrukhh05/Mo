
import React, { useState, useCallback, useEffect } from 'react';
import AITools from './components/AITools';
import HomePage from './components/HomePage';
import ServiceForm from './components/ServiceForm';
import StatusChecker from './components/StatusChecker';
import { TRANSLATIONS } from './constants';
import type { Language, Translations, ServiceRequest, Page } from './types';


const Header: React.FC<{
    t: (key: keyof Translations) => string;
    setPage: (page: Page) => void;
    setLanguage: (lang: Language) => void;
    currentLanguage: Language;
}> = ({ t, setPage, setLanguage, currentLanguage }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks: { page: Page; labelKey: keyof Translations }[] = [
        { page: 'home', labelKey: 'home' },
        { page: 'aiTools', labelKey: 'aiTools' },
        { page: 'apply', labelKey: 'applyForService' },
        { page: 'status', labelKey: 'trackStatus' },
    ];

    return (
        <header className="bg-white/80 backdrop-blur-md shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-6 py-3 flex justify-between items-center">
                <div className="text-xl font-bold text-blue-600 cursor-pointer" onClick={() => setPage('home')}>
                    {t('appName')}
                </div>
                <nav className="hidden md:flex items-center space-x-8">
                    {navLinks.map(link => (
                         <button key={link.page} onClick={() => setPage(link.page)} className="text-slate-600 hover:text-blue-600 font-medium transition-colors">{t(link.labelKey)}</button>
                    ))}
                </nav>
                <div className="flex items-center">
                    <div className="hidden md:flex items-center bg-slate-200 rounded-full p-1">
                        <button onClick={() => setLanguage('en')} className={`px-3 py-1 text-sm font-semibold rounded-full ${currentLanguage === 'en' ? 'bg-white text-blue-600 shadow' : 'text-slate-600'}`}>EN</button>
                        <button onClick={() => setLanguage('hi')} className={`px-3 py-1 text-sm font-semibold rounded-full ${currentLanguage === 'hi' ? 'bg-white text-blue-600 shadow' : 'text-slate-600'}`}>HI</button>
                    </div>
                    <button className="md:hidden ml-4" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
                    </button>
                </div>
            </div>
            {isMenuOpen && (
                 <div className="md:hidden bg-white py-4">
                    {navLinks.map(link => (
                        <button key={link.page} onClick={() => { setPage(link.page); setIsMenuOpen(false); }} className="block w-full text-left px-6 py-2 text-slate-600 hover:bg-blue-50">{t(link.labelKey)}</button>
                    ))}
                    <div className="px-6 mt-4">
                        <div className="flex items-center bg-slate-200 rounded-full p-1 w-min">
                            <button onClick={() => setLanguage('en')} className={`px-3 py-1 text-sm font-semibold rounded-full ${currentLanguage === 'en' ? 'bg-white text-blue-600 shadow' : 'text-slate-600'}`}>EN</button>
                            <button onClick={() => setLanguage('hi')} className={`px-3 py-1 text-sm font-semibold rounded-full ${currentLanguage === 'hi' ? 'bg-white text-blue-600 shadow' : 'text-slate-600'}`}>HI</button>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
};

const Footer: React.FC<{ t: (key: keyof Translations) => string; }> = ({ t }) => (
    <footer className="bg-slate-800 text-slate-300 py-8">
        <div className="container mx-auto px-6 text-center">
            <p>&copy; {new Date().getFullYear()} {t('appName')}. All Rights Reserved.</p>
        </div>
    </footer>
);

const App: React.FC = () => {
    const [page, setPage] = useState<Page>('home');
    const [language, setLanguage] = useState<Language>('en');
    const [requests, setRequests] = useState<ServiceRequest[]>([]);

    const t = useCallback((key: keyof Translations): string => {
        return TRANSLATIONS[key]?.[language] || key;
    }, [language]);
    
    // Simulate status updates for submitted requests
    useEffect(() => {
        const interval = setInterval(() => {
            setRequests(prevRequests => 
                prevRequests.map(req => {
                    if (req.status === 'Pending' && Math.random() > 0.7) {
                        return { ...req, status: 'In Progress' };
                    }
                    if (req.status === 'In Progress' && Math.random() > 0.8) {
                        return { ...req, status: 'Completed' };
                    }
                    return req;
                })
            );
        }, 5000); // Check for updates every 5 seconds
        return () => clearInterval(interval);
    }, []);

    const addRequest = useCallback((newRequestData: Omit<ServiceRequest, 'id' | 'status' | 'timestamp'>): string => {
        const requestId = `MFSK-${Date.now().toString().slice(-6)}`;
        const newRequest: ServiceRequest = {
            ...newRequestData,
            id: requestId,
            status: 'Pending',
            timestamp: new Date(),
        };
        setRequests(prev => [...prev, newRequest]);
        return requestId;
    }, []);

    const findRequest = useCallback((id: string): ServiceRequest | undefined => {
        return requests.find(req => req.id.toUpperCase() === id.toUpperCase());
    }, [requests]);

    const renderPage = () => {
        switch (page) {
            case 'aiTools': return <AITools t={t} />;
            case 'apply': return <ServiceForm t={t} onSubmit={addRequest} />;
            case 'status': return <StatusChecker t={t} findRequest={findRequest} />;
            case 'home':
            default:
                return <HomePage t={t} />;
        }
    };

    return (
        <div className="flex flex-col min-h-screen">
            <Header t={t} setPage={setPage} setLanguage={setLanguage} currentLanguage={language} />
            <main className="flex-grow py-8 sm:py-12">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    {renderPage()}
                </div>
            </main>
            <Footer t={t} />
        </div>
    );
};

export default App;
