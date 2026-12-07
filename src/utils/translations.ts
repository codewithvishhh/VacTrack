export type Language = 'en' | 'hi' | 'mr';

export const translations = {
  en: {
    // Nav items
    home: "Home",
    about: "About",
    howItWorks: "How It Works",
    features: "Features",
    forPatients: "For Patients",
    forHospitals: "For Hospitals",
    contact: "Contact",
    login: "Login",
    signUp: "Sign Up",
    logout: "Logout",
    patientPortal: "Patient Portal",
    hospitalPortal: "Hospital Portal",

    // Home Page Hero & Sections
    heroTag: "SHA-256 Ledger Verified Immunization Network",
    heroTitle: "Every vaccine. Every milestone. One trusted record.",
    heroSubtitle: "Keep childhood, routine, travel, and adult vaccinations together with smart reminders, shareable certificates, and connected clinics across Pune.",
    getStarted: "Access Patient Portal",
    hospitalLoginBtn: "Hospital Dashboard Login",
    publicVerifyQr: "Public QR Verification",
    
    // Stats
    punePatients: "Pune Patients Protected",
    verifiedBatches: "Verified Vaccine Batches",
    partnerHospitals: "Partner Hospitals & Clinics",
    ledgerUptime: "SHA-256 Ledger Uptime",

    // Features Section
    feature1Title: "Multi-Vaccine Schedule Engine",
    feature1Desc: "Flexible schedules and reminders for childhood, routine, adult, travel, and multi-dose vaccines.",
    feature2Title: "Tamper-Evident SHA-256 Ledger",
    feature2Desc: "Cryptographic hash block chain linking every dose. Instant alert if records are altered.",
    feature3Title: "Connected Clinics & Care",
    feature3Desc: "Find participating clinics, vaccination services, and urgent care facilities around Pune.",
    feature4Title: "Privacy-Conscious Health QR",
    feature4Desc: "Publicly shareable QR record exposing only shareable verification status without compromising private medical history.",

    // About Page
    aboutTitle: "About VacTrack India",
    aboutSubtitle: "Building Pune's connected, cryptographically verified immunization network for patients, families, and healthcare providers.",
    missionTitle: "Our Mission",
    missionDesc: "VacTrack helps patients and families keep vaccination histories organized with digital records, smart reminders, vaccine batch checks, and cross-clinic access.",
    whyVacTrackTitle: "Why VacTrack?",
    whyPoint1: "Family vaccine records: Keep childhood, routine, adult, and travel immunizations in one place.",
    whyPoint2: "Fake Vaccine Prevention: Verification of batch numbers before administration.",
    whyPoint3: "Connected clinic finder: Locate participating vaccination and healthcare facilities across Pune.",

    // Login Page
    loginTitle: "Welcome Back to VacTrack",
    loginSubtitle: "Sign in to your patient account or hospital portal",
    emailOrPhone: "Email Address or Phone Number",
    password: "Password",
    loginAsPatient: "Patient Account Login",
    loginAsHospital: "Hospital Staff Login",
    demoAccountNotice: "Demo Quick Sign In:",
    patientDemoBtn: "Login as Demo Patient (Patient)",
    hospitalDemoBtn: "Login as Shivajinagar Emergency Centre (Hospital)",
    noAccount: "Don't have an account?",
    registerNow: "Register / Sign Up Now",

    // Signup Page
    signupTitle: "Create Your VacTrack Account",
    signupSubtitle: "Join Pune's cryptographically secure immunization ledger",
    fullName: "Full Name",
    phone: "Phone Number",
    email: "Email Address (Optional)",
    city: "City / District",
    roleSelection: "I am registering as:",
    patientRole: "Patient / General Public",
    hospitalRole: "Hospital / Healthcare Provider",
    exposureDate: "Rabies Exposure Date (If applicable)",
    registerBtn: "Complete Registration & Access Portal",
    alreadyHaveAccount: "Already have an account?",

    // Public QR Verification Page
    publicVerifyTitle: "VacTrack Verified Health Record",
    verifiedRecordBadge: "✓ Cryptographically Verified Record",
    shareableInfoOnly: "🔒 Patient Privacy Active: Displaying Shareable Information Only",
    vaccinationHistory: "Vaccination History",
    allergies: "Allergies",
    bloodGroup: "Blood Group",
    recordId: "Record ID",

    // Emergency Hospitals Page
    nearbyHospitalsTitle: "Nearby Emergency Hospitals in Pune",
    mapView: "Interactive Hospital Locator Map",
    searchHospital: "Search hospital by name, area (e.g. Shivajinagar, Kothrud, Aundh)...",
    emergencyDept: "24/7 Emergency Department",
    rabiesPepAvailable: "Rabies PEP Available",
    antivenomAvailable: "Antivenom Stocked",
    getDirections: "Get Directions",
    callHospital: "Call Hospital",

    // Patient Dashboard & Health Record
    myHealthRecord: "My Health Record",
    personalInformation: "Personal Information",
    medicalHistory: "Medical History",
    medicalTimeline: "Visual Medical Timeline",
    importantAllergy: "Important Allergy Alert",
    myQrHealthRecord: "My QR Health Record"
  },
  hi: {
    // Nav items
    home: "होम (Home)",
    about: "हमारे बारे में (About)",
    howItWorks: "यह कैसे काम करता है",
    features: "विशेषताएं (Features)",
    forPatients: "मरीजों के लिए",
    forHospitals: "अस्पतालों के लिए",
    contact: "संपर्क करें",
    login: "लॉगिन करें (Login)",
    signUp: "साइन अप करें (Sign Up)",
    logout: "लॉगआउट (Logout)",
    patientPortal: "मरीज पोर्टल",
    hospitalPortal: "अस्पताल पोर्टल",

    // Home Page Hero & Sections
    heroTag: "SHA-256 बहीखाता द्वारा सत्यापित टीकाकरण नेटवर्क",
    heroTitle: "हर टीका, हर पड़ाव — एक भरोसेमंद रिकॉर्ड",
    heroSubtitle: "बच्चों, वयस्कों और यात्रा के टीकों के रिकॉर्ड एक जगह रखें—स्मार्ट रिमाइंडर, डिजिटल प्रमाणपत्र और पुणे के जुड़े क्लीनिकों के साथ।",
    getStarted: "मरीज पोर्टल खोलें",
    hospitalLoginBtn: "अस्पताल डैशबोर्ड लॉगिन",
    publicVerifyQr: "सार्वजनिक क्यूआर सत्यापन",

    // Stats
    punePatients: "सुरक्षित मरीज (पुणे)",
    verifiedBatches: "सत्यापित वैक्सीन बैच",
    partnerHospitals: "साझेदार अस्पताल और क्लीनिक",
    ledgerUptime: "SHA-256 लेजर उपलब्धता",

    // Features Section
    feature1Title: "कई टीकों के लिए स्मार्ट समय-सारणी",
    feature1Desc: "बच्चों, वयस्कों और यात्रा के टीकों के लिए लचीली समय-सारणी और रिमाइंडर।",
    feature2Title: "सुरक्षित SHA-256 ब्लॉकचेन बहीखाता",
    feature2Desc: "प्रत्येक खुराक का डिजिटल ब्लॉकचेन रिकॉर्ड। यदि रिकॉर्ड में छेड़छाड़ होती है तो तुरंत अलर्ट।",
    feature3Title: "जुड़े हुए क्लीनिक और स्वास्थ्य सेवाएँ",
    feature3Desc: "पुणे में टीकाकरण सेवाओं, साझेदार क्लीनिकों और ज़रूरी देखभाल केंद्रों को खोजें।",
    feature4Title: "गोपनीयता-सुरक्षित स्वास्थ्य क्यूआर",
    feature4Desc: "मरीज की निजी मेडिकल हिस्ट्री उजागर किए बिना केवल शेयर योग्य रिकॉर्ड दिखाने वाला सुरक्षित क्यूआर कोड।",

    // About Page
    aboutTitle: "वैक्ट्रैक (VacTrack) इंडिया के बारे में",
    aboutSubtitle: "पुणे में मरीजों, परिवारों और स्वास्थ्य सेवाओं के लिए एक जुड़ा हुआ, सत्यापित टीकाकरण नेटवर्क।",
    missionTitle: "हमारा उद्देश्य (Our Mission)",
    missionDesc: "वैक्ट्रैक मरीजों और परिवारों को डिजिटल रिकॉर्ड, स्मार्ट रिमाइंडर, वैक्सीन बैच जाँच और जुड़े क्लीनिकों के ज़रिए टीकाकरण इतिहास सँभालने में मदद करता है।",
    whyVacTrackTitle: "वैक्ट्रैक क्यों चुनें?",
    whyPoint1: "परिवार के टीकाकरण रिकॉर्ड: बच्चों, वयस्कों और यात्रा के टीकों की जानकारी एक जगह रखें।",
    whyPoint2: "नकली टीकों से बचाव: खुराक देने से पहले वैक्सीन बैच नंबर की तुरंत जांच।",
    whyPoint3: "क्लीनिक खोजें: पुणे में साझेदार टीकाकरण और स्वास्थ्य केंद्र आसानी से खोजें।",

    // Login Page
    loginTitle: "वैक्ट्रैक में आपका स्वागत है",
    loginSubtitle: "अपने मरीज खाते या अस्पताल पोर्टल में साइन इन करें",
    emailOrPhone: "ईमेल पता या मोबाइल नंबर",
    password: "पासवर्ड",
    loginAsPatient: "मरीज खाता लॉगिन",
    loginAsHospital: "अस्पताल स्टाफ लॉगिन",
    demoAccountNotice: "डेमो तुरंत साइन इन करें:",
    patientDemoBtn: "राज पटेल के रूप में लॉगिन करें (मरीज)",
    hospitalDemoBtn: "शिवाजीनगर इमरजेंसी सेंटर के रूप में लॉगिन करें (अस्पताल)",
    noAccount: "क्या आपका खाता नहीं है?",
    registerNow: "अभी पंजीकरण / साइन अप करें",

    // Signup Page
    signupTitle: "अपना वैक्ट्रैक खाता बनाएं",
    signupSubtitle: "पुणे के सुरक्षित डिजिटल टीकाकरण नेटवर्क से जुड़ें",
    fullName: "पूरा नाम",
    phone: "मोबाइल नंबर",
    email: "ईमेल पता (वैकल्पिक)",
    city: "शहर / जिला",
    roleSelection: "मैं पंजीकृत हो रहा हूँ:",
    patientRole: "मरीज / सामान्य नागरिक",
    hospitalRole: "अस्पताल / स्वास्थ्य सेवा प्रदाता",
    exposureDate: "रेबीज संपर्क/काटने की तारीख (यदि लागू हो)",
    registerBtn: "पंजीकरण पूरा करें और पोर्टल में प्रवेश करें",
    alreadyHaveAccount: "क्या आपके पास पहले से खाता है?",

    // Public QR Verification Page
    publicVerifyTitle: "वैक्ट्रैक द्वारा सत्यापित स्वास्थ्य रिकॉर्ड",
    verifiedRecordBadge: "✓ डिजिटल रूप से सत्यापित रिकॉर्ड",
    shareableInfoOnly: "🔒 मरीज की गोपनीयता लागू: केवल साझा करने योग्य जानकारी दिखाई जा रही है",
    vaccinationHistory: "टीकाकरण इतिहास",
    allergies: "एलर्जी (Allergies)",
    bloodGroup: "ब्लड ग्रुप",
    recordId: "रिकॉर्ड आईडी",

    // Emergency Hospitals Page
    nearbyHospitalsTitle: "पुणे में निकटतम आपातकालीन अस्पताल",
    mapView: "इंटरैक्टिव अस्पताल लोकेटर नक्शा",
    searchHospital: "अस्पताल नाम या क्षेत्र द्वारा खोजें (जैसे शिवाजीनगर, कोथरूड, औंध)...",
    emergencyDept: "24/7 आपातकालीन विभाग",
    rabiesPepAvailable: "रेबीज PEP उपलब्ध है",
    antivenomAvailable: "एंटीवेनम उपलब्ध है",
    getDirections: "रास्ता (Directions) देखें",
    callHospital: "अस्पताल को कॉल करें",

    // Patient Dashboard & Health Record
    myHealthRecord: "मेरा स्वास्थ्य रिकॉर्ड",
    personalInformation: "व्यक्तिगत जानकारी",
    medicalHistory: "चिकित्सा इतिहास",
    medicalTimeline: "डिजिटल मेडिकल टाइमलाइन",
    importantAllergy: "महत्वपूर्ण एलर्जी अलर्ट",
    myQrHealthRecord: "मेरा क्यूआर स्वास्थ्य रिकॉर्ड"
  },
  mr: {
    // Nav items
    home: "मुख्यपृष्ठ",
    about: "आमच्याबद्दल",
    howItWorks: "कार्यपद्धती",
    features: "वैशिष्ट्ये",
    forPatients: "रुग्णांसाठी",
    forHospitals: "रुग्णालयांसाठी",
    contact: "संपर्क",
    login: "लॉग इन",
    signUp: "नोंदणी",
    logout: "बाहेर पडा",
    patientPortal: "रुग्ण पोर्टल",
    hospitalPortal: "रुग्णालय पोर्टल",

    // Home Page Hero & Sections
    heroTag: "SHA-256 द्वारे सत्यापित लसीकरण नेटवर्क",
    heroTitle: "प्रत्येक लस, प्रत्येक टप्पा — एक विश्वासार्ह नोंद",
    heroSubtitle: "बालपण, प्रौढ आणि प्रवासातील लसींच्या नोंदी एकाच ठिकाणी ठेवा—स्मार्ट स्मरणपत्रे, डिजिटल प्रमाणपत्रे आणि पुण्यातील जोडलेल्या दवाखान्यांसह.",
    getStarted: "रुग्ण पोर्टल उघडा",
    hospitalLoginBtn: "रुग्णालय डॅशबोर्ड लॉग इन",
    publicVerifyQr: "सार्वजनिक QR पडताळणी",

    // Stats
    punePatients: "पुण्यातील सुरक्षित रुग्ण",
    verifiedBatches: "पडताळलेले लस बॅच",
    partnerHospitals: "भागीदार रुग्णालये आणि दवाखाने",
    ledgerUptime: "SHA-256 प्रणाली उपलब्धता",

    // Features Section
    feature1Title: "अनेक लसींसाठी स्मार्ट वेळापत्रक",
    feature1Desc: "बालपण, प्रौढ आणि प्रवासातील लसींसाठी लवचिक वेळापत्रक व सूचना.",
    feature2Title: "छेडछाड-प्रतिरोधक SHA-256 नोंद",
    feature2Desc: "प्रत्येक डोसची क्रिप्टोग्राफिक नोंद; बदल झाल्यास त्वरित सूचना.",
    feature3Title: "जोडलेले दवाखाने आणि आरोग्यसेवा",
    feature3Desc: "पुण्यातील भागीदार दवाखाने, लसीकरण सेवा आणि तातडीची आरोग्यसेवा शोधा.",
    feature4Title: "गोपनीय आरोग्य QR",
    feature4Desc: "खासगी वैद्यकीय माहिती उघड न करता निवडक पडताळणी माहिती सुरक्षितपणे शेअर करा.",

    // About Page
    aboutTitle: "VacTrack India बद्दल",
    aboutSubtitle: "पुण्यातील रुग्ण, कुटुंबे आणि आरोग्यसेवांसाठी सुरक्षित व जोडलेले लसीकरण नेटवर्क तयार करत आहोत.",
    missionTitle: "आमचे ध्येय",
    missionDesc: "VacTrack डिजिटल नोंदी, स्मार्ट सूचना, लस बॅच पडताळणी आणि जोडलेल्या दवाखान्यांद्वारे रुग्ण व कुटुंबांना लसीकरणाचा इतिहास सांभाळण्यास मदत करते.",
    whyVacTrackTitle: "VacTrack का?",
    whyPoint1: "कुटुंबाच्या लसीकरण नोंदी: बालपण, प्रौढ आणि प्रवासातील लसींची माहिती एकाच ठिकाणी ठेवा.",
    whyPoint2: "लस बॅच तपासणी: लस देण्यापूर्वी बॅच क्रमांक पडताळा.",
    whyPoint3: "दवाखाना शोध: पुण्यातील भागीदार लसीकरण आणि आरोग्य केंद्रे शोधा.",

    // Login Page
    loginTitle: "VacTrack मध्ये पुन्हा स्वागत",
    loginSubtitle: "तुमच्या रुग्ण खात्यात किंवा रुग्णालय पोर्टलमध्ये प्रवेश करा",
    emailOrPhone: "ईमेल किंवा फोन क्रमांक",
    password: "पासवर्ड",
    loginAsPatient: "रुग्ण खाते लॉग इन",
    loginAsHospital: "रुग्णालय कर्मचारी लॉग इन",
    demoAccountNotice: "डेमो जलद प्रवेश:",
    patientDemoBtn: "Demo Patient म्हणून लॉग इन (रुग्ण)",
    hospitalDemoBtn: "Shivajinagar Emergency Centre म्हणून लॉग इन",
    noAccount: "खाते नाही का?",
    registerNow: "आता नोंदणी करा",

    // Signup Page
    signupTitle: "तुमचे VacTrack खाते तयार करा",
    signupSubtitle: "पुण्याच्या सुरक्षित लसीकरण नेटवर्कमध्ये सहभागी व्हा",
    fullName: "पूर्ण नाव",
    phone: "फोन क्रमांक",
    email: "ईमेल (पर्यायी)",
    city: "शहर / जिल्हा",
    roleSelection: "नोंदणीचा प्रकार:",
    patientRole: "रुग्ण / नागरिक",
    hospitalRole: "रुग्णालय / आरोग्यसेवा प्रदाता",
    exposureDate: "रेबीज संपर्काची तारीख (लागू असल्यास)",
    registerBtn: "नोंदणी पूर्ण करून पोर्टल उघडा",
    alreadyHaveAccount: "आधीपासून खाते आहे?",

    // Public QR Verification Page
    publicVerifyTitle: "VacTrack सत्यापित आरोग्य नोंद",
    verifiedRecordBadge: "✓ क्रिप्टोग्राफिकरीत्या सत्यापित नोंद",
    shareableInfoOnly: "🔒 गोपनीयता सुरू: फक्त शेअर करण्यायोग्य माहिती दाखवत आहे",
    vaccinationHistory: "लसीकरण इतिहास",
    allergies: "अॅलर्जी",
    bloodGroup: "रक्तगट",
    recordId: "नोंद क्रमांक",

    // Emergency Hospitals Page
    nearbyHospitalsTitle: "पुण्यातील जवळची आपत्कालीन रुग्णालये",
    mapView: "परस्परसंवादी रुग्णालय नकाशा",
    searchHospital: "रुग्णालयाचे नाव किंवा परिसर शोधा (उदा. शिवाजीनगर, कोथरूड, औंध)...",
    emergencyDept: "२४/७ आपत्कालीन विभाग",
    rabiesPepAvailable: "रेबीज PEP उपलब्ध",
    antivenomAvailable: "सर्पदंश प्रतिविष उपलब्ध",
    getDirections: "मार्ग दाखवा",
    callHospital: "रुग्णालयाला फोन करा",

    // Patient Dashboard & Health Record
    myHealthRecord: "माझी आरोग्य नोंद",
    personalInformation: "वैयक्तिक माहिती",
    medicalHistory: "वैद्यकीय इतिहास",
    medicalTimeline: "वैद्यकीय कालरेषा",
    importantAllergy: "महत्त्वाची अॅलर्जी सूचना",
    myQrHealthRecord: "माझी QR आरोग्य नोंद"
  }
};

export function getTranslation(lang: Language) {
  return translations[lang] || translations.en;
}
