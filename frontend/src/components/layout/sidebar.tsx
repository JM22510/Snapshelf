import { Heart, Images, Lock, Trash2 } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const links = [
    { to: '/', label: 'Photos', icon: Images },
    { to: '/favorites', label: 'Favorites', icon: Heart },
    { to: '/trash', label: 'Recently deleted', icon: Trash2 },
]

// Phone: a bar fixed to the bottom of the screen.
// Desktop (md and up): a sidebar on the left.
export default function Sidebar() {
    return (
        <aside className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink pb-[env(safe-area-inset-bottom)] md:sticky md:top-0 md:z-auto md:flex md:h-screen md:w-60 md:shrink-0 md:flex-col md:gap-6 md:self-start md:border-t-0 md:border-r md:px-4 md:py-6">
        <div className="hidden px-3 text-xl font-bold md:block">Snapshelf</div>

        <nav aria-label="Library" className="flex md:flex-col md:gap-1">
            {links.map(({ to, label, icon: Icon }) => (
                <NavLink
                    key={to}
                    to={to}
                    end
                    className={({ isActive }) =>
                        `flex h-14 flex-1 flex-col items-center justify-center gap-0.5 text-xs transition-colors duration-200 md:h-11 md:flex-none md:flex-row md:justify-start md:gap-3 md:rounded-lg md:px-3 md:text-[15px] ${
                        isActive
                            ? 'font-semibold text-accent md:bg-white/15 md:text-paper'
                            : 'opacity-80 md:opacity-100 md:hover:bg-white/10'
                        }`
                    }
                    >
                    <Icon size={22} aria-hidden />
                    {label}
                </NavLink>
            ))}
        </nav>

        <p className="mt-auto hidden gap-2 px-3 text-[13px] leading-snug opacity-75 md:flex">
            <Lock size={16} className="mt-px shrink-0" aria-hidden />
            Private. Only you can see your photos.
        </p>
        </aside>
    )
}