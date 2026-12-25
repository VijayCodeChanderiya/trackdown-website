import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppCTA from './components/WhatsAppCTA'
import Home from './pages/Home'
import BasicTracking from './pages/solutions/BasicTracking'
import TemperatureTracking from './pages/solutions/TemperatureTracking'
import ACTracking from './pages/solutions/ACTracking'
import OBDTracker from './pages/solutions/OBDTracker'
import FuelMonitoring from './pages/solutions/FuelMonitoring'
import BlogList from './pages/blog/BlogList'
import BlogPost from './pages/blog/BlogPost'

function NotFound() {
  return (
    <main style={{ paddingTop: 68 }}>
      <div style={{ padding: '120px 0', textAlign: 'center' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 48, fontWeight: 800, marginBottom: 16 }}>404</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: 18, marginBottom: 32 }}>This page doesn't exist.</p>
        <a href="/" className="btn btn-primary">Back to Home</a>
      </div>
    </main>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/solutions/basic-gps-tracking" element={<BasicTracking />} />
        <Route path="/solutions/temperature-monitoring" element={<TemperatureTracking />} />
        <Route path="/solutions/ac-reefer-tracking" element={<ACTracking />} />
        <Route path="/solutions/obd-tracker" element={<OBDTracker />} />
        <Route path="/solutions/fuel-monitoring" element={<FuelMonitoring />} />
        <Route path="/blog" element={<BlogList />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <WhatsAppCTA />
    </BrowserRouter>
  )
}
