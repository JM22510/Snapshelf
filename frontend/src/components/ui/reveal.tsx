import type { ReactNode } from 'react'
import { useInView } from '../../hooks/useinviews'

type Props = { children: ReactNode; className?: string; delay?: number }

// Fades and slides its children up when they first scroll into view.
// motion-safe: people who turned on "reduce motion" never get the hidden state.
export default function Reveal({ children, className = '', delay = 0 }: Props) {
    const [ref, inView] = useInView<HTMLDivElement>()

    return (
        <div
        ref={ref}
        className={`transition duration-500 ease-out ${
            inView ? '' : 'motion-safe:translate-y-4 motion-safe:opacity-0'
        } ${className}`}
        style={{ transitionDelay: `${delay}ms` }}
        >
        {children}
        </div>
    )
}