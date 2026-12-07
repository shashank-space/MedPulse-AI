import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  Bot,
  Clock3,
  HeartPulse,
  MessageCircle,
  Pill,
  Send,
  ShieldCheck,
  Sparkles,
  Trash2,
  UserRound,
} from "lucide-react";
import useLanguage from "../../hooks/useLanguage";

const translations = {
  en: {
    title: "AI Health Assistant",
    subtitle: "Ask general health and medicine questions",
    online: "Demo assistant",
    welcomeTitle: "Hello! How can I help you today?",
    welcomeText:
      "You can ask me general questions about medicines, common symptoms, healthy habits, or how to use MedPulse AI.",
    quickTitle: "Try asking",
    prompts: [
      "What should I know before taking paracetamol?",
      "How can I manage a common cold?",
      "What is a medicine reminder?",
      "How can I find a nearby pharmacy?",
    ],
    placeholder: "Type your health question...",
    disclaimer:
      "This assistant provides general information only. It cannot diagnose conditions or replace a qualified healthcare professional.",
    send: "Send message",
    clear: "Clear chat",
    you: "You",
    assistant: "MedPulse Assistant",
    typing: "Preparing a response...",
    empty: "Please type a message first.",
    cleared: "Chat cleared. How can I help you?",
    medicineTitle: "Medicine information",
    medicineText:
      "Before taking any medicine, read the label and follow the instructions from your doctor or pharmacist. Check the correct dose, timing, possible allergies, interactions, and expiry date. Do not start, stop, or change a prescribed medicine without professional advice.",
    symptomsTitle: "Common symptoms",
    symptomsText:
      "For mild symptoms, rest, drink enough fluids, and monitor how you feel. The right care depends on your age, medical history, and symptoms. Seek medical advice if symptoms persist, worsen, or concern you.",
    reminderTitle: "Medicine reminders",
    reminderText:
      "A medicine reminder helps you keep track of when to take a medicine. In MedPulse AI, open Reminders from the citizen menu to add a medicine, instructions, date, and time. Follow the schedule prescribed by your healthcare professional.",
    pharmacyTitle: "Finding a pharmacy",
    pharmacyText:
      "Open Nearby Pharmacies from the citizen menu to look for pharmacies around your selected location. Check the pharmacy's availability and contact it directly before travelling.",
    generalTitle: "General health information",
    generalText:
      "I can help with general health education and navigation around MedPulse AI. Please share a little more detail about what you want to know. For personal medical advice, consult a qualified doctor or pharmacist.",
    emergency:
      "If someone is having severe breathing difficulty, chest pain, signs of stroke, severe bleeding, loss of consciousness, or another medical emergency, seek emergency medical help immediately. Do not wait for a chatbot response.",
    footer: "MedPulse AI • Health information assistant",
    timeNow: "Just now",
  },
  hi: {
    title: "AI स्वास्थ्य सहायक",
    subtitle: "स्वास्थ्य और दवाइयों से जुड़े सामान्य प्रश्न पूछें",
    online: "डेमो सहायक",
    welcomeTitle: "नमस्ते! आज मैं आपकी कैसे मदद कर सकता हूँ?",
    welcomeText:
      "आप दवाइयों, सामान्य लक्षणों, स्वस्थ आदतों या MedPulse AI के उपयोग के बारे में सामान्य प्रश्न पूछ सकते हैं।",
    quickTitle: "यह पूछकर देखें",
    prompts: [
      "पैरासिटामोल लेने से पहले क्या जानना चाहिए?",
      "सामान्य सर्दी-जुकाम में क्या करें?",
      "दवा रिमाइंडर क्या होता है?",
      "नज़दीकी फार्मेसी कैसे खोजें?",
    ],
    placeholder: "अपना स्वास्थ्य संबंधी प्रश्न लिखें...",
    disclaimer:
      "यह सहायक केवल सामान्य जानकारी देता है। यह बीमारी का निदान नहीं कर सकता और डॉक्टर की सलाह का विकल्प नहीं है।",
    send: "संदेश भेजें",
    clear: "चैट साफ़ करें",
    you: "आप",
    assistant: "MedPulse सहायक",
    typing: "जवाब तैयार किया जा रहा है...",
    empty: "कृपया पहले संदेश लिखें।",
    cleared: "चैट साफ़ कर दी गई है। मैं आपकी कैसे मदद कर सकता हूँ?",
    medicineTitle: "दवा की जानकारी",
    medicineText:
      "कोई भी दवा लेने से पहले उसका लेबल पढ़ें और डॉक्टर या फार्मासिस्ट के निर्देशों का पालन करें। सही खुराक, समय, एलर्जी, अन्य दवाओं के साथ प्रतिक्रिया और एक्सपायरी तारीख जाँचें। विशेषज्ञ की सलाह के बिना निर्धारित दवा शुरू, बंद या उसकी खुराक न बदलें।",
    symptomsTitle: "सामान्य लक्षण",
    symptomsText:
      "हल्के लक्षणों में आराम करें, पर्याप्त तरल पदार्थ लें और अपनी स्थिति पर ध्यान दें। सही देखभाल आपकी उम्र, स्वास्थ्य इतिहास और लक्षणों पर निर्भर करती है। लक्षण बने रहें या बढ़ें तो डॉक्टर से सलाह लें।",
    reminderTitle: "दवा रिमाइंडर",
    reminderText:
      "दवा रिमाइंडर आपको दवा लेने का समय याद रखने में मदद करता है। MedPulse AI में Citizen मेनू से Reminders खोलें और दवा, निर्देश, तारीख और समय जोड़ें। डॉक्टर द्वारा बताए गए शेड्यूल का पालन करें।",
    pharmacyTitle: "फार्मेसी खोजें",
    pharmacyText:
      "Citizen मेनू में Nearby Pharmacies खोलकर चुनी गई लोकेशन के आसपास फार्मेसी खोजें। जाने से पहले उपलब्धता जाँचें और फार्मेसी से सीधे संपर्क करें।",
    generalTitle: "सामान्य स्वास्थ्य जानकारी",
    generalText:
      "मैं सामान्य स्वास्थ्य जानकारी और MedPulse AI के उपयोग में मदद कर सकता हूँ। कृपया अपना प्रश्न थोड़ा विस्तार से बताएं। व्यक्तिगत चिकित्सा सलाह के लिए योग्य डॉक्टर या फार्मासिस्ट से संपर्क करें।",
    emergency:
      "यदि किसी को साँस लेने में गंभीर परेशानी, सीने में दर्द, स्ट्रोक के लक्षण, गंभीर रक्तस्राव, बेहोशी या कोई अन्य मेडिकल इमरजेंसी हो, तो तुरंत आपातकालीन चिकित्सा सहायता लें। चैटबॉट के जवाब का इंतज़ार न करें।",
    footer: "MedPulse AI • स्वास्थ्य जानकारी सहायक",
    timeNow: "अभी",
  },
  ta: {
    title: "AI சுகாதார உதவியாளர்",
    subtitle: "பொதுவான உடல்நலம் மற்றும் மருந்து கேள்விகளைக் கேளுங்கள்",
    online: "டெமோ உதவியாளர்",
    welcomeTitle: "வணக்கம்! இன்று நான் உங்களுக்கு எப்படி உதவலாம்?",
    welcomeText:
      "மருந்துகள், பொதுவான அறிகுறிகள், ஆரோக்கியமான பழக்கங்கள் அல்லது MedPulse AI பயன்பாடு குறித்து பொதுவான கேள்விகளைக் கேட்கலாம்.",
    quickTitle: "இவற்றைக் கேட்கலாம்",
    prompts: [
      "பாராசிட்டமால் எடுத்துக்கொள்வதற்கு முன் என்ன தெரிந்திருக்க வேண்டும்?",
      "சாதாரண சளியை எவ்வாறு சமாளிப்பது?",
      "மருந்து நினைவூட்டல் என்றால் என்ன?",
      "அருகிலுள்ள மருந்தகத்தை எப்படிக் கண்டுபிடிப்பது?",
    ],
    placeholder: "உங்கள் உடல்நலக் கேள்வியை எழுதுங்கள்...",
    disclaimer:
      "இந்த உதவியாளர் பொதுவான தகவல்களை மட்டுமே வழங்குகிறது. இது நோயைக் கண்டறியவோ மருத்துவரின் ஆலோசனைக்கு மாற்றாகவோ முடியாது.",
    send: "செய்தியை அனுப்பு",
    clear: "உரையாடலை அழி",
    you: "நீங்கள்",
    assistant: "MedPulse உதவியாளர்",
    typing: "பதில் தயாராகிறது...",
    empty: "முதலில் ஒரு செய்தியை உள்ளிடவும்.",
    cleared: "உரையாடல் அழிக்கப்பட்டது. நான் எப்படி உதவலாம்?",
    medicineTitle: "மருந்து தகவல்",
    medicineText:
      "எந்த மருந்தையும் எடுத்துக்கொள்வதற்கு முன் அதன் லேபிளைப் படித்து மருத்துவர் அல்லது மருந்தாளரின் வழிமுறைகளைப் பின்பற்றுங்கள். சரியான அளவு, நேரம், ஒவ்வாமை, மருந்து தொடர்புகள் மற்றும் காலாவதி தேதியைச் சரிபார்க்கவும். மருத்துவ ஆலோசனையின்றி பரிந்துரைக்கப்பட்ட மருந்தைத் தொடங்கவோ நிறுத்தவோ அல்லது அளவை மாற்றவோ வேண்டாம்.",
    symptomsTitle: "பொதுவான அறிகுறிகள்",
    symptomsText:
      "லேசான அறிகுறிகள் இருந்தால் ஓய்வெடுத்து, போதுமான திரவங்களை அருந்தி, உங்கள் நிலையை கவனியுங்கள். சரியான பராமரிப்பு உங்கள் வயது, மருத்துவ வரலாறு மற்றும் அறிகுறிகளைப் பொறுத்தது. அறிகுறிகள் நீடித்தாலோ மோசமடைந்தாலோ மருத்துவரை அணுகுங்கள்.",
    reminderTitle: "மருந்து நினைவூட்டல்கள்",
    reminderText:
      "மருந்து நினைவூட்டல் மருந்தை எப்போது எடுத்துக்கொள்ள வேண்டும் என்பதை நினைவில் வைக்க உதவும். MedPulse AI-யில் Citizen மெனுவிலிருந்து Reminders-ஐத் திறந்து மருந்து, வழிமுறைகள், தேதி மற்றும் நேரத்தைச் சேர்க்கவும். மருத்துவர் பரிந்துரைத்த அட்டவணையைப் பின்பற்றுங்கள்.",
    pharmacyTitle: "மருந்தகத்தைக் கண்டறிதல்",
    pharmacyText:
      "Citizen மெனுவிலிருந்து Nearby Pharmacies-ஐத் திறந்து தேர்ந்தெடுத்த இடத்திற்கு அருகிலுள்ள மருந்தகங்களைத் தேடுங்கள். செல்லும் முன் இருப்பைச் சரிபார்த்து மருந்தகத்தை நேரடியாகத் தொடர்புகொள்ளுங்கள்.",
    generalTitle: "பொதுவான சுகாதாரத் தகவல்",
    generalText:
      "பொதுவான சுகாதாரக் கல்வி மற்றும் MedPulse AI பயன்பாடு குறித்து நான் உதவ முடியும். நீங்கள் அறிய விரும்புவதைச் சற்று விரிவாகக் கூறுங்கள். தனிப்பட்ட மருத்துவ ஆலோசனைக்கு தகுதியான மருத்துவர் அல்லது மருந்தாளரை அணுகுங்கள்.",
    emergency:
      "கடுமையான மூச்சுத்திணறல், மார்பு வலி, பக்கவாத அறிகுறிகள், அதிக இரத்தப்போக்கு, மயக்கம் அல்லது வேறு மருத்துவ அவசரநிலை ஏற்பட்டால் உடனடியாக அவசர மருத்துவ உதவியை நாடுங்கள். chatbot பதிலுக்காகக் காத்திருக்க வேண்டாம்.",
    footer: "MedPulse AI • சுகாதார தகவல் உதவியாளர்",
    timeNow: "இப்போது",
  },
};

