import { useTheme } from '../contexts/ThemeContext'
import { useLanguage } from '../contexts/LanguageContext'
import { CheckCircle2, Cpu, Globe, Layers, Radio, ShieldCheck } from 'lucide-react'
import './DeviceFrame.css'

const DeviceFrame = ({ project, compact = false }) => {
    const { theme } = useTheme()
    const { language, pick } = useLanguage()
    const alt = pick(project.coverAlt)

    if (project.frameType === 'colophon') {
        return (
            <div className={`device-stage device-stage--colophon ${compact ? 'is-compact' : ''}`}>
                <div className="specimen">
                    <div className="specimen__top">
                        <span className="specimen__label">Editorial de Precisão</span>
                        <span className="specimen__badge tnum">
                            {theme === 'dark' ? 'Studio Charcoal' : 'Editorial Paper'} · {language.toUpperCase()}
                        </span>
                    </div>

                    <div className="specimen__type">
                        <span className="specimen__glyph">Aa</span>
                        <div className="specimen__fonts">
                            <strong>Instrument Serif</strong>
                            <span>Plus Jakarta Sans · JetBrains Mono</span>
                        </div>
                    </div>

                    <div className="specimen__checks">
                        <div className="specimen__check">
                            <CheckCircle2 size={15} />
                            <span>Vault JSON + Zod · PT/EN parity</span>
                        </div>
                        <div className="specimen__check">
                            <Layers size={15} />
                            <span>Playwright · E2E & ATS PDF 1p</span>
                        </div>
                        <div className="specimen__check">
                            <ShieldCheck size={15} />
                            <span>axe-core · WCAG AA Light & Dark</span>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    if (project.frameType === 'realtime') {
        return (
            <div className={`device-stage device-stage--colophon ${compact ? 'is-compact' : ''}`}>
                <div className="specimen">
                    <div className="specimen__top">
                        <span className="specimen__label">Real-Time Multiplayer</span>
                        <span className="specimen__badge tnum">WebSocket · Monorepo</span>
                    </div>

                    <div className="specimen__type">
                        <span className="specimen__glyph">WS</span>
                        <div className="specimen__fonts">
                            <strong>Next.js + Socket.IO</strong>
                            <span>coup-rho-ten.vercel.app · Express</span>
                        </div>
                    </div>

                    <div className="specimen__checks">
                        <div className="specimen__check">
                            <Radio size={15} />
                            <span>Authoritative state machine in memory</span>
                        </div>
                        <div className="specimen__check">
                            <Cpu size={15} />
                            <span>npm workspaces · shared TypeScript types</span>
                        </div>
                        <div className="specimen__check">
                            <ShieldCheck size={15} />
                            <span>GitHub Actions CI · Vitest + secretlint</span>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    if (project.frameType === 'hybrid-web') {
        return (
            <div className={`device-stage device-stage--hybrid ${compact ? 'is-compact' : ''}`}>
                <div className="device-browser">
                    <div className="device-chrome">
                        <span className="device-dots" aria-hidden="true">
                            <i />
                            <i />
                            <i />
                        </span>
                        <span className="device-url tnum">selvagem · svg-sys</span>
                    </div>
                    <div className="device-viewport">
                        <img src={project.coverLight} alt={alt} loading="lazy" />
                    </div>
                </div>

                {project.secondaryCover && (
                    <div className="device-phone" aria-hidden="true">
                        <div className="device-phone__notch" />
                        <img src={project.secondaryCover} alt="" loading="lazy" />
                    </div>
                )}
            </div>
        )
    }

    if (project.frameType === 'terminal') {
        return (
            <div className={`device-stage device-stage--terminal ${compact ? 'is-compact' : ''}`}>
                <div className="device-terminal">
                    <img src={project.coverLight} alt={alt} loading="lazy" />
                </div>
            </div>
        )
    }

    if (project.frameType === 'browser') {
        const host = project.liveUrl ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '') : project.slug
        return (
            <div className={`device-stage device-stage--browser ${compact ? 'is-compact' : ''}`}>
                <div className="device-browser">
                    <div className="device-chrome">
                        <span className="device-dots" aria-hidden="true">
                            <i />
                            <i />
                            <i />
                        </span>
                        <span className="device-url tnum">
                            <Globe size={11} />
                            {host}
                        </span>
                    </div>
                    <div className="device-viewport">
                        <img src={project.coverLight} alt={alt} loading="lazy" />
                    </div>
                </div>
            </div>
        )
    }

    const hasDualTheme = project.coverDark && project.coverDark !== project.coverLight

    return (
        <div className={`device-stage device-stage--desktop ${compact ? 'is-compact' : ''}`}>
            <div className="device-window">
                {hasDualTheme ? (
                    <div className="device-dual">
                        <img
                            src={project.coverLight}
                            alt={alt}
                            loading="lazy"
                            className={`device-dual__img ${theme === 'light' ? 'is-visible' : ''}`}
                        />
                        <img
                            src={project.coverDark}
                            alt={alt}
                            loading="lazy"
                            className={`device-dual__img device-dual__img--overlay ${theme === 'dark' ? 'is-visible' : ''}`}
                        />
                    </div>
                ) : (
                    <img src={project.coverLight} alt={alt} loading="lazy" />
                )}
            </div>
        </div>
    )
}

export default DeviceFrame
