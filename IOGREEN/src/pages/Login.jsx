import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Cpu, Globe, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const { language, toggleLanguage, t } = useLanguage();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setErrorMessage('');
        setLoading(true);

        try {
            await login(email, password);
            navigate('/dashboard/air');
        } catch (err) {
            setErrorMessage(
                err?.message ||
                (language === 'hi'
                    ? 'अमान्य ईमेल या पासवर्ड। कृपया पुनः प्रयास करें।'
                    : language === 'mr'
                        ? 'अवैध ईमेल किंवा पासवर्ड. कृपया पुन्हा प्रयत्न करा.'
                        : 'Invalid email or password. Please check your credentials.')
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
                    src="/Photos/Sensors1.jpg"
                    alt="IOGREEN Field Hardware"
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
                        {t('auth.loginLeftTitle')}
                    </h1>
                    <p className="text-sm leading-relaxed text-emerald-100/90">
                        {t('auth.loginLeftDesc')}
                    </p>
                </div>

                <div className="relative z-10 flex items-center gap-2 text-xs text-emerald-200/85">
                    <ShieldCheck className="h-4 w-4 text-emerald-300" />
                    <span>Secure ESP32 telemetry, water chemistry, and edge camera diagnostics.</span>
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
                            IOGREEN Account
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
                        {t('auth.welcomeBack')}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#5f6560]">{t('auth.loginSubtitle')}</p>

                    {errorMessage ? (
                        <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800">
                            {errorMessage}
                        </div>
                    ) : null}

                    <form id="loginForm" onSubmit={handleLogin} className="mt-6 space-y-4">
                        <div className="space-y-1.5">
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
                                className="h-11 w-full rounded-2xl border border-[#EAEBE6] bg-[#F4F5F2]/60 px-4 text-sm text-[#141715] outline-none transition-all focus:border-[#14532D] focus:bg-white focus:ring-2 focus:ring-[#14532D]/15"
                            />
                        </div>

                        <div className="space-y-1.5">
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
                                className="h-11 w-full rounded-2xl border border-[#EAEBE6] bg-[#F4F5F2]/60 px-4 text-sm text-[#141715] outline-none transition-all focus:border-[#14532D] focus:bg-white focus:ring-2 focus:ring-[#14532D]/15"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#14532D] px-6 font-display text-sm font-bold text-white shadow-sm transition-all hover:bg-[#166534] disabled:opacity-60"
                        >
                            <span>{loading ? t('auth.verifying') : t('auth.loginAction')}</span>
                            <ArrowRight className="h-4 w-4" />
                        </button>
                    </form>

                    <p className="mt-5 text-center text-xs text-[#5f6560]">
                        {t('auth.noAccount')}{' '}
                        <Link to="/register" className="font-bold text-[#14532D] hover:underline">
                            {t('auth.registerNow')}
                        </Link>
                    </p>
                </motion.div>
            </div>
        </div>
    );
};

export default Login;
