
import React from 'react';
import type { TeamMember, Service, Translations } from './types';

export const TEAM_MEMBERS: TeamMember[] = [
  { name: 'Mohammad Faizan', roleKey: 'owner', avatar: 'https://picsum.photos/seed/faizan/200' },
  { name: 'Mohammad Shahrukh', roleKey: 'manager', avatar: 'https://picsum.photos/seed/shahrukh/200' },
  { name: 'Mohammad Sadiq', roleKey: 'staff', avatar: 'https://picsum.photos/seed/sadiq/200' },
  { name: 'Mohammad Altaf Azam Khan', roleKey: 'staff', avatar: 'https://picsum.photos/seed/altaf/200' },
];

const BankIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-white"><path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0 0 12 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75Z" /></svg>;
const PaymentsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-white"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 21.75Z" /></svg>;
const DocumentIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-white"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" /></svg>;
const PrintIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-white"><path strokeLinecap="round" strokeLinejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0 1 10.56 0m-10.56 0L6 18.25m0 0a2.25 2.25 0 0 0 2.25 2.25h1.5a2.25 2.25 0 0 0 2.25-2.25m-7.5 0h7.5m-7.5 0-1.125-1.518M13.5 18.25l-1.125-1.518m12.375-5.474a2.25 2.25 0 0 0-2.25-2.25H3.867c-1.121 0-2.144.613-2.628 1.554C.74 13.04 0 14.14 0 15.25v.75a2.25 2.25 0 0 0 2.25 2.25h19.5a2.25 2.25 0 0 0 2.25-2.25v-.75c0-1.11-.74-2.21-1.222-2.808S21.621 11.25 20.5 11.25h-2.25m-13.5-6.75a2.25 2.25 0 0 0-2.25 2.25v2.25a2.25 2.25 0 0 0 2.25 2.25h13.5a2.25 2.25 0 0 0 2.25-2.25v-2.25a2.25 2.25 0 0 0-2.25-2.25H4.5Z" /></svg>;


export const SERVICES: Service[] = [
  { nameKey: 'sbi', descriptionKey: 'sbiDesc', priceKey: 'varies', icon: <BankIcon /> },
  { nameKey: 'aeps', descriptionKey: 'aepsDesc', priceKey: 'varies', icon: <PaymentsIcon /> },
  { nameKey: 'eDistrict', descriptionKey: 'eDistrictDesc', priceKey: 'eDistrictPrice', icon: <DocumentIcon /> },
  { nameKey: 'accountOpening', descriptionKey: 'accountOpeningDesc', priceKey: 'free', icon: <BankIcon /> },
  { nameKey: 'lamination', descriptionKey: 'laminationDesc', priceKey: 'laminationPrice', icon: <PrintIcon /> },
  { nameKey: 'xerox', descriptionKey: 'xeroxDesc', priceKey: 'xeroxPrice', icon: <PrintIcon /> },
];

