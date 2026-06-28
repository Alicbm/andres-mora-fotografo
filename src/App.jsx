import { Suspense, lazy } from 'react'
import ScrollProgress from './components/ScrollProgress'
import Navbar from './components/Navbar'
import Hero from './components/Hero'

const Collections = lazy(() => import('./components/Collections'))
const Gallery     = lazy(() => import('./components/Gallery'))
const About       = lazy(() => import('./components/About'))
const Services    = lazy(() => import('./components/Services'))
const Testimonials = lazy(() => import('./components/Testimonials'))
const Connect     = lazy(() => import('./components/Connect'))
const Footer      = lazy(() => import('./components/Footer'))

const Skeleton = () => (
  <div className="w-full py-32 flex items-center justify-center">
    <div className="w-8 h-8 rounded-full border border-ph-gold/30 border-t-ph-gold animate-spin" />
  </div>
)

export default function App() {
  return (
    <div className="bg-ph-black text-ph-white">
      <ScrollProgress />
      <Navbar />
      <Hero />
      <Suspense fallback={<Skeleton />}>
        <Collections />
        <Gallery />
        <About />
        <Services />
        <Testimonials />
        <Connect />
        <Footer />
      </Suspense>
    </div>
  )
}
