import OutingsDetails from './Pages/Outings/OutingsDetails';
import OutingsAdd from './Pages/Outings/OutingsAdd';
import MyOutings from './Pages/Outings/MyOutings';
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
import CarpoolingNewPage from './Pages/Carpooling/CarpoolingNewPage'
import CarpoolingModifyPage from './Pages/Carpooling/CarpoolingModifyPage'
import ParentConnection from './Pages/Authentication/ParentConnection'
import AssoConnection from './Pages/Authentication/AssoConnection'
import AssoCreation from './Pages/Authentication/AssoCreation'
import ChoicePage from './Pages/Authentication/ChoicePage'
import FirstPage from './Pages/Authentication/FirstPage'
import ParentCreation from './Pages/Authentication/ParentCreation'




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
      <NavBar />
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/carpooling' element={<CarpoolingListPage />} />
        <Route path='/carpooling/new' element={<CarpoolingNewPage />} />
        <Route path='/carpooling/details/:id' element={<CarpoolingDetailsPage />} />
        <Route path='/carpooling/modify/:id' element={<CarpoolingModifyPage />} />
        <Route path='/outings' element={<Outings />} />
        <Route path='/outings/add' element={<OutingsAdd />} />
        <Route path='/outings/myoutings' element={<MyOutings />} />
        <Route path='/outings/:idOuting' element={<OutingsDetails />} />
        <Route path='/tutoring' element={<Tutoring />} />
        <Route path='/ads' element={<Ads />} />
        <Route path='*' element={<NotFoundPage />} />
        <Route path='/authentication' element={<FirstPage />} />
        <Route path='/authentication/ChoicePage' element={<ChoicePage />} />
        {<Route path='/authentication/ParentCreation' element={<ParentCreation />} />
        }
        <Route path='/authentication/AssoCreation' element={<AssoCreation />} />
        <Route path='/authentication/AssoConnection' element={<AssoConnection />} />
        <Route path='/authentication/ParentConnection' element={<ParentConnection />} />


      </Routes>
      <FooterComponent />
      <ReactQueryDevtools initialIsOpen={false} />
    </>
  );
}

export default App;
