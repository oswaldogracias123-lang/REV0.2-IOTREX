import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, Phone, Sparkles } from 'lucide-react';
import Header from '../components/Header';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import { useLanguage } from '../context/LanguageContext';

const Contact = () => {
    const { language, t } = useLanguage();
    const L = (en, hi, mr) => (language === 'hi' ? hi : language === 'mr' ? mr : en);

    return (
        <div className="min-h-dvh flex flex-col bg-[#F4F5F2] text-[#141715]">
            <Header />
            <Nav />

            {/* Unified High-Contrast Editorial Hero (Matched to Home) */}
            <section className="relative flex min-h-[380px] items-center overflow-hidden bg-[#0c160e] text-white">
                <img
                    src="/Photos/CONTACTUS.jpg"
                    alt="Contact IOTREX"
                    className="absolute inset-0 h-full w-full object-cover"
                />
                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            'linear-gradient(90deg, rgba(10,20,12,0.95) 0%, rgba(10,20,12,0.82) 55%, rgba(10,20,12,0.38) 100%)',
                    }}
                />
                <div className="relative z-10 mx-auto w-[92%] max-w-6xl py-14">
                    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/50 bg-emerald-600/25 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-emerald-200 backdrop-blur-md">
                        <Sparkles className="h-3.5 w-3.5 text-emerald-300" />
                        {L('IOTREX · SUPPORT & PARTNERSHIPS', 'IOTREX · सहायता और साझेदारी', 'IOTREX · मदत व भागीदारी')}
                    </span>
                    <h1 className="mt-5 max-w-2xl font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                        {t('contact.heroTitle')}
                    </h1>
                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                        {t('contact.heroSubtitle')}
                    </p>
                </div>
            </section>

            {/* Centered Rounded-3xl Contact Bento Cards */}
            <section className="mx-auto w-[92%] max-w-5xl flex-1 py-14 space-y-8">
                <div className="text-center">
                    <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#141715] sm:text-3xl">
                        {t('contact.title')}
                    </h2>
                    <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[#5f6560]">
                        {t('contact.desc')}
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                    <a
                        href="mailto:iotrex@gmail.com"
                        className="group flex flex-col items-center rounded-3xl border border-[#EAEBE6] bg-white p-7 text-center shadow-xs transition-all hover:-translate-y-1 hover:border-emerald-700/30 hover:shadow-lg"
                    >
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-[#14532D] ring-1 ring-emerald-200">
                            <Mail className="h-5 w-5" />
                        </div>
                        <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#5f6560]">
                            {t('contact.emailLabel')}
                        </p>
                        <p className="mt-1 font-display text-base font-bold text-[#14532D] group-hover:underline">
                            iotrex@gmail.com
                        </p>
                    </a>

                    <a
                        href="tel:+917900153894"
                        className="group flex flex-col items-center rounded-3xl border border-[#EAEBE6] bg-white p-7 text-center shadow-xs transition-all hover:-translate-y-1 hover:border-emerald-700/30 hover:shadow-lg"
                    >
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-[#14532D] ring-1 ring-emerald-200">
                            <Phone className="h-5 w-5" />
                        </div>
                        <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#5f6560]">
                            {t('contact.phoneLabel')}
                        </p>
                        <p className="mt-1 font-display text-base font-bold text-[#14532D] tabular-nums group-hover:underline">
                            +91 79001 53894
                        </p>
                    </a>

                    <div className="flex flex-col items-center rounded-3xl border border-[#EAEBE6] bg-white p-7 text-center shadow-xs">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-[#14532D] ring-1 ring-emerald-200">
                            <MapPin className="h-5 w-5" />
                        </div>
                        <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#5f6560]">
                            {t('contact.locationLabel')}
                        </p>
                        <p className="mt-1 font-display text-base font-bold text-[#141715]">
                            {t('contact.locationValue')}
                        </p>
                    </div>
                </div>

                <div className="flex justify-center pt-2">
                    <Link
                        to="/dashboard"
                        className="inline-flex h-11 items-center gap-2 rounded-full bg-[#14532D] px-6 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#166534]"
                    >
                        <span>{L('Open Product Portal', 'उत्पाद पोर्टल खोलें', 'उत्पादन पोर्टल उघडा')}</span>
                        <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Contact;
