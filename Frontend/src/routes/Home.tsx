import {useRef, useEffect, useCallback} from 'react'
import {useTranslation} from 'react-i18next'
import Navbar from '../components/Navbar'
import mascotImg from '../assets/mascot.jpg'

function SpotifyIcon({size = 16}: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="12" fill="#1DB954"/>
            <path
                d="M17.25 16.5c-.2 0-.35-.07-.48-.18-1.7-1.01-3.83-1.55-6.03-1.55-1.26 0-2.5.18-3.67.5-.18.05-.37.02-.52-.1a.72.72 0 0 1-.25-.54c0-.38.27-.68.63-.76 1.28-.36 2.63-.55 4-.55 2.43 0 4.79.6 6.72 1.73.22.13.36.37.36.63 0 .44-.34.82-.76.82zm1.04-2.67c-.25 0-.44-.09-.6-.22-1.97-1.17-4.47-1.82-7.06-1.82-1.51 0-2.96.23-4.3.65-.22.07-.45.03-.63-.12a.87.87 0 0 1-.3-.67c0-.46.3-.84.74-.97 1.5-.46 3.1-.7 4.72-.7 2.86 0 5.62.72 7.85 2.04.26.15.43.44.43.76 0 .52-.4.95-.85 1.05zm1.17-2.97c-.28 0-.5-.1-.68-.25-2.2-1.3-5.02-2.01-7.95-2.01-1.73 0-3.4.27-4.96.77-.26.08-.53.04-.74-.14a1.04 1.04 0 0 1-.38-.82c0-.56.37-1.03.9-1.18 1.73-.55 3.57-.84 5.47-.84 3.22 0 6.32.8 8.8 2.27.3.17.5.5.5.88 0 .62-.47 1.1-1.04 1.1l.08.22z"
                fill="white"/>
        </svg>
    )
}

function YouTubeIcon({size = 18}: { size?: number }) {
    return (
        <svg width={size} height={Math.round(size * 0.722)} viewBox="0 0 18 13" fill="none">
            <rect width="18" height="13" rx="3" fill="#FF0000"/>
            <path d="M7.2 9.1V3.9l4.8 2.6-4.8 2.6z" fill="white"/>
        </svg>
    )
}

