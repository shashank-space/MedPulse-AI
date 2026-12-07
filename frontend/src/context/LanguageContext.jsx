import { createContext, useContext, useEffect, useState } from "react";

const translations = {
  en: {
    // App and public navigation
    appName: "MedPulse AI",
    home: "Home",
    about: "About",
    services: "Services",
    contact: "Contact",
    faq: "FAQ",
    login: "Login",
    register: "Register",
    logout: "Logout",
    getStarted: "Get Started",
    openPortal: "Open Portal",

    // Footer
    footerDescription:
      "Unified digital healthcare coordination platform connecting citizens, pharmacies, primary health centres, doctors, and delivery partners.",
    platform: "Platform",
    legalSupport: "Legal & Support",
    privacyPolicy: "Privacy Policy",
    contactSupport: "Contact Support",
    portalLogin: "Portal Login",
    copyright: "© 2026 MedPulse AI. Smarter healthcare access through technology.",

    // Common navigation & sidebar
    navigation: "Navigation",
    dashboard: "Dashboard",
    profile: "My Profile",
    settings: "Settings",
    notifications: "Notifications",
    search: "Search",
    help: "Help",
    back: "Back",
    medicineRequests: "Medicine Requests",
    assignedDeliveries: "Assigned Deliveries",
    deliveryHistory: "Delivery History",
    appointments: "Appointments",
    myPatients: "My Patients",
    connectionRequests: "Connection Requests",
    schedule: "Schedule",
    findDoctors: "Find Doctors",
    myDoctors: "My Doctors",
    phcs: "PHC Centres",
    shortages: "Shortage Alerts",
    batches: "Batches",
    expiry: "Expiry Management",
    translation: "Translation",

    // Common actions
    save: "Save Changes",
    cancel: "Cancel",
    edit: "Edit",
    delete: "Delete",
    update: "Update",
    submit: "Submit",
    close: "Close",
    viewAll: "View All",
    loading: "Loading...",
    refresh: "Refresh",
    exportCsv: "Export CSV",
    markAllRead: "Mark all read",
    newRequest: "New Request",

    // Welcome & Home
    welcome: "Welcome to MedPulse AI",
    tagline: "Smarter healthcare and medicine access for everyone.",
    heroBadge: "Connected Healthcare & Medicine Intelligence",
    heroHeadlineAccent: "Smarter Care",
    getStartedFree: "Get Started Free",
    ecosystemEyebrow: "One Connected Ecosystem",
    ecosystemHeading: "Dedicated Workspaces for Every Healthcare Role",
    ecosystemSubtext:
      "Tailored dashboards, real-time alerts, and actionable workflows designed for every participant in the care chain.",
    ctaHeading: "Ready to Explore MedPulse AI?",
    ctaSubtext:
      "Create an account or sign in to access your role-specific healthcare workspace.",
    viewAllServices: "View All Services",

    // Public Page Titles
    aboutEyebrow: "About MedPulse AI",
    aboutTitle: "Making Healthcare More Accessible",
    servicesEyebrow: "Our Services",
    servicesTitle: "Healthcare Services in One Platform",
    contactEyebrow: "Contact Us",
    contactTitle: "We're Here to Help",
    faqTitle: "Frequently Asked Questions",
    privacyTitle: "Privacy Policy",

    // Authentication
    fullName: "Full Name",
    email: "Email Address",
    password: "Password",
    confirmPassword: "Confirm Password",
    forgotPassword: "Forgot Password?",
    dontHaveAccount: "Don't have an account?",
    alreadyHaveAccount: "Already have an account?",
    createAccount: "Create Account",
    creatingAccount: "Creating account...",
    loginToAccount: "Login to Your Account",
    loginSubtitle: "Sign in to access your healthcare workspace.",
    registerSubtitle: "Register to access healthcare services tailored to your role.",
    signingIn: "Signing in...",
    backToHome: "Back to Home",
    registrationSuccess: "Account created successfully. Please sign in.",
    registrationFailed: "Registration failed. Please try again.",
    loginFailed: "Login failed. Please check your credentials.",

    // Profile
    personalInformation: "Personal Information",
    contactInformation: "Contact Information",
    locationInformation: "Location Information",
    phone: "Phone Number",
    country: "Country",
    state: "State",
    city: "City",
    pincode: "PIN Code",
    role: "Account Role",
    updateProfile: "Update Profile",
    profileUpdated: "Profile updated successfully!",
    profileFailed: "Unable to update profile.",

    // Citizen dashboard
    overview: "Overview",
    quickActions: "Quick Actions",
    recentActivity: "Recent Activity",
    reminders: "Reminders",
    medicineSearch: "Medicine Search",
    recommendations: "Recommendations",
    nearbyPharmacies: "Nearby Pharmacies",
    prescriptions: "Prescriptions",
    chatbot: "AI Health Assistant",

    // Medicine
    medicine: "Medicine",
    medicineName: "Medicine Name",
    searchMedicine: "Search medicines...",
    available: "Available",
    unavailable: "Unavailable",
    price: "Price",
    dosage: "Dosage",
    description: "Description",
    alternatives: "Alternative Medicines",

    // Prescriptions and reminders
    addPrescription: "Add Prescription",
    addReminder: "Add Reminder",
    medicineReminder: "Medicine Reminder",
    reminderTime: "Reminder Time",
    dueDate: "Due Date",
    frequency: "Frequency",
    noReminders: "No reminders found.",
    noPrescriptions: "No prescriptions found.",

    // Pharmacy & PHC & Admin
    inventory: "Inventory",
    medicines: "Medicines",
    transfers: "Stock Transfers",
    reports: "Reports",
    quantity: "Quantity",
    patients: "Patients",
    patientRecords: "Patient Records",
    visits: "Visits",
    followUps: "Follow-ups",
    users: "User Management",
    pharmacies: "Pharmacies",
    analytics: "Analytics",
    aiInsights: "AI Insights",

    // Role Portals
    doctorPortal: "Doctor Clinical Portal",
    doctorDashboardDesc: "Review today's consultations, manage patient connections, and issue digital prescriptions.",
    newPrescription: "New Prescription",
    activeAppointments: "Active Appointments",
    prescriptionsIssued: "Prescriptions Issued",
    deliveryPortal: "Delivery Partner Portal",
    deliveryDashboardDesc: "Track active medicine dispatches, update transit checkpoints, and monitor route performance.",
    openDispatchQueue: "Open Dispatch Queue",
    activeDeliveries: "Active Deliveries",
    completedToday: "Completed Today",
    totalDistance: "Total Distance",
    avgDeliveryTime: "Avg. Delivery Time",
    adminPortal: "System Governance",
    adminDashboardTitle: "Admin Control Center",
    adminDashboardDesc: "Monitor platform growth, pharmacy verifications, PHC supply health, and AI shortage forecasts.",
    openAiInsights: "Open AI Insights",
    registeredNodes: "Registered Nodes",
    partnerPharmacies: "Partner Pharmacies",
    activePhcs: "Active PHCs",
    openShortages: "Open Shortage Alerts",

    // Messages
    success: "Success!",
    error: "Something went wrong.",
    noData: "No data available.",
    confirmDelete: "Are you sure you want to delete this item?",
    savedMedicines: "Saved Medicines",
    medicinesInList: "Medicines in your list",
    uploadedPrescriptions: "Uploaded prescriptions",
    upcomingReminders: "Upcoming reminders",
    availableInArea: "Available in your area",
    citizenPortal: "CITIZEN PORTAL",
    welcomeBack: "Welcome back",
    citizenDashboardDescription: "Manage your medicines, prescriptions and health reminders in one place.",
    frequentlyUsedServices: "Access your frequently used services.",
    searchMedicines: "Search Medicines",
    searchMedicinesDescription: "Find medicines and check availability.",
    findPharmacies: "Find Pharmacies",
    findPharmaciesDescription: "Locate pharmacies near your area.",
    myPrescriptions: "My Prescriptions",
    myPrescriptionsDescription: "View your uploaded prescriptions.",
    medicineReminders: "Medicine Reminders",
    medicineRemindersDescription: "Manage your medicine schedule.",
    latestActivities: "Your latest activities",
    prescriptionUploaded: "Prescription uploaded",
    prescriptionUploadedDetail: "Your prescription was uploaded successfully.",
    medicineReminderDetail: "Paracetamol reminder is scheduled.",
    medicineSearched: "Medicine searched",
    medicineSearchedDetail: "You searched for Amoxicillin.",
    today: "Today",
    yesterday: "Yesterday",
    twoDaysAgo: "2 days ago",
    yourMedicineSchedule: "Your medicine schedule",
    viewAllReminders: "View all reminders",
  },

  hi: {
    // App and public navigation
    appName: "मेडपल्स एआई",
    home: "होम",
    about: "हमारे बारे में",
    services: "सेवाएं",
    contact: "संपर्क",
    faq: "सवाल-जवाब",
    login: "लॉगिन",
    register: "रजिस्टर",
    logout: "लॉगआउट",
    getStarted: "शुरू करें",
    openPortal: "पोर्टल खोलें",

    // Footer
    footerDescription:
      "नागरिकों, फार्मेसियों, प्राथमिक स्वास्थ्य केंद्रों, डॉक्टरों और डिलीवरी पार्टनर्स को जोड़ने वाला एकीकृत डिजिटल स्वास्थ्य मंच।",
    platform: "प्लेटफ़ॉर्म",
    legalSupport: "कानूनी और सहायता",
    privacyPolicy: "गोपनीयता नीति",
    contactSupport: "सहायता संपर्क",
    portalLogin: "पोर्टल लॉगिन",
    copyright: "© 2026 मेडपल्स एआई। तकनीक के माध्यम से बेहतर स्वास्थ्य सेवा।",

    // Common navigation & sidebar
    navigation: "नेविगेशन",
    dashboard: "डैशबोर्ड",
    profile: "मेरी प्रोफाइल",
    settings: "सेटिंग्स",
    notifications: "सूचनाएं",
    search: "खोजें",
    help: "सहायता",
    back: "वापस",
    medicineRequests: "दवा अनुरोध",
    assignedDeliveries: "सौंपी गई डिलीवरी",
    deliveryHistory: "डिलीवरी इतिहास",
    appointments: "अपॉइंटमेंट्स",
    myPatients: "मेरे मरीज",
    connectionRequests: "कनेक्शन अनुरोध",
    schedule: "शेड्यूल",
    findDoctors: "डॉक्टर खोजें",
    myDoctors: "मेरे डॉक्टर",
    phcs: "पीएचसी केंद्र",
    shortages: "कमी अलर्ट",
    batches: "बैच प्रबंधन",
    expiry: "एक्सपायरी प्रबंधन",
    translation: "अनुवाद",

    // Common actions
    save: "बदलाव सेव करें",
    cancel: "रद्द करें",
    edit: "संपादित करें",
    delete: "हटाएं",
    update: "अपडेट करें",
    submit: "जमा करें",
    close: "बंद करें",
    viewAll: "सभी देखें",
    loading: "लोड हो रहा है...",
    refresh: "रिफ्रेश करें",
    exportCsv: "CSV डाउनलोड करें",
    markAllRead: "सभी पढ़ा हुआ चिह्नित करें",
    newRequest: "नया अनुरोध",

    // Welcome & Home
    welcome: "मेडपल्स एआई में आपका स्वागत है",
    tagline: "सभी के लिए बेहतर स्वास्थ्य सेवा और दवाइयों की उपलब्धता।",
    heroBadge: "कनेक्टेड हेल्थकेयर और मेडिसिन इंटेलिजेंस",
    heroHeadlineAccent: "स्मार्ट देखभाल",
    getStartedFree: "मुफ़्त शुरू करें",
    ecosystemEyebrow: "एक जुड़ा हुआ पारिस्थितिकी तंत्र",
    ecosystemHeading: "हर स्वास्थ्य भूमिका के लिए समर्पित कार्यक्षेत्र",
    ecosystemSubtext:
      "देखभाल श्रृंखला के प्रत्येक सहभागी के लिए विशेष डैशबोर्ड, रीयल-टाइम अलर्ट और कार्यप्रवाह।",
    ctaHeading: "मेडपल्स एआई का उपयोग करने के लिए तैयार हैं?",
    ctaSubtext:
      "अपना भूमिका-आधारित स्वास्थ्य पोर्टल खोलने के लिए नया खाता बनाएं या लॉगिन करें।",
    viewAllServices: "सभी सेवाएं देखें",

    // Public Page Titles
    aboutEyebrow: "मेडपल्स एआई के बारे में",
    aboutTitle: "स्वास्थ्य सेवाओं को अधिक सुलभ बनाना",
    servicesEyebrow: "हमारी सेवाएं",
    servicesTitle: "एक ही मंच पर सभी स्वास्थ्य सेवाएं",
    contactEyebrow: "संपर्क करें",
    contactTitle: "हम आपकी मदद के लिए यहाँ हैं",
    faqTitle: "अक्सर पूछे जाने वाले प्रश्न",
    privacyTitle: "गोपनीयता नीति",

    // Authentication
    fullName: "पूरा नाम",
    email: "ईमेल पता",
    password: "पासवर्ड",
    confirmPassword: "पासवर्ड की पुष्टि करें",
    forgotPassword: "पासवर्ड भूल गए?",
    dontHaveAccount: "क्या आपका अकाउंट नहीं है?",
    alreadyHaveAccount: "पहले से अकाउंट है?",
    createAccount: "अकाउंट बनाएं",
    creatingAccount: "अकाउंट बन रहा है...",
    loginToAccount: "अपने अकाउंट में लॉगिन करें",
    loginSubtitle: "अपने स्वास्थ्य कार्यक्षेत्र में प्रवेश करने के लिए साइन इन करें।",
    registerSubtitle: "अपनी भूमिका के अनुसार स्वास्थ्य सेवाओं के लिए पंजीकरण करें।",
    signingIn: "साइन इन हो रहा है...",
    backToHome: "होम पर वापस जाएं",
    registrationSuccess: "रजिस्ट्रेशन सफल रहा! कृपया लॉगिन करें।",
    registrationFailed: "रजिस्ट्रेशन असफल रहा। कृपया दोबारा प्रयास करें।",
    loginFailed: "लॉगिन असफल रहा। कृपया अपनी जानकारी जांचें।",

    // Profile
    personalInformation: "व्यक्तिगत जानकारी",
    contactInformation: "संपर्क जानकारी",
    locationInformation: "स्थान की जानकारी",
    phone: "फोन नंबर",
    country: "देश",
    state: "राज्य",
    city: "शहर",
    pincode: "पिन कोड",
    role: "अकाउंट की भूमिका",
    updateProfile: "प्रोफाइल अपडेट करें",
    profileUpdated: "प्रोफाइल सफलतापूर्वक अपडेट हुई!",
    profileFailed: "प्रोफाइल अपडेट नहीं हो सकी।",

    // Citizen dashboard
    overview: "अवलोकन",
    quickActions: "त्वरित कार्य",
    recentActivity: "हाल की गतिविधियां",
    reminders: "रिमाइंडर",
    medicineSearch: "दवा खोजें",
    recommendations: "सुझाव",
    nearbyPharmacies: "आस-पास की फार्मेसी",
    prescriptions: "प्रिस्क्रिप्शन",
    chatbot: "एआई स्वास्थ्य सहायक",

    // Medicine
    medicine: "दवा",
    medicineName: "दवा का नाम",
    searchMedicine: "दवाइयां खोजें...",
    available: "उपलब्ध",
    unavailable: "अनुपलब्ध",
    price: "कीमत",
    dosage: "खुराक",
    description: "विवरण",
    alternatives: "वैकल्पिक दवाइयां",

    // Prescriptions and reminders
    addPrescription: "प्रिस्क्रिप्शन जोड़ें",
    addReminder: "रिमाइंडर जोड़ें",
    medicineReminder: "दवा का रिमाइंडर",
    reminderTime: "रिमाइंडर का समय",
    dueDate: "अंतिम तिथि",
    frequency: "आवृत्ति",
    noReminders: "कोई रिमाइंडर नहीं मिला।",
    noPrescriptions: "कोई प्रिस्क्रिप्शन नहीं मिला।",

    // Pharmacy & PHC & Admin
    inventory: "इन्वेंटरी",
    medicines: "दवाइयां",
    transfers: "स्टॉक ट्रांसफर",
    reports: "रिपोर्ट",
    quantity: "मात्रा",
    patients: "मरीज",
    patientRecords: "मरीजों का रिकॉर्ड",
    visits: "दौरे",
    followUps: "फॉलो-अप",
    users: "उपयोगकर्ता प्रबंधन",
    pharmacies: "फार्मेसी",
    analytics: "विश्लेषण",
    aiInsights: "एआई इनसाइट्स",

    // Role Portals
    doctorPortal: "डॉक्टर क्लिनिकल पोर्टल",
    doctorDashboardDesc: "आज के परामर्श देखें, मरीज अनुरोध स्वीकार करें और डिजिटल प्रिस्क्रिप्शन जारी करें।",
    newPrescription: "नया प्रिस्क्रिप्शन",
    activeAppointments: "सक्रिय अपॉइंटमेंट्स",
    prescriptionsIssued: "जारी प्रिस्क्रिप्शन",
    deliveryPortal: "डिलीवरी पार्टनर पोर्टल",
    deliveryDashboardDesc: "सक्रिय दवा डिलीवरी ट्रैक करें, स्थिति अपडेट करें और मार्ग प्रदर्शन देखें।",
    openDispatchQueue: "डिस्पैच कतार खोलें",
    activeDeliveries: "सक्रिय डिलीवरी",
    completedToday: "आज पूर्ण हुईं",
    totalDistance: "कुल दूरी",
    avgDeliveryTime: "औसत डिलीवरी समय",
    adminPortal: "सिस्टम प्रशासन",
    adminDashboardTitle: "एडमिन नियंत्रण केंद्र",
    adminDashboardDesc: "प्लेटफ़ॉर्म वृद्धि, फार्मेसी सत्यापन, पीएचसी आपूर्ति और एआई पूर्वानुमान की निगरानी करें।",
    openAiInsights: "AI इनसाइट्स खोलें",
    registeredNodes: "पंजीकृत खाते",
    partnerPharmacies: "पार्टनर फार्मेसियां",
    activePhcs: "सक्रिय पीएचसी",
    openShortages: "दवा कमी अलर्ट",

    // Messages
    success: "सफल!",
    error: "कुछ गलत हुआ।",
    noData: "कोई जानकारी उपलब्ध नहीं है।",
    confirmDelete: "क्या आप वाकई इस आइटम को हटाना चाहते हैं?",
    savedMedicines: "सहेजी गई दवाइयाँ",
    medicinesInList: "आपकी सूची में दवाइयाँ",
    uploadedPrescriptions: "अपलोड किए गए प्रिस्क्रिप्शन",
    upcomingReminders: "आने वाले रिमाइंडर",
    availableInArea: "आपके क्षेत्र में उपलब्ध",
    citizenPortal: "नागरिक पोर्टल",
    welcomeBack: "वापसी पर स्वागत है",
    citizenDashboardDescription: "अपनी दवाइयों, प्रिस्क्रिप्शन और स्वास्थ्य रिमाइंडर को एक ही जगह प्रबंधित करें।",
    frequentlyUsedServices: "अपनी अक्सर उपयोग की जाने वाली सेवाओं तक पहुँचें।",
    searchMedicines: "दवाइयाँ खोजें",
    searchMedicinesDescription: "दवाइयाँ खोजें और उनकी उपलब्धता जाँचें।",
    findPharmacies: "फार्मेसी खोजें",
    findPharmaciesDescription: "अपने क्षेत्र के पास की फार्मेसी खोजें।",
    myPrescriptions: "मेरे प्रिस्क्रिप्शन",
    myPrescriptionsDescription: "अपने अपलोड किए गए प्रिस्क्रिप्शन देखें।",
    medicineReminders: "दवा रिमाइंडर",
    medicineRemindersDescription: "अपनी दवा का समय निर्धारित करें।",
    latestActivities: "आपकी हाल की गतिविधियाँ",
    prescriptionUploaded: "प्रिस्क्रिप्शन अपलोड हुआ",
    prescriptionUploadedDetail: "आपका प्रिस्क्रिप्शन सफलतापूर्वक अपलोड हुआ।",
    medicineReminderDetail: "पैरासिटामोल का रिमाइंडर निर्धारित है।",
    medicineSearched: "दवा खोजी गई",
    medicineSearchedDetail: "आपने Amoxicillin खोजी।",
    today: "आज",
    yesterday: "कल",
    twoDaysAgo: "2 दिन पहले",
    yourMedicineSchedule: "आपकी दवा का समय",
    viewAllReminders: "सभी रिमाइंडर देखें",
  },

  ta: {
    // App and public navigation
    appName: "மெட்பல்ஸ் ஏஐ",
    home: "முகப்பு",
    about: "எங்களைப் பற்றி",
    services: "சேவைகள்",
    contact: "தொடர்பு",
    faq: "கேள்வி-பதில்",
    login: "உள்நுழை",
    register: "பதிவு",
    logout: "வெளியேறு",
    getStarted: "தொடங்குங்கள்",
    openPortal: "போர்ட்டலைத் திற",

    // Footer
    footerDescription:
      "குடிமக்கள், மருந்தகங்கள், ஆரம்ப சுகாதார நிலையங்கள், மருத்துவர்கள் மற்றும் டெலிவரி கூட்டாளர்களை இணைக்கும் ஒருங்கிணைந்த டிஜிட்டல் சுகாதார தளம்.",
    platform: "தளம்",
    legalSupport: "சட்டம் & ஆதரவு",
    privacyPolicy: "தனியுரிமைக் கொள்கை",
    contactSupport: "ஆதரவு தொடர்பு",
    portalLogin: "போர்ட்டல் உள்நுழைவு",
    copyright: "© 2026 மெட்பல்ஸ் ஏஐ. தொழில்நுட்பத்தின் மூலம் சிறந்த சுகாதார அணுகல்.",

    // Common navigation & sidebar
    navigation: "வழிசெலுத்தல்",
    dashboard: "டாஷ்போர்டு",
    profile: "எனது சுயவிவரம்",
    settings: "அமைப்புகள்",
    notifications: "அறிவிப்புகள்",
    search: "தேடல்",
    help: "உதவி",
    back: "பின்செல்",
    medicineRequests: "மருந்து கோரிக்கைகள்",
    assignedDeliveries: "ஒதுக்கப்பட்ட டெலிவரிகள்",
    deliveryHistory: "டெலிவரி வரலாறு",
    appointments: "சந்திப்புகள்",
    myPatients: "எனது நோயாளிகள்",
    connectionRequests: "இணைப்பு கோரிக்கைகள்",
    schedule: "அட்டவணை",
    findDoctors: "மருத்துவர்களைத் தேடு",
    myDoctors: "எனது மருத்துவர்கள்",
    phcs: "PHC மையங்கள்",
    shortages: "பற்றாக்குறை எச்சரிக்கைகள்",
    batches: "தொகுதிகள்",
    expiry: "காலாவதி மேலாண்மை",
    translation: "மொழிபெயர்ப்பு",

    // Common actions
    save: "மாற்றங்களைச் சேமி",
    cancel: "ரத்து செய்",
    edit: "திருத்து",
    delete: "நீக்கு",
    update: "புதுப்பி",
    submit: "சமர்ப்பி",
    close: "மூடு",
    viewAll: "அனைத்தையும் காண்க",
    loading: "ஏற்றப்படுகிறது...",
    refresh: "புதுப்பி",
    exportCsv: "CSV பதிவிறக்கு",
    markAllRead: "அனைத்தையும் படித்ததாகக் குறி",
    newRequest: "புதிய கோரிக்கை",

    // Welcome & Home
    welcome: "MedPulse AI-க்கு வரவேற்கிறோம்",
    tagline: "அனைவருக்கும் சிறந்த சுகாதார சேவையும் மருந்து அணுகலும்.",
    heroBadge: "இணைக்கப்பட்ட சுகாதாரம் & மருந்து நுண்ணறிவு",
    heroHeadlineAccent: "ஸ்மார்ட் பராமரிப்பு",
    getStartedFree: "இலவசமாகத் தொடங்குங்கள்",
    ecosystemEyebrow: "ஒரே இணைக்கப்பட்ட அமைப்பு",
    ecosystemHeading: "ஒவ்வொரு சுகாதாரப் பங்குக்கும் பிரத்யேக பணியிடங்கள்",
    ecosystemSubtext:
      "ஒவ்வொரு பங்கேற்பாளருக்கும் தனிப்பயன் டாஷ்போர்டுகள், நேரடி எச்சரிக்கைகள் மற்றும் பணிப்பாய்வுகள்.",
    ctaHeading: "MedPulse AI-ஐப் பயன்படுத்தத் தயாரா?",
    ctaSubtext:
      "உங்கள் பங்கு சார்ந்த சுகாதார பணியிடத்தை அணுக கணக்கை உருவாக்கவும் அல்லது உள்நுழையவும்.",
    viewAllServices: "அனைத்து சேவைகளையும் காண்க",

    // Public Page Titles
    aboutEyebrow: "MedPulse AI பற்றி",
    aboutTitle: "சுகாதார சேவையை எளிதாக்குதல்",
    servicesEyebrow: "எங்கள் சேவைகள்",
    servicesTitle: "ஒரே தளத்தில் அனைத்து சுகாதார சேவைகளும்",
    contactEyebrow: "தொடர்பு கொள்ள",
    contactTitle: "உதவ நாங்கள் இங்கே இருக்கிறோம்",
    faqTitle: "அடிக்கடி கேட்கப்படும் கேள்விகள்",
    privacyTitle: "தனியுரிமைக் கொள்கை",

    // Authentication
    fullName: "முழுப் பெயர்",
    email: "மின்னஞ்சல் முகவரி",
    password: "கடவுச்சொல்",
    confirmPassword: "கடவுச்சொல்லை உறுதிப்படுத்தவும்",
    forgotPassword: "கடவுச்சொல் மறந்துவிட்டதா?",
    dontHaveAccount: "கணக்கு இல்லையா?",
    alreadyHaveAccount: "ஏற்கனவே கணக்கு உள்ளதா?",
    createAccount: "கணக்கை உருவாக்கு",
    creatingAccount: "கணக்கு உருவாக்கப்படுகிறது...",
    loginToAccount: "உங்கள் கணக்கில் உள்நுழையவும்",
    loginSubtitle: "உங்கள் சுகாதார பணியிடத்தை அணுக உள்நுழையவும்.",
    registerSubtitle: "உங்கள் பங்கிற்கு ஏற்ப சுகாதார சேவைகளைப் பெற பதிவு செய்யவும்.",
    signingIn: "உள்நுழைகிறது...",
    backToHome: "முகப்புக்குத் திரும்பு",
    registrationSuccess: "பதிவு வெற்றிகரமாக முடிந்தது! தயவுசெய்து உள்நுழையவும்.",
    registrationFailed: "பதிவு தோல்வியடைந்தது. மீண்டும் முயற்சிக்கவும்.",
    loginFailed: "உள்நுழைவு தோல்வியடைந்தது. உங்கள் விவரங்களைச் சரிபார்க்கவும்.",

    // Profile
    personalInformation: "தனிப்பட்ட தகவல்",
    contactInformation: "தொடர்பு தகவல்",
    locationInformation: "இருப்பிடத் தகவல்",
    phone: "தொலைபேசி எண்",
    country: "நாடு",
    state: "மாநிலம்",
    city: "நகரம்",
    pincode: "அஞ்சல் குறியீடு",
    role: "கணக்கின் பங்கு",
    updateProfile: "சுயவிவரத்தைப் புதுப்பி",
    profileUpdated: "சுயவிவரம் வெற்றிகரமாகப் புதுப்பிக்கப்பட்டது!",
    profileFailed: "சுயவிவரத்தைப் புதுப்பிக்க முடியவில்லை.",

    // Citizen dashboard
    overview: "கண்ணோட்டம்",
    quickActions: "விரைவான செயல்கள்",
    recentActivity: "சமீபத்திய செயல்பாடுகள்",
    reminders: "நினைவூட்டல்கள்",
    medicineSearch: "மருந்து தேடல்",
    recommendations: "பரிந்துரைகள்",
    nearbyPharmacies: "அருகிலுள்ள மருந்தகங்கள்",
    prescriptions: "மருந்துச் சீட்டுகள்",
    chatbot: "AI சுகாதார உதவியாளர்",

    // Medicine
    medicine: "மருந்து",
    medicineName: "மருந்தின் பெயர்",
    searchMedicine: "மருந்துகளைத் தேடுங்கள்...",
    available: "கிடைக்கிறது",
    unavailable: "கிடைக்கவில்லை",
    price: "விலை",
    dosage: "மருந்தளவு",
    description: "விளக்கம்",
    alternatives: "மாற்று மருந்துகள்",

    // Prescriptions and reminders
    addPrescription: "மருந்துச் சீட்டைச் சேர்",
    addReminder: "நினைவூட்டலைச் சேர்",
    medicineReminder: "மருந்து நினைவூட்டல்",
    reminderTime: "நினைவூட்டல் நேரம்",
    dueDate: "கடைசி தேதி",
    frequency: "அடிக்கடி",
    noReminders: "நினைவூட்டல்கள் எதுவும் இல்லை.",
    noPrescriptions: "மருந்துச் சீட்டுகள் எதுவும் இல்லை.",

    // Pharmacy & PHC & Admin
    inventory: "சரக்கு இருப்பு",
    medicines: "மருந்துகள்",
    transfers: "சரக்கு பரிமாற்றங்கள்",
    reports: "அறிக்கைகள்",
    quantity: "அளவு",
    patients: "நோயாளிகள்",
    patientRecords: "நோயாளிகளின் பதிவுகள்",
    visits: "வருகைகள்",
    followUps: "தொடர் கண்காணிப்பு",
    users: "பயனர்கள்",
    pharmacies: "மருந்தகங்கள்",
    analytics: "பகுப்பாய்வு",
    aiInsights: "AI நுண்ணறிவுகள்",

    // Role Portals
    doctorPortal: "மருத்துவர் மருத்துவப் போர்ட்டல்",
    doctorDashboardDesc: "இன்றைய ஆலோசனைகளை மதிப்பாய்வு செய்து டிஜிட்டல் மருந்துச் சீட்டுகளை வழங்கவும்.",
    newPrescription: "புதிய மருந்துச் சீட்டு",
    activeAppointments: "செயலில் உள்ள சந்திப்புகள்",
    prescriptionsIssued: "வழங்கப்பட்ட சீட்டுகள்",
    deliveryPortal: "டெலிவரி கூட்டாளர் போர்ட்டல்",
    deliveryDashboardDesc: "செயலில் உள்ள மருந்து டெலிவரிகளைக் கண்காணித்து நிலையைப் புதுப்பிக்கவும்.",
    openDispatchQueue: "அனுப்பு வரிசையைத் திற",
    activeDeliveries: "செயலில் உள்ள டெலிவரிகள்",
    completedToday: "இன்று முடிந்தவை",
    totalDistance: "மொத்த தூரம்",
    avgDeliveryTime: "சராசரி டெலிவரி நேரம்",
    adminPortal: "அமைப்பு நிர்வாகம்",
    adminDashboardTitle: "நிர்வாக கட்டுப்பாட்டு மையம்",
    adminDashboardDesc: "மருந்தக சரிபார்ப்பு, PHC இருப்பு மற்றும் AI முன்னறிவிப்புகளைக் கண்காணிக்கவும்.",
    openAiInsights: "AI நுண்ணறிவுகளைத் திற",
    registeredNodes: "பதிவு செய்யப்பட்ட கணக்குகள்",
    partnerPharmacies: "கூட்டாளர் மருந்தகங்கள்",
    activePhcs: "செயலில் உள்ள PHC-கள்",
    openShortages: "மருந்து பற்றாக்குறைகள்",

    // Messages
    success: "வெற்றி!",
    error: "ஏதோ தவறு ஏற்பட்டுள்ளது.",
    noData: "தகவல்கள் எதுவும் இல்லை.",
    confirmDelete: "இந்த உருப்படியை நிச்சயமாக நீக்க விரும்புகிறீர்களா?",
    savedMedicines: "சேமித்த மருந்துகள்",
    medicinesInList: "உங்கள் பட்டியலில் உள்ள மருந்துகள்",
    uploadedPrescriptions: "பதிவேற்றிய மருந்துச் சீட்டுகள்",
    upcomingReminders: "வரவிருக்கும் நினைவூட்டல்கள்",
    availableInArea: "உங்கள் பகுதியில் கிடைக்கின்றன",
    citizenPortal: "குடிமக்கள் தளம்",
    welcomeBack: "மீண்டும் வரவேற்கிறோம்",
    citizenDashboardDescription: "உங்கள் மருந்துகள், மருந்துச் சீட்டுகள் மற்றும் சுகாதார நினைவூட்டல்களை ஒரே இடத்தில் நிர்வகிக்கவும்.",
    frequentlyUsedServices: "நீங்கள் அடிக்கடி பயன்படுத்தும் சேவைகளை அணுகவும்.",
    searchMedicines: "மருந்துகளைத் தேடுங்கள்",
    searchMedicinesDescription: "மருந்துகளைக் கண்டறிந்து கிடைக்கும் தன்மையைச் சரிபார்க்கவும்.",
    findPharmacies: "மருந்தகங்களைக் கண்டறியுங்கள்",
    findPharmaciesDescription: "உங்கள் பகுதிக்கு அருகிலுள்ள மருந்தகங்களைக் கண்டறியுங்கள்.",
    myPrescriptions: "எனது மருந்துச் சீட்டுகள்",
    myPrescriptionsDescription: "நீங்கள் பதிவேற்றிய மருந்துச் சீட்டுகளைப் பார்க்கவும்.",
    medicineReminders: "மருந்து நினைவூட்டல்கள்",
    medicineRemindersDescription: "உங்கள் மருந்து அட்டவணையை நிர்வகிக்கவும்.",
    latestActivities: "உங்கள் சமீபத்திய செயல்பாடுகள்",
    prescriptionUploaded: "மருந்துச் சீட்டு பதிவேற்றப்பட்டது",
    prescriptionUploadedDetail: "உங்கள் மருந்துச் சீட்டு வெற்றிகரமாக பதிவேற்றப்பட்டது.",
    medicineReminderDetail: "பாராசிட்டமால் நினைவூட்டல் திட்டமிடப்பட்டுள்ளது.",
    medicineSearched: "மருந்து தேடப்பட்டது",
    medicineSearchedDetail: "நீங்கள் Amoxicillin-ஐத் தேடினீர்கள்.",
    today: "இன்று",
    yesterday: "நேற்று",
    twoDaysAgo: "2 நாட்களுக்கு முன்பு",
    yourMedicineSchedule: "உங்கள் மருந்து அட்டவணை",
    viewAllReminders: "அனைத்து நினைவூட்டல்களையும் காண்க",
  },
};

