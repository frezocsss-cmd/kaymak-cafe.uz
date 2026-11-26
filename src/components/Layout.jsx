import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import SmoothScroll from './SmoothScroll'
import ScrollProgress from './ScrollProgress'
import Preloader from './Preloader'
import Cursor from './Cursor'
import PageTransition from './PageTransition'
import BackToTop from './BackToTop'

export default function Layout() {
  return (
    <>
      <SmoothScroll />
      <ScrollProgress />
      <Preloader />
      <Cursor />
      <Navbar />
      <main><PageTransition><Outlet /></PageTransition></main>
      <Footer />
      <BackToTop />
    </>
  )
}
