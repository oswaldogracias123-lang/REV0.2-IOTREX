import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Cpu, Sparkles } from 'lucide-react';
import Header from '../components/Header';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import { useLanguage } from '../context/LanguageContext';

const Monitoring = () => {
    const { language, t } = useLanguage();
    const L = (en, hi, mr) => (language === 'hi' ? hi : language === 'mr' ? mr : en);

    const modules = [
        {
            img: '/Photos/WaterPump.jpg',
            badge: 'SOIL & PUMP',
            title: t('monitoring.card1Title'),
            info: t('monitoring.card1Info'),
            tech: ['ESP32 Edge Node + Soil Moisture Sensor', 'Automated Water Pump Relay (Auto & Manual Control)'],
        },
        {
            img: '/Photos/WtaerTank.jpg',
            badge: 'WATER CHEMISTRY',
            title: t('monitoring.card2Title'),
            info: t('monitoring.card2Info'),
            tech: ['pH, TDS & Turbidity Water Probes', 'Real-Time Irrigation Water Quality Scoring'],
        },
        {
            img: '/Photos/Lighttube.jpg',
            badge: 'LIGHTING',
            title: t('monitoring.card3Title'),
            info: t('monitoring.card3Info'),
            tech: ['Ambient Light Sensing + Smart Grow Light Relay', 'Automatic Low-Light Switching'],
        },
        {
            img: '/Photos/Leaf1.jpg',
            badge: 'PLANT VISION AI',
            title: t('monitoring.card4Title'),
            info: t('monitoring.card4Info'),
            tech: ['Raspberry Pi + USB Crop Camera', 'Plant Health & Disease Vision AI'],
        },
        {
            img: '/Photos/Sensors1.jpg',
            badge: 'CLIMATE & GAS',
            title: t('monitoring.card5Title'),
            info: t('monitoring.card5Info'),
            tech: ['Temperature, Humidity, Gas & Rain Sensors', 'Smart Risk Assessment & Irrigation Advisory'],
        },
        {
            img: '/Photos/crop4.jpg',
            badge: 'PEST VISION AI',
            title: t('monitoring.card6Title'),
            info: t('monitoring.card6Info'),
            tech: ['Raspberry Pi Live Camera + Pest AI', 'Early Pest Localization & Organic Spray Advice'],
        },
        {
            img: '/Photos/Laptop8.jpg',
            badge: 'CLOUD & VOICE',
            title: t('monitoring.card7Title'),
            info: t('monitoring.card7Info'),
            tech: ['Unified Web Dashboard + Offline-Resilient Sync', 'EN / HI / MR Voice Assistant & Kisan Khata'],
        },
    ];

    return (
        <div className="min-h-dvh flex flex-col bg-[#F4F5F2] text-[#141715]">
            <Header />
            <Nav />

            {/* Unified High-Contrast Editorial Hero (Matched to Home) */}
            <section className="relative flex min-h-[420px] items-center overflow-hidden bg-[#0c160e] text-white">
                <img
                    src="/Photos/montechmain.jpg"
                    alt="IOTREX Monitoring Technology"
                    className="absolute inset-0 h-full w-full object-cover"
                />
                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            'linear-gradient(90deg, rgba(10,20,12,0.95) 0%, rgba(10,20,12,0.82) 55%, rgba(10,20,12,0.38) 100%)',
                    }}
                />
                <div className="relative z-10 mx-auto w-[92%] max-w-6xl py-16">
                    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/50 bg-emerald-600/25 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-emerald-200 backdrop-blur-md">
                        <Sparkles className="h-3.5 w-3.5 text-emerald-300" />
                        {L('IOTREX · HARDWARE & EDGE AI', 'IOTREX · हार्डवेयर और एज AI', 'IOTREX · हार्डवेअर व एज AI')}
                    </span>
                    <h1 className="mt-5 max-w-3xl font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                        {t('monitoring.heroTitle')}
                    </h1>
                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                        {t('monitoring.heroSubtitle')}
                    </p>
                    <div className="mt-7 flex flex-wrap gap-3">
                        <Link
                            to="/dashboard"
                            className="inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-[#16a34a] to-[#14532D] px-6 text-sm font-bold text-white shadow-lg transition-all hover:-translate-y-0.5"
                        >
                            <span>{L('Open Live Dashboard', 'लाइव डैशबोर्ड खोलें', 'थेट डॅशबोर्ड उघडा')}</span>
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                        <a
                            href="/iofarms/dashboard"
                            className="inline-flex h-11 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 text-sm font-bold text-white backdrop-blur-md transition-all hover:bg-white/20"
                        >
                            <span>{L('Explore IOFARMS Satellite Twin', 'IOFARMS सैटेलाइट ट्विन देखें', 'IOFARMS सॅटेलाइट ट्विन पहा')}</span>
                        </a>
                    </div>
                </div>
            </section>

            {/* Monitoring Modules Bento Grid */}
            <section className="mx-auto w-[92%] max-w-6xl py-14 space-y-6">
                <div className="text-center">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EAEBE6] bg-white px-4 py-1 text-xs font-bold text-[#14532D]">
                        <Cpu className="h-3.5 w-3.5" />
                        {L('SENSOR & AI STACK', 'सेंसर और AI तकनीक', 'सेन्सर व AI तंत्रज्ञान')}
                    </span>
                    <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                        {L('Every Layer of Field Monitoring', 'खेत निगरानी की हर परत', 'शेत निरीक्षणाचा प्रत्येक स्तर')}
                    </h2>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    {modules.map((mod, idx) => (
                        <motion.article
                            key={mod.badge}
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.04, duration: 0.35 }}
                            className={
                                idx === modules.length - 1
                                    ? 'group flex flex-col overflow-hidden rounded-3xl border border-[#EAEBE6] bg-white shadow-xs transition-all hover:-translate-y-1 hover:shadow-lg lg:col-span-2 lg:flex-row'
                                    : 'group flex flex-col overflow-hidden rounded-3xl border border-[#EAEBE6] bg-white shadow-xs transition-all hover:-translate-y-1 hover:shadow-lg sm:flex-row'
                            }
                        >
                            <div className="relative h-52 w-full shrink-0 overflow-hidden sm:h-auto sm:w-2/5">
                                <img
                                    src={mod.img}
                                    alt={mod.title}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <span className="absolute left-3.5 top-3.5 rounded-full bg-white/92 px-3 py-1 text-[10px] font-bold tracking-wider text-[#14532D] shadow-xs backdrop-blur-md">
                                    {mod.badge}
                                </span>
                            </div>
                            <div className="flex flex-1 flex-col justify-between gap-3 p-6">
                                <div>
                                    <h3 className="font-display text-lg font-bold text-[#141715]">{mod.title}</h3>
                                    <p className="mt-2 text-xs leading-relaxed text-[#5f6560]">{mod.info}</p>
                                </div>
                                <div className="space-y-1.5 border-t border-[#EAEBE6] pt-3">
                                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#14532D]">
                                        {t('monitoring.techLabel')}
                                    </p>
                                    {mod.tech.map((line) => (
                                        <p key={line} className="text-xs font-medium text-[#141715]">
                                            • {line}
                                        </p>
                                    ))}
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Monitoring;
