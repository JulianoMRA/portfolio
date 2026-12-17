import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../components/Hero'
import Projects from '../components/Projects'
import Experience from '../components/Experience'
import Capabilities from '../components/Capabilities'
import About from '../components/About'
import Contact from '../components/Contact'

const HomePage = ({ onActiveSection }) => {
    const location = useLocation()

    useEffect(() => {
        if (location.hash) {
            const id = location.hash.replace('#', '')
            const el = document.getElementById(id)
            if (el) {
                requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth' }))
            }
        }
    }, [location.hash])

    useEffect(() => {
        const ids = ['work', 'experience', 'capabilities', 'about', 'contact']
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) onActiveSection(entry.target.id)
                })
            },
            { rootMargin: '-32% 0px -56% 0px' }
        )
        ids.forEach((id) => {
            const el = document.getElementById(id)
            if (el) io.observe(el)
        })
        return () => io.disconnect()
    }, [onActiveSection])

    return (
        <>
            <Hero />
            <Projects />
            <Experience />
            <Capabilities />
            <About />
            <Contact />
        </>
    )
}

export default HomePage
