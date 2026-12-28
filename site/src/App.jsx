import { Routes, Route } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppCTA from './components/WhatsAppCTA'
import Home from './pages/Home'
import Solutions from './pages/Solutions'
import Industries from './pages/Industries'
import About from './pages/About'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import SolutionPage from './pages/SolutionPage'
import { solutions } from './data/site'
import SmartWaste from './pages/featured/SmartWaste'
import SmartBus from './pages/featured/SmartBus'
import ThankYou from './pages/ThankYou'
import Privacy from './pages/Privacy'
import BlogList from './pages/blog/BlogList'
import BlogPost from './pages/blog/BlogPost'

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/solutions/smart-waste-management" element={<SmartWaste />} />
        <Route path="/solutions/smart-school-bus" element={<SmartBus />} />
        {solutions.map(s => <Route key={s.key} path={s.path} element={<SolutionPage key={s.key} id={s.key} />} />)}
        <Route path="/industries" element={<Industries />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<BlogList />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <WhatsAppCTA />
    </>
  )
}
