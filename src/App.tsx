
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
import TutoringDetailPage from './Pages/Tutoring/TutoringDetailPage'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import TutoringNewAddPage from './Pages/Tutoring/TutoringNewAddPage'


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
      <Route path='/tutoring/details/:idTutoring' element={< TutoringDetailPage />} />
      <Route path='/tutoring/add' element={< TutoringNewAddPage/>}/>
      <Route path='/ads' element={<Ads />} />
      <Route path='*' element={<NotFoundPage />} />
    </Routes>
     <FooterComponent/>   
     <ReactQueryDevtools/>   
    </>
  )
}

export default App
