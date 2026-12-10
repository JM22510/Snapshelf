import { useEffect, useRef, useState } from 'react'

// Becomes true (and stays true) the first time the element scrolls into view
export function useInView<T extends Element>() {
    const ref = useRef<T>(null)
    const [inView, setInView] = useState(false)

    useEffect(() => {
        const element = ref.current
        if (!element) return

        const observer = new IntersectionObserver(
        ([entry]) => {
            if (entry?.isIntersecting) {
            setInView(true)
            observer.disconnect() // animate only the first time
            }
        },
        { rootMargin: '0px 0px -40px 0px' }, // wait until it is 40px inside the screen
        )
        observer.observe(element)
        return () => observer.disconnect()
    }, [])

    return [ref, inView] as const
}