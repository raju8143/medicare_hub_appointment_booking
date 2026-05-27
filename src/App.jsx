import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './pages/Home'
import Services from './pages/Services'
import Doctors from './pages/Doctors'
import DoctorDetails from './pages/DoctorDetails'
import Booking from './pages/Booking'
import MyAppointments from './pages/MyAppointments'
import Login from './pages/Login'
import Register from './pages/Register'
import ForgotPassword from './pages/ForgotPassword'
import AdminDashboard from './pages/AdminDashboard'
import UserDashboard from './pages/UserDashboard'
import Contact from './pages/Contact'
import About from './pages/About'
import NotFound from './pages/NotFount'

function AnimatedRoutes(){
  const location = useLocation()
  return (
    <AnimatePresence mode="popLayout">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><Home/></PageWrapper>} />
        <Route path="/services" element={<PageWrapper><Services/></PageWrapper>} />
        <Route path="/doctors" element={<PageWrapper><Doctors/></PageWrapper>} />
        <Route path="/doctors/:id" element={<PageWrapper><DoctorDetails/></PageWrapper>} />
        <Route path="/booking" element={<PageWrapper><Booking/></PageWrapper>} />
        <Route path="/my-appointments" element={<PageWrapper><MyAppointments/></PageWrapper>} />
        <Route path="/login" element={<PageWrapper><Login/></PageWrapper>} />
        <Route path="/register" element={<PageWrapper><Register/></PageWrapper>} />
        <Route path="/forgot-password" element={<PageWrapper><ForgotPassword/></PageWrapper>} />
        <Route path="/dashboard" element={<PageWrapper><UserDashboard/></PageWrapper>} />
        <Route path="/admin" element={<PageWrapper><AdminDashboard/></PageWrapper>} />
        <Route path="/contact" element={<PageWrapper><Contact/></PageWrapper>} />
        <Route path="/about" element={<PageWrapper><About/></PageWrapper>} />
        <Route path="*" element={<PageWrapper><NotFound/></PageWrapper>} />
      </Routes>
    </AnimatePresence>
  )
}

const PageWrapper = ({ children }) => (
  <motion.main
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.28 }}
    className="page-wrapper"
  >
    {children}
  </motion.main>
)

function App(){
  return (
    <BrowserRouter>
      <ToastContainer position="top-right" />
      <Navbar />
      <AnimatedRoutes />
      <Footer />
    </BrowserRouter>
  )
}

export default App