const LanguageContext = createContext(null);

const LANGUAGE_KEY = "language";
const SUPPORTED_LANGUAGES = ["en", "hi", "ta"];

function getInitialLanguage() {
  try {
    const savedLanguage = localStorage.getItem(LANGUAGE_KEY);
    return SUPPORTED_LANGUAGES.includes(savedLanguage) ? savedLanguage : "en";
  } catch {
    return "en";
  }
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getInitialLanguage);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = language;
    }
  }, [language]);

  useEffect(() => {
    const onStorage = (event) => {
      if (event.key === LANGUAGE_KEY && SUPPORTED_LANGUAGES.includes(event.newValue)) {
        setLanguage(event.newValue);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const changeLanguage = (newLanguage) => {
    if (!SUPPORTED_LANGUAGES.includes(newLanguage)) return;
    try {
      localStorage.setItem(LANGUAGE_KEY, newLanguage);
    } catch (error) {
      console.error("Unable to save language preference:", error);
    }
    setLanguage(newLanguage);
  };

  const t = (key) => {
    return translations[language]?.[key] ?? translations.en[key] ?? key;
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        changeLanguage,
        t,
        supportedLanguages: SUPPORTED_LANGUAGES,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguageContext() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguageContext must be used inside LanguageProvider");
  }
  return context;
}
