import {useEffect, useState} from 'react'
import {useTranslation} from 'react-i18next'
import {Link, useLocation, useNavigate} from 'react-router-dom'
import {Show, UserButton, useUser} from '@clerk/react'

type Theme = 'dark' | 'light'
type Language = 'en' | 'zh'

export default function Navbar() {
    const {t, i18n} = useTranslation()
    const location = useLocation()
    const navigate = useNavigate()
    const [theme, setTheme] = useState<Theme>(() => {
        if (typeof window === 'undefined') return 'dark'
        return (window.localStorage.getItem('jmm-theme') as Theme | null) ?? 'dark'
    })
    const [lang, setLang] = useState<Language>(() => {
        return i18n.language.startsWith('zh') ? 'zh' : 'en'
    })

    useEffect(() => {
        document.documentElement.classList.toggle('light', theme === 'light')
        window.localStorage.setItem('jmm-theme', theme)
    }, [theme])

    const switchLang = (nextLang: Language) => {
        setLang(nextLang)
        void i18n.changeLanguage(nextLang)
    }

    const isActive = (path: string) => location.pathname === path

    const { user } = useUser();
    const displayname = user?.firstName || user?.username || 'User';

    return (
        <nav>
            <Link className="nav-logo" to="/">
                <div className="logo-dot"/>
                JinitaimeiMusic
            </Link>

            <ul className="nav-links">
                <li>
                    <Link className={`nav-link-btn${isActive('/library') ? ' active' : ''}`} to="/library">
                        {t('nav.library')}
                    </Link>
                </li>
                <li>
                    <Link className={`nav-link-btn${isActive('/rooms') ? ' active' : ''}`} to="/rooms">
                        {t('nav.rooms')}
                    </Link>
                </li>
                <li>
                    <Link className={`nav-link-btn${isActive('/playlists') ? ' active' : ''}`} to="/playlists">
                        {t('nav.playlists')}
                    </Link>
                </li>
            </ul>

            <div className="nav-controls">
                <div className="lang-pill">
                    <button
                        className={`lang-opt${lang === 'en' ? ' active' : ''}`}
                        onClick={() => switchLang('en')}
                        type="button"
                    >
                        EN
                    </button>
                    <button
                        className={`lang-opt${lang === 'zh' ? ' active' : ''}`}
                        onClick={() => switchLang('zh')}
                        type="button"
                    >
                        中文
                    </button>
                </div>
                <button
                    className="theme-btn"
                    onClick={() => setTheme((prev) => prev === 'dark' ? 'light' : 'dark')}
                    aria-label="Toggle light/dark mode"
                    type="button"
                >
                    <span>{theme === 'light' ? '☀️' : '🌙'}</span>
                </button>

                <Show when='signed-out'>
                    <button className="nav-cta" type="button" onClick={() => navigate('/login')}>
                        {t('nav.login')}
                    </button>
                </Show>

                <Show when='signed-in'>
                    <div className="nav-user-pill">
                        <span className="nav-username">{displayname}</span>
                        <UserButton/>
                    </div>
                </Show>
            </div>
        </nav>
    )
}
