import React, { useState } from 'react'
import Navbar from './components/navbar/Navbar'
import Hero from './components/Hero/Hero'
import Programs from './components/Programs/Programs'
import Title from './components/Title/Title'
import About from './components/About/About'
import Title2 from './components/Title 2/Title2'
import Campus from './components/Campus/Campus'
import Title3 from './components/Title 3/Title3'
import Testimonials from './components/Testimonials/Testimonials'
import Title4 from './components/Title4/Title4'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import Videoplayer from './components/Videoplayer/Videoplayer'

const App = () => {

  const [playstate, setplaystate] = useState(false);

  return (
    <div>

      <Navbar />
      <Hero />
      
      <div className='container'>
        <Title />
        <Programs />
        <About setplaystate ={setplaystate} />
        <Title2 />
        <Campus />
        <Title3 />
        <Testimonials />
        <Title4 />
        <Contact />
        <Footer />
      </div>

      {/* <Videoplayer playstate={playstate} setplaystate={setplaystate}/> */}

    </div>
  )
}

export default App