import { useLanguage } from '../contexts/LanguageContext'
import { ParallaxStage, Reveal } from './MotionPrimitives'
import './About.css'

const About = () => {
    const { t } = useLanguage()

    return (
        <section id="about" className="section section--bordered about">
            <div className="container">
                <div className="about__layout">
                    <Reveal className="about__portrait-col">
                        <ParallaxStage offset={18}>
                            <figure className="portrait-frame">
                                <div className="portrait-frame__img-wrap">
                                    <img
                                        src="/foto-perfil.jpg"
                                        alt="Juliano Alencar"
                                        loading="lazy"
                                    />
                                </div>
                                <figcaption className="portrait-frame__caption">
                                    <span>{t('about.caption')}</span>
                                </figcaption>
                            </figure>
                        </ParallaxStage>
                    </Reveal>

                    <Reveal delay={0.1} className="about__text-col">
                        <span className="eyebrow">{t('about.eyebrow')}</span>
                        <h2 className="section-title about__title">
                            {t('about.titleA')} <em>{t('about.titleAccent')}</em>
                        </h2>
                        <div className="about__prose">
                            <p>{t('about.p1')}</p>
                            <p>{t('about.p2')}</p>
                            <p>{t('about.p3')}</p>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    )
}

export default About
