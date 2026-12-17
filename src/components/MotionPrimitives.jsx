import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { EASE_EDITORIAL } from '../lib/motion'

export const Reveal = ({ children, delay = 0, y = 24, className = '', as = 'div' }) => {
    const Component = motion[as] || motion.div
    return (
        <Component
            className={className}
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.62, delay, ease: EASE_EDITORIAL }}
        >
            {children}
        </Component>
    )
}

export const LineReveal = ({ children, delay = 0, className = '' }) => (
    <span style={{ display: 'block', overflow: 'hidden', paddingBottom: '0.06em' }}>
        <motion.span
            className={className}
            style={{ display: 'block' }}
            initial={{ y: '108%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ duration: 0.78, delay, ease: EASE_EDITORIAL }}
        >
            {children}
        </motion.span>
    </span>
)

export const ParallaxStage = ({ children, offset = 28, className = '' }) => {
    const ref = useRef(null)
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start end', 'end start'],
    })
    const y = useTransform(scrollYProgress, [0, 1], [offset, -offset])

    return (
        <div ref={ref} className={className}>
            <motion.div style={{ y, willChange: 'transform' }}>{children}</motion.div>
        </div>
    )
}
