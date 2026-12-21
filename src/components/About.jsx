import { useLanguage } from '../contexts/LanguageContext'
import { Reveal } from './MotionPrimitives'
import './About.css'

const About = () => {
    const { t } = useLanguage()

    return (
        <section id="about" className="section section--bordered about">
            <div className="container">
                <div className="about__layout">
                    <Reveal className="about__portrait-col">
                        <figure className="portrait-print">
                            <div className="portrait-print__media">
                                <img
                                    src="/foto-perfil.jpg"
                                    alt="Juliano Alencar"
                                    loading="lazy"
                                />
                            </div>
                            <figcaption className="portrait-print__caption">
                                {t('about.caption')}
                            </figcaption>
                        </figure>
                    </Reveal>

                    <Reveal delay={0.08} className="about__text-col">
                        <h2 className="section-title about__title">
                            {t('about.titleA')} {t('about.titleAccent')}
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
