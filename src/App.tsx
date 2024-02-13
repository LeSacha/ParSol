
import { Route, Routes } from 'react-router-dom'
import './App.css'
import HomePage from './Pages/HomePage/HomePage'
import NotFoundPage from './services/interface/utils/NotFoundPage'
import NavBar from './components/NavBar/NavBar'
import CarpoolingListPage from './Pages/Carpooling/CarpoolingListPage'


function App() {


  return (
    <>
    <NavBar />
    <Routes>
      <Route path='/' element={<HomePage />} />
      <Route path='/carpooling' element={<CarpoolingListPage />} />
      <Route path='*' element={<NotFoundPage />} />
    </Routes>     
    </>
  )
}

export default App
