
import { Route, Routes } from 'react-router-dom'
import './App.css'
import HomePage from './Pages/HomePage/HomePage'
import NotFoundPage from './services/interface/utils/NotFoundPage'
import NavBar from './components/NavBar/NavBar'
import CarpoolingListPage from './Pages/Carpooling/CarpoolingListPage'
import CarpoolingDetailsPage from './Pages/Carpooling/CarpoolingDetailsPage'
import Outings from './Pages/Outings/Outings'
import FooterComponent from './components/Footer/Footer'
import Tutoring from './Pages/Tutoring/TutoringPage'
import Ads from './Pages/Ads/Ads'
import AdsCreatePage from './Pages/Ads/AdsCreatePage'
import AdsDetailsPage from './Pages/Ads/AdsDetailsPage'
import AdsModifyPage from './Pages/Ads/AdsModifyPage'
import AdsResponse from './Pages/Ads/AdsResponse'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'




function App() {


  return (
    <>
      <NavBar />
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/carpooling' element={<CarpoolingListPage />} />
        <Route path='/carpooling/details' element={<CarpoolingDetailsPage />} />
        <Route path='/outings' element={<Outings />} />
        <Route path='/tutoring' element={<Tutoring />} />
        <Route path='/ads' element={<Ads />} />
        <Route path='/ads/createAds' element={<AdsCreatePage />} />
        <Route path='/ads/modifyAds' element={<AdsModifyPage />} />
        <Route path='/ads/adsdetails/:idAd' element={<AdsDetailsPage />} />
        <Route path='/ads/adsresponse/:idAd' element={<AdsResponse />} />
        <Route path='*' element={<NotFoundPage />} />
      </Routes>
      <FooterComponent />
      <ReactQueryDevtools initialIsOpen={false} />
    </>
  )
}

export default App
