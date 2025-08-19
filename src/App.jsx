import './App.css'
import { Box, Button, Typography } from '@mui/material'
import Signup from './pages/signup'
import Login from './pages/login'
import { Route, Routes } from 'react-router-dom'
import TemporaryDrawer from './components/sidebar'
import TitleBar from './components/titlebar'
import Dashboard from './pages/dashboard'
import Activate from './pages/activate'
import ProfilePage from './pages/profilePage'

function App() {

  return (
    <>
    <Routes>
      <Route path='/signup' element={<Signup/>}></Route>
      <Route path='/' element={<Login/>}></Route>
      <Route path='/dashboard' element={<Dashboard/>}></Route>
      <Route path='/activate' element={<Activate/>}></Route>
      <Route path='/MyProfile' element={<ProfilePage/>}></Route>
    </Routes>
    </>
  )
}
export default App
