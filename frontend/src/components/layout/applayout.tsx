import { Outlet } from 'react-router-dom'
import Sidebar from './sidebar.tsx'

export default function AppLayout() {
    return (
        <div className="min-h-screen md:flex">
        <Sidebar />
        {/* pb-24 leaves room for the bottom bar on phones */}
        <main className="min-w-0 flex-1 px-4 pt-5 pb-24 sm:px-7 md:py-6">
            <Outlet />
        </main>
        </div>
    )
}