import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Cpu, Globe, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

const Register = () => {
    const navigate = useNavigate();
    const { register } = useAuth();
    const { language, toggleLanguage, t } = useLanguage();

    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleRegister = async (e) => {
        e.preventDefault();
        setErrorMessage('');
        setSuccessMessage('');
        setLoading(true);

        if (password.length < 6) {
            setErrorMessage(
                language === 'hi'
                    ? 'पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।'
                    : language === 'mr'
                        ? 'पासवर्ड किमान ६ अक्षरांचा असावा.'
                        : 'Password must be at least 6 characters.'
            );
            setLoading(false);
            return;
        }

        try {
            const result = await register(email, password, fullName, phone);
            if (result?.confirmationRequired) {
                setSuccessMessage(
                    language === 'hi'
                        ? `खाता बन गया! साइन इन करने से पहले कृपया ${result.email} पर भेजा गया पुष्टि लिंक जाँचें।`
                        : language === 'mr'
                            ? `खाते तयार झाले! साइन इन करण्यापूर्वी कृपया ${result.email} वर पाठवलेली पुष्टी लिंक तपासा.`
                            : `Account created! Please check ${result.email} for your confirmation link before signing in.`
                );
            } else {
                navigate('/dashboard/air');
            }
        } catch (err) {
            setErrorMessage(
                err?.message ||
                (language === 'hi'
                    ? 'पंजीकरण विफल रहा। कृपया अपना विवरण जाँचें और पुनः प्रयास करें।'
                    : language === 'mr'
                        ? 'नोंदणी अयशस्वी झाली. कृपया तुमचा तपशील तपासा आणि पुन्हा प्रयत्न करा.'
                        : 'Registration failed. Please check your details and try again.')
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="grid min-h-dvh bg-[#F4F5F2] lg:grid-cols-2">
            {/* Left Botanical Photo & Editorial Panel */}
            <div className="relative hidden flex-col justify-between overflow-hidden bg-[#0d351d] p-10 text-white lg:flex">
                <img
                    src="/Photos/field6.jpg"
                    alt="IOGREEN Smart Farm"
                    className="absolute inset-0 h-full w-full object-cover opacity-30"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-[#0d351d]/95 via-[#14532d]/90 to-[#166534]/80" />

                <div className="relative z-10 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-3 text-white no-underline">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-md ring-1 ring-white/25">
                            <Cpu className="h-5 w-5 text-emerald-300" />
                        </div>
                        <div>
                            <p className="font-display text-lg font-extrabold tracking-tight">IOGREEN</p>
                            <p className="text-xs text-emerald-200">IOTREX Hardware Console</p>
                        </div>
                    </Link>

                    <Link
                        to="/dashboard"
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
                    >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        Switch Product
                    </Link>
                </div>

                <div className="relative z-10 max-w-lg space-y-4">
                    <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight">
                        {t('auth.regLeftTitle')}
                    </h1>
                    <p className="text-sm leading-relaxed text-emerald-100/90">
                        {t('auth.regLeftDesc')}
                    </p>
                </div>

                <div className="relative z-10 flex items-center gap-2 text-xs text-emerald-200/85">
                    <ShieldCheck className="h-4 w-4 text-emerald-300" />
                    <span>Connect your ESP32 sensor node and Raspberry Pi gateway in seconds.</span>
                </div>
            </div>

            {/* Right Pure White Rounded-3xl Card */}
            <div className="flex flex-col items-center justify-center p-6 sm:p-10">
                <div className="mb-4 flex w-full max-w-md items-center justify-between lg:hidden">
                    <Link to="/dashboard" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14532D]">
                        <ArrowLeft className="h-3.5 w-3.5" /> Choose Product
                    </Link>
                    <span className="font-display text-sm font-bold text-[#14532D]">IOGREEN</span>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full max-w-md rounded-3xl border border-[#EAEBE6] bg-white p-7 shadow-[0_8px_30px_-10px_rgba(20,30,22,0.08)] sm:p-8"
                >
                    <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#14532D]">
                            Create IOGREEN Account
                        </span>
                        <button
                            type="button"
                            onClick={toggleLanguage}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#EAEBE6] bg-[#F4F5F2] px-3 py-1 text-xs font-semibold text-[#141715] transition-colors hover:bg-[#e8ebe4]"
                        >
                            <Globe className="h-3.5 w-3.5 text-[#14532D]" />
                            <span>{language === 'en' ? 'हिन्दी' : language === 'hi' ? 'मराठी' : 'English'}</span>
                        </button>
                    </div>

                    <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-[#141715]">
                        {t('auth.createAccount')}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#5f6560]">{t('auth.regSubtitle')}</p>

                    {errorMessage ? (
                        <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800">
                            {errorMessage}
                        </div>
                    ) : null}

                    {successMessage ? (
                        <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-900">
                            {successMessage}
                        </div>
                    ) : null}

                    <form id="registerForm" onSubmit={handleRegister} className="mt-5 space-y-3.5">
                        <div className="space-y-1">
                            <label htmlFor="full_name" className="block text-xs font-semibold text-[#141715]">
                                {t('auth.fullNameLabel')}
                            </label>
                            <input
                                type="text"
                                id="full_name"
                                name="full_name"
                                placeholder={t('auth.fullNamePlaceholder')}
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                required
                                className="h-10.5 w-full rounded-2xl border border-[#EAEBE6] bg-[#F4F5F2]/60 px-4 text-sm text-[#141715] outline-none transition-all focus:border-[#14532D] focus:bg-white focus:ring-2 focus:ring-[#14532D]/15"
                            />
                        </div>

                        <div className="space-y-1">
                            <label htmlFor="email" className="block text-xs font-semibold text-[#141715]">
                                {t('auth.emailLabel')}
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                placeholder={t('auth.emailPlaceholder')}
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="h-10.5 w-full rounded-2xl border border-[#EAEBE6] bg-[#F4F5F2]/60 px-4 text-sm text-[#141715] outline-none transition-all focus:border-[#14532D] focus:bg-white focus:ring-2 focus:ring-[#14532D]/15"
                            />
                        </div>

                        <div className="space-y-1">
                            <label htmlFor="phone" className="block text-xs font-semibold text-[#141715]">
                                {t('auth.phoneLabel')}
                            </label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                placeholder={t('auth.phonePlaceholder')}
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                required
                                className="h-10.5 w-full rounded-2xl border border-[#EAEBE6] bg-[#F4F5F2]/60 px-4 text-sm text-[#141715] outline-none transition-all focus:border-[#14532D] focus:bg-white focus:ring-2 focus:ring-[#14532D]/15"
                            />
                        </div>

                        <div className="space-y-1">
                            <label htmlFor="password" className="block text-xs font-semibold text-[#141715]">
                                {t('auth.passwordLabel')}
                            </label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                placeholder={t('auth.passwordPlaceholder')}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="h-10.5 w-full rounded-2xl border border-[#EAEBE6] bg-[#F4F5F2]/60 px-4 text-sm text-[#141715] outline-none transition-all focus:border-[#14532D] focus:bg-white focus:ring-2 focus:ring-[#14532D]/15"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#14532D] px-6 font-display text-sm font-bold text-white shadow-sm transition-all hover:bg-[#166534] disabled:opacity-60"
                        >
                            <span>{loading ? t('auth.creatingAccount') : t('auth.registerAction')}</span>
                            <ArrowRight className="h-4 w-4" />
                        </button>
                    </form>

                    <p className="mt-5 text-center text-xs text-[#5f6560]">
                        {t('auth.haveAccount')}{' '}
                        <Link to="/login" className="font-bold text-[#14532D] hover:underline">
                            {t('auth.loginNow')}
                        </Link>
                    </p>
                </motion.div>
            </div>
        </div>
    );
};

export default Register;
