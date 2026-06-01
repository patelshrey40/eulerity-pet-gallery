import { lazy, Suspense } from 'react'
import { MotionConfig } from 'motion/react'
import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { StatusView } from './components/StatusView'
import { PetsProvider } from './context/PetsProvider'
import { SelectionProvider } from './context/SelectionProvider'
import { GalleryPage } from './pages/GalleryPage'
import { LandingPage } from './pages/LandingPage'
import { GlobalStyle } from './styles/GlobalStyle'

const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((module) => ({ default: module.AboutPage })),
)
const PetDetailPage = lazy(() =>
  import('./pages/PetDetailPage').then((module) => ({ default: module.PetDetailPage })),
)

function App() {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}>
      <BrowserRouter>
        <GlobalStyle />
        <SelectionProvider>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route element={<PetAppRoutes />}>
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/pets/:petId" element={<PetDetailPage />} />
              <Route path="/about" element={<AboutPage />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </SelectionProvider>
      </BrowserRouter>
    </MotionConfig>
  )
}

function PetAppRoutes() {
  return (
    <PetsProvider>
      <AppShell>
        <Suspense fallback={<StatusView title="Loading page" message="Preparing this view." />}>
          <Outlet />
        </Suspense>
      </AppShell>
    </PetsProvider>
  )
}

export default App
