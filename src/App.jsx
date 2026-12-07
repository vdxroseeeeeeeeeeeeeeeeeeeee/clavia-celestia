import { useCallback, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Certifications from './components/Certifications'
import Organization from './components/Organization'
import Project from './components/Project'
import Analysis from './components/Analysis'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { Lightbox } from './components/ui'

export default function App() {
  const [image, setImage] = useState(null)
  const close = useCallback(() => setImage(null), [])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Certifications onOpenImage={setImage} />
        <Organization onOpenImage={setImage} />
        <Project onOpenImage={setImage} />
        <Analysis />
        <Contact />
      </main>
      <Footer />
      <Lightbox image={image} onClose={close} />
    </>
  )
}
