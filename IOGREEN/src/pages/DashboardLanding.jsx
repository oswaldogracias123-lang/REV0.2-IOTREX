import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Cpu,
  Droplets,
  Leaf,
  LogOut,
  Map,
  Radio,
  Satellite,
  ShieldCheck,
  Sparkles,
  Sprout,
  Stethoscope,
} from 'lucide-react';
import Header from '../components/Header';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

const DashboardLanding = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const { language } = useLanguage();

  const L = (en, hi, mr) => (language === 'hi' ? hi : language === 'mr' ? mr : en);

  return (
    <div className="min-h-dvh flex flex-col bg-[#F4F5F2] text-[#141715]">
      <Header />
      <Nav />

      <main className="relative flex-1 overflow-hidden px-4 py-10 sm:px-6 lg:px-8">
        {/* Subtle Stitch Botanical Ambient Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            background:
              'radial-gradient(800px circle at 15% 10%, rgba(22, 163, 74, 0.08), transparent 60%), radial-gradient(700px circle at 85% 90%, rgba(245, 158, 11, 0.06), transparent 60%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-6xl space-y-8">
          {/* Editorial Header */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#EAEBE6] bg-white px-4 py-1.5 text-xs font-semibold text-[#14532D] shadow-2xs">
              <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
              {L('IOTREX ECOSYSTEM PORTAL', 'IOTREX इकोसिस्टम पोर्टल', 'IOTREX इकोसिस्टम पोर्टल')}
            </span>

            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#141715] sm:text-5xl">
              {L('Choose Your Product', 'अपना उत्पाद चुनें', 'तुमचे उत्पादन निवडा')}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5f6560] sm:text-base">
              {L(
                'Launch the Digital Farm Twin & Satellite AI platform (IOFARMS) or open your Live IoT Hardware & Sensor Console (IOGREEN).',
                'डिजिटल फार्म ट्विन और सैटेलाइट AI प्लेटफ़ॉर्म (IOFARMS) खोलें या लाइव IoT हार्डवेयर कंसोल (IOGREEN) पर जाएं।',
                'डिजिटल फार्म ट्विन व सॅटेलाइट AI प्लॅटफॉर्म (IOFARMS) उघडा किंवा थेट IoT हार्डवेअर व सेन्सर कन्सोल (IOGREEN) वापरा.'
              )}
            </p>

            {isAuthenticated ? (
              <div className="mt-4 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[#EAEBE6] bg-white px-4 py-1.5 text-xs shadow-2xs">
                <span className="inline-flex items-center gap-1.5 font-medium text-emerald-800">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                  {L('Signed in as', 'साइन इन:', 'साइन इन:')} <strong>{user?.email || 'Farmer'}</strong>
                </span>
                <button
                  type="button"
                  onClick={logout}
                  className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2.5 py-1 text-[11px] font-semibold text-red-700 transition-colors hover:bg-red-100"
                >
                  <LogOut className="h-3 w-3" />
                  {L('Sign out', 'लॉगआउट', 'लॉगआउट')}
                </button>
              </div>
            ) : null}
          </motion.div>

          {/* Two Product Cards Grid */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* PRODUCT 1: IOFARMS */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#EAEBE6] bg-white shadow-[0_6px_30px_-10px_rgba(20,30,22,0.08)] transition-all duration-300 hover:border-emerald-700/30 hover:shadow-[0_20px_50px_-16px_rgba(20,83,45,0.22)]"
            >
              {/* Photo Banner */}
              <div className="relative h-56 w-full overflow-hidden sm:h-64">
                <img
                  src="/Photos/field6.jpg"
                  alt="IOFARMS Satellite & Digital Farm Twin"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d351d]/90 via-[#14532d]/35 to-transparent" />
                <div className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1 text-[11px] font-bold text-[#14532D] shadow-sm backdrop-blur-md">
                  <Satellite className="h-3.5 w-3.5 text-emerald-600" />
                  {L('DIGITAL FARM TWIN · SAAS', 'डिजिटल फार्म ट्विन · SaaS', 'डिजिटल फार्म ट्विन · SaaS')}
                </div>
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-md ring-1 ring-white/25">
                      <Leaf className="h-5 w-5 text-emerald-300" />
                    </div>
                    <div>
                      <h2 className="font-display text-2xl font-extrabold tracking-tight">IOFARMS</h2>
                      <p className="text-xs text-emerald-100/90">
                        {L(
                          'Satellite Mapping, Crop Doctor AI & Farm Management',
                          'सैटेलाइट मैपिंग, क्रॉप डॉक्टर AI और खेत प्रबंधन',
                          'सॅटेलाइट मॅपिंग, क्रॉप डॉक्टर AI व शेत व्यवस्थापन'
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div className="space-y-4">
                  <p className="text-sm leading-relaxed text-[#5f6560]">
                    {L(
                      'Register farm boundaries from satellite imagery, split zones, inspect thermal & vegetation heatmaps, run autonomous 38-class Crop Doctor leaf scans, and track crops & finances.',
                      'सैटेलाइट इमेज से खेत की सीमा चुनें, ज़ोन बांटें, थर्मल और फसल स्वास्थ्य मैप देखें, 38-क्लास क्रॉप डॉक्टर से रोग पहचानें और खर्च-आय ट्रैक करें।',
                      'सॅटेलाइट इमेजवरून शेताची सीमा निवडा, झोन विभागा, थर्मल व पीक आरोग्य नकाशे पहा, क्रॉप डॉक्टर AI ने रोग ओळखा आणि आर्थिक हिशोब ठेवा.'
                    )}
                  </p>

                  <div className="grid grid-cols-2 gap-2.5 text-xs">
                    {[
                      { icon: Map, text: L('Satellite Zone Maps', 'सैटेलाइट ज़ोन मैप', 'सॅटेलाइट झोन नकाशे') },
                      { icon: Stethoscope, text: L('AI Crop Doctor', 'AI क्रॉप डॉक्टर', 'AI क्रॉप डॉक्टर') },
                      { icon: Sprout, text: L('Soil & Crop Cycles', 'मिट्टी व फसल चक्र', 'माती व पीक चक्र') },
                      { icon: Cpu, text: L('Main & Zone Nodes', 'मेन व ज़ोन नोड्स', 'मेन व झोन नोड्स') },
                    ].map((feat) => {
                      const Icon = feat.icon;
                      return (
                        <div
                          key={feat.text}
                          className="flex items-center gap-2 rounded-2xl bg-[#F4F5F2] px-3 py-2.5 font-semibold text-[#141715]"
                        >
                          <Icon className="h-3.5 w-3.5 shrink-0 text-[#14532D]" />
                          <span className="truncate">{feat.text}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 pt-2">
                  <a
                    href="/iofarms/dashboard"
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#14532D] px-6 font-display text-sm font-bold text-white shadow-sm transition-all hover:bg-[#166534] hover:shadow-md active:scale-[0.99]"
                  >
                    <span>{L('Open IOFARMS Workspace', 'IOFARMS खोलें', 'IOFARMS उघडा')}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            </motion.div>

            {/* PRODUCT 2: IOGREEN */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#EAEBE6] bg-white shadow-[0_6px_30px_-10px_rgba(20,30,22,0.08)] transition-all duration-300 hover:border-emerald-700/30 hover:shadow-[0_20px_50px_-16px_rgba(20,83,45,0.22)]"
            >
              {/* Photo Banner */}
              <div className="relative h-56 w-full overflow-hidden sm:h-64">
                <img
                  src="/Photos/Sensors1.jpg"
                  alt="IOGREEN Live IoT Field Hardware"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b1f14]/92 via-[#14532d]/40 to-transparent" />
                <div className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1 text-[11px] font-bold text-[#14532D] shadow-sm backdrop-blur-md">
                  <Radio className="h-3.5 w-3.5 text-emerald-600" />
                  {L('LIVE IOT HARDWARE · ESP32 + PI', 'लाइव IoT हार्डवेयर · ESP32 + Pi', 'थेट IoT हार्डवेअर · ESP32 + Pi')}
                </div>
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-md ring-1 ring-white/25">
                      <Cpu className="h-5 w-5 text-amber-300" />
                    </div>
                    <div>
                      <h2 className="font-display text-2xl font-extrabold tracking-tight">IOGREEN</h2>
                      <p className="text-xs text-emerald-100/90">
                        {L(
                          'Real-Time Sensor Telemetry, Pumps & Edge Vision',
                          'रियल-टाइम सेंसर टेलीमेट्री, पंप और एज विज़न',
                          'थेट सेन्सर टेलीमेट्री, पंप आणि एज व्हिजन'
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div className="space-y-4">
                  <p className="text-sm leading-relaxed text-[#5f6560]">
                    {L(
                      'Monitor live ESP32 field sensors, water chemistry (pH, TDS, turbidity), automated irrigation pumps, Raspberry Pi camera diagnostics, and voice-guided Kisan Simple Mode.',
                      'लाइव ESP32 फील्ड सेंसर, पानी की गुणवत्ता (pH, TDS, टर्बिडिटी), स्वचालित सिंचाई पंप, रास्पबेरी पाई कैमरा AI और किसान सरल मोड देखें।',
                      'थेट ESP32 फील्ड सेन्सर्स, पाण्याची गुणवत्ता (pH, TDS, टर्बिडिटी), स्वयंचलित सिंचन पंप, रास्पबेरी पाय कॅमेरा AI आणि किसान सोपा मोड पहा.'
                    )}
                  </p>

                  <div className="grid grid-cols-2 gap-2.5 text-xs">
                    {[
                      { icon: Radio, text: L('Live ESP32 Streams', 'लाइव ESP32 डेटा', 'थेट ESP32 डेटा') },
                      { icon: Droplets, text: L('Water & Pump Control', 'पानी व पंप नियंत्रण', 'पाणी व पंप नियंत्रण') },
                      { icon: Cpu, text: L('Edge Camera AI', 'एज कैमरा AI', 'एज कॅमेरा AI') },
                      { icon: Sparkles, text: L('Kisan Smart Hub', 'किसान स्मार्ट हब', 'किसान स्मार्ट केंद्र') },
                    ].map((feat) => {
                      const Icon = feat.icon;
                      return (
                        <div
                          key={feat.text}
                          className="flex items-center gap-2 rounded-2xl bg-[#F4F5F2] px-3 py-2.5 font-semibold text-[#141715]"
                        >
                          <Icon className="h-3.5 w-3.5 shrink-0 text-[#14532D]" />
                          <span className="truncate">{feat.text}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5 pt-2">
                  {isAuthenticated ? (
                    <>
                      <Link
                        to="/dashboard/air"
                        className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#141715] px-5 font-display text-sm font-bold text-white shadow-sm transition-all hover:bg-[#14532D] hover:shadow-md active:scale-[0.99]"
                      >
                        <span>{L('Open IOGREEN Console', 'IOGREEN कंसोल खोलें', 'IOGREEN कन्सोल उघडा')}</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                      <Link
                        to="/login"
                        className="inline-flex h-12 items-center justify-center rounded-full border border-[#EAEBE6] bg-[#F4F5F2] px-5 font-display text-sm font-bold text-[#141715] transition-colors hover:bg-[#E6EAE2]"
                      >
                        {L('Login / Switch', 'लॉगिन / बदलें', 'लॉगिन / बदला')}
                      </Link>
                    </>
                  ) : (
                    <>
                      <Link
                        to="/login"
                        className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#141715] px-5 font-display text-sm font-bold text-white shadow-sm transition-all hover:bg-[#14532D] hover:shadow-md"
                      >
                        <span>{L('Sign In to IOGREEN', 'IOGREEN में लॉगिन करें', 'IOGREEN मध्ये लॉगिन करा')}</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <Link
                        to="/register"
                        className="inline-flex h-12 items-center justify-center rounded-full border border-[#EAEBE6] bg-[#F4F5F2] px-5 font-display text-sm font-bold text-[#141715] transition-colors hover:bg-[#E6EAE2]"
                      >
                        {L('Create Account', 'नया खाता', 'नवीन खाते')}
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default DashboardLanding;
