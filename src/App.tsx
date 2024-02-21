
import { Route, Routes } from 'react-router-dom'
import './App.css'
import HomePage from './Pages/HomePage/HomePage'
import NotFoundPage from './services/interface/utils/NotFoundPage'
import NavBar from './components/NavBar/NavBar'
import Outings from './Pages/Outings/Outings'
import FooterComponent from './components/Footer/Footer'
import Authentication from './Pages/Authentication/ChoicePage'
import ParentCreation from './Pages/Authentication/ParentCreation'
import AssoCreation from './Pages/Authentication/AssoCreation'
import AssoConnection from './Pages/Authentication/AssoConnection'
import ParentConnection from './Pages/Authentication/ParentConnection'
import ChoicePage from './Pages/Authentication/ChoicePage'
import FirstPage from './Pages/Authentication/FirstPage'




function App() {


  return (
    <>
    <NavBar />
    <Routes>
      <Route path='/' element={<HomePage />} />
      <Route path='/outings' element={<Outings />} />
      <Route path='*' element={<NotFoundPage />} />
      <Route path='/authentication' element={<FirstPage/>}/>
      <Route path='/authentication/ChoicePage' element={<ChoicePage/>}/>
      {<Route path='/authentication/ParentCreation' element={<ParentCreation/>}/>
      }
      <Route path='/authentication/AssoCreation' element={<AssoCreation/>}/>
      <Route path='/authentication/AssoConnection' element={<AssoConnection/>}/>
      <Route path='/authentication/ParentConnection' element={<ParentConnection/>}/>
      

    </Routes>
     <FooterComponent/>
    </>
  )
}

export default App