const getLocalReply = (message, copy) => {
  const text = message.toLowerCase();

  if (
    /emergency|urgent|chest pain|can't breathe|cannot breathe|breathing problem|stroke|unconscious|severe bleeding|बेहोश|सीने में दर्द|सांस नहीं|மார்பு வலி|மூச்சு|மயக்கம்/.test(
      text
    )
  ) {
    return { title: copy.emergency, text: copy.emergency, urgent: true };
  }

  if (
    /paracetamol|medicine|medication|tablet|capsule|dose|दवा|गोली|खुराक|மருந்து|மாத்திரை|அளவு/.test(
      text
    )
  ) {
    return { title: copy.medicineTitle, text: copy.medicineText };
  }

  if (
    /cold|cough|fever|headache|symptom|sick|सर्दी|खांसी|बुखार|सिरदर्द|लक्षण|சளி|இருமல்|காய்ச்சல்|தலைவலி/.test(
      text
    )
  ) {
    return { title: copy.symptomsTitle, text: copy.symptomsText };
  }

  if (
    /reminder|schedule|remember|रिमाइंडर|याद|समय|நினைவூட்டல்|நினைவில்/.test(
      text
    )
  ) {
    return { title: copy.reminderTitle, text: copy.reminderText };
  }

  if (
    /pharmacy|chemist|medical store|medicine shop|फार्मेसी|दवाई की दुकान|மருந்தகம்|மருந்துக் கடை/.test(
      text
    )
  ) {
    return { title: copy.pharmacyTitle, text: copy.pharmacyText };
  }

  return { title: copy.generalTitle, text: copy.generalText };
};

