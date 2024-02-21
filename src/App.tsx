import { Route, Routes } from 'react-router-dom';
import './App.css';
import HomePage from './Pages/HomePage/HomePage';
import NotFoundPage from './services/interface/utils/NotFoundPage';
import NavBar from './components/NavBar/NavBar';
import CarpoolingListPage from './Pages/Carpooling/CarpoolingListPage';
import CarpoolingDetailsPage from './Pages/Carpooling/CarpoolingDetailsPage';
import Outings from './Pages/Outings/Outings';
import FooterComponent from './components/Footer/Footer';
import Tutoring from './Pages/Tutoring/TutoringPage';
import Ads from './Pages/Ads/Ads';
import OutingsDetails from './Pages/Outings/OutingsDetails';
import OutingsAdd from './Pages/Outings/OutingsAdd';
import MyOutings from './Pages/Outings/MyOutings';



function App() {

  return (
    <>
      <NavBar />
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/carpooling' element={<CarpoolingListPage />} />
        <Route path='/carpooling/details' element={<CarpoolingDetailsPage />} />
        <Route path='/outings' element={<Outings />} /> 
        <Route path='/outings/add' element={<OutingsAdd  />} />
        <Route path='/outings/myoutings' element={<MyOutings  />} />
        <Route path='/outings/:idOuting' element={<OutingsDetails />} /> 
        <Route path='/tutoring' element={<Tutoring />} />
        <Route path='/ads' element={<Ads />} />
        <Route path='*' element={<NotFoundPage />} />
      </Routes>
      <FooterComponent />
    </>
  );
}

export default App;