export default function Home() {
    const {t} = useTranslation()
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')!
        let animId: number
        let tick = 0
        let W = 0, H = 0

        const resize = () => {
            W = canvas.width = canvas.offsetWidth
            H = canvas.height = canvas.offsetHeight
        }
        resize()
        window.addEventListener('resize', resize)

        const VIOLET = [124, 106, 247]
        const CYAN = [0, 210, 200]
        const lerp = (a: number[], b: number[], f: number) => a.map((v, i) => v + (b[i] - v) * f)

        const drawWave = (offset: number, amp: number, freq: number, color: number[], alpha: number, lw: number) => {
            ctx.beginPath()
            ctx.lineWidth = lw
            ctx.strokeStyle = `rgba(${color.join(',')},${alpha})`
            for (let x = 0; x <= W; x += 2) {
                const n = x / W
                const y = H * 0.5
                    + Math.sin(n * Math.PI * freq + tick + offset) * amp
                    + Math.sin(n * Math.PI * (freq * 0.6) + tick * 1.3 + offset * 1.5) * amp * 0.45
                    + Math.sin(n * Math.PI * (freq * 1.8) + tick * 0.7 + offset * 0.8) * amp * 0.2
                if (x === 0) {
                    ctx.moveTo(x, y)
                } else {
                    ctx.lineTo(x, y)
                }
            }
            ctx.stroke()
        }

        const drawFilled = (offset: number, amp: number, freq: number, color: number[], alpha: number) => {
            ctx.beginPath()
            for (let x = 0; x <= W; x += 2) {
                const n = x / W
                const y = H * 0.5
                    + Math.sin(n * Math.PI * freq + tick + offset) * amp
                    + Math.sin(n * Math.PI * (freq * 0.5) + tick * 1.1 + offset) * amp * 0.35
                if (x === 0) {
                    ctx.moveTo(x, y)
                } else {
                    ctx.lineTo(x, y)
                }
            }
            ctx.lineTo(W, H);
            ctx.lineTo(0, H);
            ctx.closePath()
            ctx.fillStyle = `rgba(${color.join(',')},${alpha})`
            ctx.fill()
        }

        const frame = () => {
            ctx.clearRect(0, 0, W, H)
            drawFilled(0, H * 0.06, 3, VIOLET, 0.018)
            drawFilled(1.2, H * 0.05, 2.5, CYAN, 0.015)
            drawWave(0, H * 0.22, 2, VIOLET, 0.40, 1.5)
            drawWave(0.8, H * 0.16, 2.8, VIOLET, 0.25, 1.0)
            drawWave(2.0, H * 0.10, 3.5, VIOLET, 0.14, 0.7)
            drawWave(0.4, H * 0.18, 1.8, CYAN, 0.35, 1.5)
            drawWave(1.5, H * 0.12, 2.4, CYAN, 0.20, 1.0)
            drawWave(3.0, H * 0.07, 3.8, CYAN, 0.12, 0.6)
            drawWave(0, H * 0.06, 2, lerp(VIOLET, CYAN, 0.5), 0.7, 2.0)
            tick += 0.012
            animId = requestAnimationFrame(frame)
        }
        frame()

        return () => {
            cancelAnimationFrame(animId)
            window.removeEventListener('resize', resize)
        }
    }, [])

    useEffect(() => {
        const io = new IntersectionObserver(
            (entries) => entries.forEach(e => {
                if (e.isIntersecting) e.target.classList.add('visible')
            }),
            {threshold: 0.15}
        )
        document.querySelectorAll('.feat-header, .fc1, .fc2, .fc3, .cta-section').forEach(el => io.observe(el))
        return () => io.disconnect()
    }, [])

    const handleLogin = useCallback(() => {
        document.getElementById('features')?.scrollIntoView({behavior: 'smooth'})
    }, [])

    return (
        <>
            <Navbar/>
            {/* HERO */}
            <section className="hero">
                <canvas ref={canvasRef} className="wave-canvas"/>
                <div className="hero-glow-1"/>
                <div className="hero-glow-2"/>

                <div className="hero-content">
                    <div className="hero-badge">
                        <span className="badge-blink"/>
                        {t('hero.badge')}
                    </div>
                    <h1 className="hero-title">
                        {t('hero.title1')}<br/>
                        <span className="accent-word">{t('hero.title2')}</span>
                    </h1>
                    <p className="hero-sub">{t('hero.sub')}</p>
                    <div className="hero-actions">
                        <button className="btn-primary" onClick={handleLogin}>{t('hero.cta')}</button>
                        <button className="btn-ghost">
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                <circle cx="7" cy="7" r="6.5" stroke="currentColor"/>
                                <path d="M5.5 4.5l4 2.5-4 2.5V4.5z" fill="currentColor"/>
                            </svg>
                            {t('hero.secondary')}
                        </button>
                    </div>
                    <div className="integrations-row">
                        <span className="integrations-label">{t('hero.worksWith')}</span>
                        <div className="integration-chip">
                            <SpotifyIcon size={16}/>
                            Spotify
                        </div>
                        <div className="integration-chip">
                            <YouTubeIcon size={18}/>
                            YouTube
                        </div>
                    </div>
                </div>

                <div className="mascot-wrap">
                    <div className="mascot-speech">🎵 {t('mascot.speech')}</div>
                    <img className="mascot-img" src={mascotImg} alt="JinitaimeiMusic mascot"/>
                </div>
            </section>

            {/* FEATURES */}
            <section className="features" id="features">
                <div className="section-header feat-header">
                    <div className="section-label">{t('features.label')}</div>
                    <h2 className="section-title">{t('features.title')}</h2>
                </div>
                <div className="features-grid">

                    {/* Real-time sync card */}
                    <div className="feat-card accent-v fc1">
                        <div className="card-visual-header">
                            <div className="feat-icon violet">🎧</div>
                            <div className="live-equalizer">
                                <span></span>
                                <span></span>
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>
                        </div>
                        <div className="feat-card-title">{t('features.realtime.title')}</div>
                        <div className="feat-card-desc">{t('features.realtime.desc')}</div>
                    </div>

                    {/* Featherlight card */}
                    <div className="feat-card accent-c fc2">
                        <div className="card-visual-header">
                            <div className="feat-icon cyan">⚡</div>
                            <div className="latency-wave">
                                <span className="latency-ring ring-1"></span>
                                <span className="latency-ring ring-2"></span>
                                <span className="latency-badge">12ms</span>
                            </div>
                        </div>
                        <div className="feat-card-title">{t('features.light.title')}</div>
                        <div className="feat-card-desc">{t('features.light.desc')}</div>
                    </div>

                    {/* Integrations large card */}
                    <div className="feat-card large accent-v fc3" id="integrations">
                        <div>
                            <div className="feat-icon violet">🔗</div>
                            <div className="feat-card-title">{t('features.integrations.title')}</div>
                            <div className="feat-card-desc">{t('features.integrations.desc')}</div>
                            <div className="platform-tags">
                                <span className="platform-tag">{t('features.integrations.tag1')}</span>
                                <span className="platform-tag">{t('features.integrations.tag2')}</span>
                                <span className="platform-tag">{t('features.integrations.tag3')}</span>
                            </div>
                        </div>
                        <div className="platform-pills">
                            <div className="platform-pill">
                                <div className="pill-icon spotify">
                                    <SpotifyIcon size={18}/>
                                </div>
                                <div style={{flexGrow: 1}}>
                                    <div className="pill-name">Spotify</div>
                                    <div className="pill-desc">{t('features.integrations.spotifyDesc')}</div>
                                </div>
                                <div className="pill-status">
                                    <span className="pulse-dot"></span>
                                    Live
                                </div>
                            </div>
                            <div className="platform-pill">
                                <div className="pill-icon youtube">
                                    <YouTubeIcon size={20}/>
                                </div>
                                <div style={{flexGrow: 1}}>
                                    <div className="pill-name">YouTube</div>
                                    <div className="pill-desc">{t('features.integrations.youtubeDesc')}</div>
                                </div>
                                <div className="pill-status pill-status-red">
                                    <span className="pulse-dot"></span>
                                    Live
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            {/* CTA */}
            <section className="cta-section">
                <div className="cta-glow"/>
                <h2>{t('cta.title1')}<br/>{t('cta.title2')}</h2>
                <p>{t('cta.sub')}</p>
                <div className="btn-wrap">
                    <button className="btn-primary" onClick={handleLogin} style={{fontSize: 17, padding: '18px 44px'}}>
                        {t('cta.btn')}
                    </button>
                </div>
            </section>

            {/* FOOTER */}
            <footer>
                <div className="footer-logo">
                    <div className="logo-dot" style={{width: 6, height: 6}}/>
                    JinitaimeiMusic
                </div>
                <div className="footer-right">{t('footer.tagline')}</div>
            </footer>
        </>
    )
}
