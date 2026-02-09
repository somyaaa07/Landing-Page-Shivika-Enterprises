import React from 'react'
import { BrowserRouter as Router , Routes , Route } from 'react-router-dom'
import './App.css'
// import Landing from './Landing.jsx'
import Navbar from './common-component/Navbar.jsx'
import HeroSection from './Landing-Page/Herosection.jsx'
import WelcomeSection from './Landing-Page/WelcomeSection.jsx'
import Services from './Landing-Page/Services.jsx'
import Footer from './common-component/Footer.jsx'
import Agarbatti from './Landing-Page/AgarBatti-Product.jsx'
import Attar from './Landing-Page/Attar.jsx'
import ChandanTilak from './Landing-Page/Chandan-Tilak.jsx'
import PujaAccessoriesCards from './Landing-Page/Puja-Accessories.jsx'
// import PopularProducts from './Landing-Page/Popular-Products.jsx'
import ComboProducts from './Landing-Page/Combos.jsx'
import Dhoop from './Landing-Page/Dhoop.jsx'
import Diya from './Landing-Page/Diya.jsx'
import BlogSection from './Landing-Page/Blog.jsx'
import TestimonalSection from './Landing-Page/TestimonalSection.jsx'

function App() {


  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={
            <div>
           <Navbar/>
            <HeroSection/>
            <WelcomeSection/>
            <Services/>
              <ChandanTilak/>
               <Attar/>
            <Agarbatti/>
           
          
            <PujaAccessoriesCards/>
           {/* <PopularProducts/> */}
           <ComboProducts/>
           <Dhoop/>
           <Diya/>
           <BlogSection/>
           <TestimonalSection/>
            <Footer/>

            </div>
          } />

        </Routes>
      </Router>
    </>
  )
}

export default App