export const TRANSLATIONS: Translations = {
  // General
  appName: { en: 'Mohammad Faizan Jan Seva Kendra', hi: 'मोहम्मद फैजान जन सेवा केंद्र' },
  welcome: { en: 'Your Trusted Partner for Digital Services', hi: 'डिजिटल सेवाओं के लिए आपका विश्वसनीय भागीदार' },
  // Nav
  home: { en: 'Home', hi: 'होम' },
  aiTools: { en: 'AI Tools', hi: 'एआई टूल्स' },
  applyForService: { en: 'Apply for Service', hi: 'सेवा के लिए आवेदन करें' },
  trackStatus: { en: 'Track Status', hi: 'स्थिति ट्रैक करें' },
  // Sections
  ourServices: { en: 'Our Services', hi: 'हमारी सेवाएँ' },
  meetOurTeam: { en: 'Meet Our Team', hi: 'हमारी टीम से मिलें' },
  contactUs: { en: 'Contact Us', hi: 'हमसे संपर्क करें' },
  // Roles
  owner: { en: 'Owner', hi: 'मालिक' },
  manager: { en: 'Manager', hi: 'प्रबंधक' },
  staff: { en: 'Staff', hi: 'कर्मचारी' },
  // Services
  sbi: { en: 'State Bank of India Services', hi: 'भारतीय स्टेट बैंक सेवाएं' },
  sbiDesc: { en: 'All banking services of SBI are available.', hi: 'एसबीआई की सभी बैंकिंग सेवाएं उपलब्ध हैं।' },
  aeps: { en: 'AEPS Services', hi: 'एईपीएस सेवाएं' },
  aepsDesc: { en: 'Aadhaar Enabled Payment System services.', hi: 'आधार सक्षम भुगतान प्रणाली सेवाएं।' },
  eDistrict: { en: 'E-District Services', hi: 'ई-डिस्ट्रिक्ट सेवाएं' },
  eDistrictDesc: { en: 'Income, Caste, Domicile Certificates.', hi: 'आय, जाति, निवास प्रमाण पत्र।' },
  accountOpening: { en: 'Bank Account Opening', hi: 'बैंक खाता खोलना' },
  accountOpeningDesc: { en: 'Open a new bank account with ease.', hi: 'आसानी से नया बैंक खाता खोलें।' },
  lamination: { en: 'Lamination', hi: 'लेमिनेशन' },
  laminationDesc: { en: 'Protect your important documents.', hi: 'अपने महत्वपूर्ण दस्तावेजों की सुरक्षा करें।' },
  xerox: { en: 'Photocopy / Xerox', hi: 'फोटोकॉपी / ज़ेरॉक्स' },
  xeroxDesc: { en: 'High-quality black and white copies.', hi: 'उच्च गुणवत्ता वाली श्वेत-श्याम प्रतियां।' },
  // Prices
  varies: { en: 'Varies', hi: 'परिवर्तित होता है' },
  free: { en: 'Free of Cost', hi: 'निःशुल्क' },
  eDistrictPrice: { en: '₹100 per certificate', hi: '₹100 प्रति प्रमाण पत्र' },
  laminationPrice: { en: '₹10 per page', hi: '₹10 प्रति पृष्ठ' },
  xeroxPrice: { en: '₹1 (1-side), ₹2 (2-side)', hi: '₹1 (1-साइड), ₹2 (2-साइड)' },
  // AI Tools
  aiImageTools: { en: 'AI Image Tools', hi: 'एआई इमेज टूल्स' },
  imageEditor: { en: 'Image Editor', hi: 'इमेज एडिटर' },
  imageGenerator: { en: 'Image Generator', hi: 'इमेज जेनरेटर' },
  aspectRatio: { en: 'Aspect Ratio', hi: 'पहलू अनुपात' },
  uploadImage: { en: 'Upload an image', hi: 'एक छवि अपलोड करें' },
  orDragDrop: { en: 'or drag and drop', hi: 'या खींचें और छोड़ें' },
  editPrompt: { en: 'Describe the edit (e.g., "add a retro filter")', hi: 'संपादन का वर्णन करें (उदा., "एक रेट्रो फ़िल्टर जोड़ें")' },
  generatePrompt: { en: 'Describe the image you want to create', hi: 'आप जो छवि बनाना चाहते हैं उसका वर्णन करें' },
  generate: { en: 'Generate', hi: 'बनाएं' },
  generating: { en: 'Generating...', hi: 'बनाया जा रहा है...' },
  originalImage: { en: 'Original Image', hi: 'मूल छवि' },
  editedImage: { en: 'Edited Image', hi: 'संपादित छवि' },
  generatedImage: { en: 'Generated Image', hi: 'उत्पन्न छवि' },
  errorOccurred: { en: 'An error occurred. Please try again.', hi: 'एक त्रुटि हुई। कृपया पुन: प्रयास करें।' },
  // Service Form
  serviceApplicationForm: { en: 'Service Application Form', hi: 'सेवा आवेदन पत्र' },
  fullName: { en: 'Full Name', hi: 'पूरा नाम' },
  contactNumber: { en: 'Contact Number', hi: 'संपर्क संख्या' },
  selectService: { en: 'Select a Service', hi: 'एक सेवा चुनें' },
  submitApplication: { en: 'Submit Application', hi: 'आवेदन जमा करें' },
  formInstructions: { en: 'After submitting, please contact us on our WhatsApp numbers to proceed.', hi: 'जमा करने के बाद, कृपया आगे बढ़ने के लिए हमारे व्हाट्सएप नंबर पर संपर्क करें।' },
  // Thank You Card
  thankYou: { en: 'Thank You!', hi: 'धन्यवाद!' },
  applicationReceived: { en: 'Your application has been received.', hi: 'आपका आवेदन प्राप्त हो गया है।' },
  yourRequestId: { en: 'Your Request ID is:', hi: 'आपकी अनुरोध आईडी है:' },
  keepIdSafe: { en: 'Please keep this ID for future reference.', hi: 'कृपया भविष्य के संदर्भ के लिए इस आईडी को सुरक्षित रखें।' },
  // Status Checker
  checkRequestStatus: { en: 'Check Your Request Status', hi: 'अपने अनुरोध की स्थिति जांचें' },
  enterRequestId: { en: 'Enter your Request ID', hi: 'अपनी अनुरोध आईडी दर्ज करें' },
  checkStatus: { en: 'Check Status', hi: 'स्थिति जांचें' },
  requestNotFound: { en: 'Request ID not found.', hi: 'अनुरोध आईडी नहीं मिली।' },
  status: { en: 'Status', hi: 'स्थिति' },
  service: { en: 'Service', hi: 'सेवा' },
  submittedOn: { en: 'Submitted On', hi: 'जमा करने की तिथि' },
  // Statuses
  Pending: { en: 'Pending', hi: 'लंबित' },
  'In Progress': { en: 'In Progress', hi: 'प्रगति में' },
  Completed: { en: 'Completed', hi: 'पूरा हुआ' },
  Cancelled: { en: 'Cancelled', hi: 'रद्द' },
  // Contact info
  address: { en: 'Address', hi: 'पता' },
  addressValue: { en: 'Kohinoor Road, Noor Nagar, Gali No 26, Moradabad, UP, India', hi: 'कोहिनूर रोड, नूर नगर, गली नंबर 26, मुरादाबाद, यूपी, भारत' },
  email: { en: 'Email', hi: 'ईमेल' },
  phone: { en: 'Phone', hi: 'फ़ोन' },
};
