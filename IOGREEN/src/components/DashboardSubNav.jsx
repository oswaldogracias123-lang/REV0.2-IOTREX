import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Leaf } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const DashboardSubNav = () => {
    const { pathname } = useLocation();
    const { language, t } = useLanguage();

    const kisanHubLabel = language === 'hi' ? 'किसान स्मार्ट हब' : language === 'mr' ? 'किसान स्मार्ट केंद्र' : 'KISAN HUB';
    const backLabel = language === 'hi' ? 'वापस' : language === 'mr' ? 'मागे' : 'Back';

    const links = [
        { to: '/dashboard/air', label: t('dashboardSubNav.air') },
        { to: '/dashboard/water', label: t('dashboardSubNav.water') },
        { to: '/dashboard/plant', label: t('dashboardSubNav.plant') },
        { to: '/dashboard/pest', label: t('dashboardSubNav.pest') },
        { to: '/dashboard/kisan-hub', label: kisanHubLabel },
    ];

    return (
        <div className="sub-nav iogreen-pill-subnav">
            <div className="nav-links2 iogreen-pill-track">
                <Link to="/dashboard" className="iogreen-switch-pill" title="Back to Product Chooser">
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>{backLabel}</span>
                </Link>
                {links.map((link) => (
                    <Link
                        key={link.to}
                        to={link.to}
                        className={pathname === link.to ? 'active' : ''}
                    >
                        {link.label}
                    </Link>
                ))}
                <a href="/iofarms/dashboard" className="iogreen-iofarms-pill">
                    <Leaf className="h-3.5 w-3.5" />
                    <span>IOFARMS</span>
                    <ArrowRight className="h-3 w-3" />
                </a>
            </div>
        </div>
    );
};

export default DashboardSubNav;