function Chatbot() {
  const { language } = useLanguage();
  const copy = translations[language] || translations.en;

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showEmptyError, setShowEmptyError] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const sendMessage = (value = input) => {
    const trimmed = value.trim();

    if (!trimmed || isTyping) {
      if (!trimmed) setShowEmptyError(true);
      return;
    }

    setShowEmptyError(false);

    const userMessage = {
      id: `${Date.now()}-user`,
      role: "user",
      text: trimmed,
      time: new Date(),
    };

    setMessages((current) => [...current, userMessage]);
    setInput("");
    setIsTyping(true);

    // Frontend demo response. Connect this function to chatbotService.js
    // when the backend AI endpoint is ready.
    window.setTimeout(() => {
      const reply = getLocalReply(trimmed, copy);
      setMessages((current) => [
        ...current,
        {
          id: `${Date.now()}-assistant`,
          role: "assistant",
          text: reply.text,
          title: reply.title,
          urgent: reply.urgent || false,
          time: new Date(),
        },
      ]);
      setIsTyping(false);
    }, 650);
  };

  const clearChat = () => {
    setMessages([]);
    setInput("");
    setShowEmptyError(false);
    setIsTyping(false);
  };

  const formatTime = (date) =>
    new Intl.DateTimeFormat(language === "hi" ? "hi-IN" : language === "ta" ? "ta-IN" : "en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);

  return (
    <div className="mx-auto flex h-[calc(100vh-7rem)] min-h-[620px] max-w-6xl flex-col gap-5 p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-100 text-teal-700 dark:bg-teal-900/50 dark:text-teal-300">
            <HeartPulse size={25} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              {copy.title}
            </h1>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {copy.subtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700 dark:bg-amber-900/30 dark:text-amber-300">
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            {copy.online}
          </span>
          <button
            type="button"
            onClick={clearChat}
            disabled={messages.length === 0}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
          >
            <Trash2 size={16} />
            <span className="hidden sm:inline">{copy.clear}</span>
          </button>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4 dark:border-slate-800">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-600 text-white">
            <Bot size={22} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-semibold text-slate-900 dark:text-white">
              {copy.assistant}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {copy.footer}
            </p>
          </div>
          <ShieldCheck className="text-teal-600 dark:text-teal-400" size={21} />
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto bg-slate-50/70 p-4 sm:p-6 dark:bg-slate-950/40">
          {messages.length === 0 && (
            <div className="mx-auto flex max-w-2xl flex-col items-center py-6 text-center sm:py-10">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-teal-100 text-teal-700 dark:bg-teal-900/50 dark:text-teal-300">
                <Sparkles size={30} />
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                {copy.welcomeTitle}
              </h2>
              <p className="mt-2 max-w-lg text-sm leading-6 text-slate-500 dark:text-slate-400">
                {copy.welcomeText}
              </p>

              <div className="mt-8 w-full text-left">
                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                  {copy.quickTitle}
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {copy.prompts.map((prompt, index) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="group flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left text-sm text-slate-700 transition hover:border-teal-300 hover:bg-teal-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-teal-700 dark:hover:bg-teal-950/40"
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 group-hover:bg-teal-100 dark:bg-teal-900/40 dark:text-teal-300">
                        {index === 0 ? (
                          <Pill size={17} />
                        ) : index === 1 ? (
                          <HeartPulse size={17} />
                        ) : index === 2 ? (
                          <Clock3 size={17} />
                        ) : (
                          <MessageCircle size={17} />
                        )}
                      </span>
                      <span className="leading-5">{prompt}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {messages.map((message) => {
            const isUser = message.role === "user";

            return (
              <div
                key={message.id}
                className={`flex items-end gap-2.5 ${
                  isUser ? "justify-end" : "justify-start"
                }`}
              >
                {!isUser && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-600 text-white">
                    <Bot size={17} />
                  </div>
                )}

                <div
                  className={`max-w-[88%] sm:max-w-[75%] ${
                    isUser ? "items-end" : "items-start"
                  } flex flex-col`}
                >
                  <div
                    className={`rounded-2xl px-4 py-3 text-sm leading-6 shadow-sm ${
                      isUser
                        ? "rounded-br-md bg-teal-600 text-white"
                        : message.urgent
                        ? "rounded-bl-md border border-red-200 bg-red-50 text-red-900 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200"
                        : "rounded-bl-md border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    }`}
                  >
                    {message.title && (
                      <p className="mb-1 font-semibold">{message.title}</p>
                    )}
                    <p className="whitespace-pre-wrap">{message.text}</p>
                  </div>
                  <span className="mt-1 px-1 text-[11px] text-slate-400">
                    {formatTime(message.time)}
                  </span>
                </div>

                {isUser && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-100 text-sky-700 dark:bg-sky-900/50 dark:text-sky-300">
                    <UserRound size={17} />
                  </div>
                )}
              </div>
            );
          })}

          {isTyping && (
            <div className="flex items-end gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-600 text-white">
                <Bot size={17} />
              </div>
              <div className="rounded-2xl rounded-bl-md border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
                {copy.typing}
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="border-t border-slate-100 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:p-5">
          <div className="mb-3 flex items-start gap-2 rounded-xl bg-amber-50 px-3 py-2.5 text-xs leading-5 text-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
            <AlertTriangle size={16} className="mt-0.5 shrink-0" />
            <p>{copy.disclaimer}</p>
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
            className="flex items-end gap-2"
          >
            <div className="min-w-0 flex-1">
              <textarea
                ref={inputRef}
                rows={1}
                value={input}
                onChange={(event) => {
                  setInput(event.target.value);
                  if (event.target.value.trim()) setShowEmptyError(false);
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder={copy.placeholder}
                aria-label={copy.placeholder}
                className="max-h-32 min-h-12 w-full resize-y rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/15 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500"
              />
              {showEmptyError && (
                <p className="mt-1 px-1 text-xs text-red-500">{copy.empty}</p>
              )}
            </div>
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              aria-label={copy.send}
              title={copy.send}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-teal-600 text-white shadow-sm transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send size={19} />
            </button>
          </form>
          <p className="mt-2 text-center text-[11px] text-slate-400">
            {copy.footer}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Chatbot;
