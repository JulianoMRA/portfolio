import '@testing-library/jest-dom/vitest'

if (typeof window !== 'undefined') {
    window.scrollTo = () => {}

    if (!window.matchMedia) {
        window.matchMedia = (query) => ({
            matches: false,
            media: query,
            onchange: null,
            addListener: () => {},
            removeListener: () => {},
            addEventListener: () => {},
            removeEventListener: () => {},
            dispatchEvent: () => false,
        })
    }

    if (!window.IntersectionObserver) {
        window.IntersectionObserver = class IntersectionObserver {
            observe() {}
            unobserve() {}
            disconnect() {}
        }
    }

    if (!window.ResizeObserver) {
        window.ResizeObserver = class ResizeObserver {
            observe() {}
            unobserve() {}
            disconnect() {}
        }
    }
}
