import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, ExternalLink, Sparkles } from 'lucide-react';
import Header from '../components/Header';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import { useLanguage } from '../context/LanguageContext';

const About = () => {
    const { language, t } = useLanguage();
    const L = (en, hi, mr) => (language === 'hi' ? hi : language === 'mr' ? mr : en);

    const capabilities = [
        { img: '/Photos/WaterPump.jpg', tag: 'IRRIGATION', title: t('about.card1Title'), desc: t('about.card1Desc') },
        { img: '/Photos/WtaerTank.jpg', tag: 'WATER QUALITY', title: t('about.card2Title'), desc: t('about.card2Desc') },
        { img: '/Photos/Lighttube.jpg', tag: 'GROW LIGHTS', title: t('about.card3Title'), desc: t('about.card3Desc') },
        { img: '/Photos/Leaf1.jpg', tag: 'PLANT AI', title: t('about.card4Title'), desc: t('about.card4Desc') },
        { img: '/Photos/Sensors1.jpg', tag: 'CLIMATE NODE', title: t('about.card5Title'), desc: t('about.card5Desc') },
        { img: '/Photos/crop4.jpg', tag: 'PEST DETECTION', title: t('about.card6Title'), desc: t('about.card6Desc') },
        { img: '/Photos/Laptop8.jpg', tag: 'CLOUD & VOICE', title: t('about.card7Title'), desc: t('about.card7Desc') },
    ];

    return (
        <div className="min-h-dvh flex flex-col bg-[#F4F5F2] text-[#141715]">
            <Header />
            <Nav />

            {/* Unified High-Contrast Editorial Hero (Matched to Home) */}
            <section className="relative flex min-h-[420px] items-center overflow-hidden bg-[#0c160e] text-white">
                <img
                    src="/Photos/field6.jpg"
                    alt="IOTREX Smart Agriculture"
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
                        {L('IOTREX · MISSION & OBJECTIVE', 'IOTREX · उद्देश्य और मिशन', 'IOTREX · उद्दिष्ट व ध्येय')}
                    </span>
                    <h1 className="mt-5 max-w-3xl font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                        {t('about.heroTitle')}
                    </h1>
                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                        {t('about.heroSubtitle')}
                    </p>
                    <div className="mt-7 flex flex-wrap gap-3">
                        <Link
                            to="/dashboard"
                            className="inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-[#16a34a] to-[#14532D] px-6 text-sm font-bold text-white shadow-lg transition-all hover:-translate-y-0.5"
                        >
                            <span>{L('Open Live Dashboard', 'लाइव डैशबोर्ड खोलें', 'थेट डॅशबोर्ड उघडा')}</span>
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                        <Link
                            to="/monitoring"
                            className="inline-flex h-11 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 text-sm font-bold text-white backdrop-blur-md transition-all hover:bg-white/20"
                        >
                            <span>{L('Explore Monitoring Tech', 'मॉनिटरिंग तकनीक देखें', 'निरीक्षण तंत्रज्ञान पहा')}</span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Capabilities Bento Grid */}
            <section className="mx-auto w-[92%] max-w-6xl py-14 space-y-6">
                <div className="text-center">
                    <span className="inline-block rounded-full border border-[#EAEBE6] bg-white px-4 py-1 text-xs font-bold text-[#14532D]">
                        {L('WHAT IOTREX DELIVERS', 'IOTREX की क्षमताएं', 'IOTREX ची वैशिष्ट्ये')}
                    </span>
                    <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                        {L('End-to-End Field Intelligence', 'संपूर्ण खेत बुद्धिमत्ता', 'संपूर्ण शेत बुद्धिमत्ता')}
                    </h2>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {capabilities.map((item, idx) => (
                        <motion.article
                            key={item.tag}
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.04, duration: 0.35 }}
                            className={
                                idx === capabilities.length - 1
                                    ? 'group flex flex-col overflow-hidden rounded-3xl border border-[#EAEBE6] bg-white shadow-xs transition-all hover:-translate-y-1 hover:shadow-lg md:col-span-2 lg:col-span-3 lg:flex-row'
                                    : 'group flex flex-col overflow-hidden rounded-3xl border border-[#EAEBE6] bg-white shadow-xs transition-all hover:-translate-y-1 hover:shadow-lg'
                            }
                        >
                            <div
                                className={
                                    idx === capabilities.length - 1
                                        ? 'relative h-56 w-full shrink-0 overflow-hidden lg:h-auto lg:w-2/5'
                                        : 'relative h-48 w-full overflow-hidden'
                                }
                            >
                                <img
                                    src={item.img}
                                    alt={item.title}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <span className="absolute left-4 top-4 rounded-full bg-white/92 px-3 py-1 text-[10px] font-bold tracking-wider text-[#14532D] shadow-xs backdrop-blur-md">
                                    {item.tag}
                                </span>
                            </div>
                            <div className="flex flex-1 flex-col justify-center p-6">
                                <h3 className="font-display text-lg font-bold text-[#141715]">{item.title}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-[#5f6560]">{item.desc}</p>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </section>

            {/* Founders Section (Clean Rounded-3xl Bento Cards) */}
            <section className="mx-auto w-[92%] max-w-6xl pb-16 space-y-8" data-no-translate="true">
                <div className="text-center">
                    <span className="inline-block rounded-full border border-[#EAEBE6] bg-white px-4 py-1 text-xs font-bold text-[#14532D]">
                        {L('LEADERSHIP · IOTREX', 'नेतृत्व · IOTREX', 'नेतृत्व · IOTREX')}
                    </span>
                    <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight sm:text-4xl">
                        {L('Meet the Founders', 'संस्थापकों से मिलें', 'संस्थापकांना भेटा')}
                    </h2>
                    <p className="mx-auto mt-2 max-w-2xl text-sm text-[#5f6560]">
                        {L(
                            'Building intelligent IoT hardware, edge AI, and farmer-first platforms that turn live field signals into profitable agricultural decisions.',
                            'स्मार्ट IoT हार्डवेयर, एज AI और किसान-प्रथम तकनीक का निर्माण — जो लाइव खेत डेटा को लाभदायक कृषि निर्णयों में बदलती है।',
                            'स्मार्ट IoT हार्डवेअर, एज AI आणि शेतकरी-केंद्रित तंत्रज्ञानाची निर्मिती — जी थेट शेत डेटाचे फायदेशीर कृषी निर्णयांमध्ये रूपांतर करते.'
                        )}
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    {[
                        {
                            name: 'Oswaldo Peter Gracias',
                            role: L('Founder · Technical & Business', 'संस्थापक · तकनीकी एवं व्यवसाय', 'संस्थापक · तांत्रिक व व्यवसाय'),
                            photo: '/Photos/founder-oswaldo.jpg',
                            bio: L(
                                'Leads IOTREX end-to-end engineering, ESP32-S3 & Raspberry Pi hardware architecture, custom computer vision models, cloud telemetry, and overall product & business strategy.',
                                'IOTREX की संपूर्ण इंजीनियरिंग, ESP32-S3 और रास्पबेरी पाई हार्डवेयर आर्किटेक्चर, कस्टम कंप्यूटर विज़न मॉडल, क्लाउड टेलीमेट्री तथा उत्पाद व व्यवसाय रणनीति का नेतृत्व करते हैं।',
                                'IOTREX चे संपूर्ण अभियांत्रिकी, ESP32-S3 आणि रास्पबेरी पाय हार्डवेअर आर्किटेक्चर, कस्टम कॉम्प्युटर व्हिजन मॉडेल्स, क्लाउड टेलिमेट्री तसेच उत्पादन व व्यवसाय धोरणाचे नेतृत्व करतात.'
                            ),
                            tags: ['IoT & Embedded Systems', 'AI & Computer Vision', 'Full-Stack Cloud', 'Product Strategy'],
                            linkedin: 'https://www.linkedin.com/in/oswaldo-gracias-875a64452/',
                        },
                        {
                            name: 'Tarannum Malik',
                            role: L('Founder · Business Management & Marketing', 'संस्थापक · व्यवसाय प्रबंधन एवं मार्केटिंग', 'संस्थापक · व्यवसाय व्यवस्थापन व मार्केटिंग'),
                            photo: '/Photos/founder-tarannum.jpg',
                            bio: L(
                                'Drives IOTREX business management, brand positioning, digital & field marketing, strategic partnerships, and farmer adoption across regional agricultural communities.',
                                'IOTREX के व्यवसाय प्रबंधन, ब्रांड पोजिशनिंग, डिजिटल एवं फील्ड मार्केटिंग, रणनीतिक साझेदारी और क्षेत्रीय कृषि समुदायों में किसान आउटरीच का संचालन करती हैं।',
                                'IOTREX चे व्यवसाय व्यवस्थापन, ब्रँड पोझिशनिंग, डिजिटल व फील्ड मार्केटिंग, धोरणात्मक भागीदारी आणि प्रादेशिक कृषी समुदायांमध्ये शेतकरी प्रसाराचे नेतृत्व करतात.'
                            ),
                            tags: ['Business Management', 'Brand & Marketing', 'Farmer Outreach', 'Growth & Partnerships'],
                            linkedin: 'https://www.linkedin.com/in/tarannum-malik-819119363/',
                        },
                    ].map((f) => (
                        <article
                            key={f.name}
                            className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#EAEBE6] bg-white shadow-[0_8px_28px_-12px_rgba(20,30,22,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#14532D]/30 hover:shadow-[0_18px_40px_-14px_rgba(20,83,45,0.16)]"
                        >
                            {/* Editorial gradient header strip */}
                            <div className="relative flex flex-col gap-5 bg-gradient-to-br from-[#F4F7F3] via-white to-[#EDF4EE] px-6 pt-7 pb-6 sm:flex-row sm:items-center sm:px-7">
                                <div className="relative shrink-0">
                                    <div className="h-24 w-24 overflow-hidden rounded-2xl border-2 border-white bg-[#EAEBE6] shadow-md ring-1 ring-[#14532D]/15 sm:h-28 sm:w-28">
                                        <img
                                            src={f.photo}
                                            alt={f.name}
                                            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                        />
                                    </div>
                                    <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#14532D] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
                                        {L('Founder', 'संस्थापक', 'संस्थापक')}
                                    </span>
                                </div>

                                <div className="min-w-0 flex-1 space-y-1.5 pt-1 sm:pt-0">
                                    <h3 className="font-display text-2xl font-extrabold tracking-tight text-[#141715]">
                                        {f.name}
                                    </h3>
                                    <p className="text-xs font-bold uppercase tracking-wide text-[#14532D]">
                                        {f.role}
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-1 flex-col justify-between px-6 pt-2 pb-6 sm:px-7 sm:pb-7">
                                <div className="space-y-4">
                                    <p className="text-sm leading-relaxed text-[#4f5651]">{f.bio}</p>

                                    <div className="flex flex-wrap gap-1.5">
                                        {f.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="rounded-full border border-[#EAEBE6] bg-[#F7F8F5] px-3 py-1 text-[11px] font-semibold text-[#232924]"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="mt-6 flex items-center justify-between border-t border-[#EAEBE6] pt-4">
                                    <span className="text-xs font-medium text-[#6b726c]">IOTREX Leadership</span>
                                    <a
                                        href={f.linkedin}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 rounded-full bg-[#14532D] px-4 py-2 text-xs font-bold text-white shadow-xs transition-all hover:bg-[#166534] hover:shadow-md"
                                    >
                                        <span>{L('Connect on LinkedIn', 'LinkedIn पर जुड़ें', 'LinkedIn वर जोडा')}</span>
                                        <ExternalLink className="h-3.5 w-3.5" />
                                    </a>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default About;
