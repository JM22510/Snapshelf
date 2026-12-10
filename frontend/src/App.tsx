import { Route, Routes } from 'react-router-dom'
import AppLayout from './components/layout/applayout.tsx'
import GalleryPage from './pages/gallerypage.tsx'

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        {/* key makes React start fresh when you switch between these three screens */}
        <Route index element={<GalleryPage key="all" view="all" />} />
        <Route path="favorites" element={<GalleryPage key="favorites" view="favorites" />} />
        <Route path="trash" element={<GalleryPage key="trash" view="trash" />} />
      </Route>
    </Routes>
  )
}