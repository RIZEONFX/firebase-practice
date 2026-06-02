import { useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import './App.css';

import SignUp from './auth/SignUp';
import Login from './auth/Login';
import Setup from './auth/Setup';
import Homepage from './Homepage';

import Profile from './pages/Profile';
import Upload from './pages/Upload';

import BottomNav from './components/BottomNav';

function App() {
  return (
    <BrowserRouter>
      <MainRoutes />
    </BrowserRouter>
  )
}

function MainRoutes(){
  const location = useLocation();
  const excludedRouter = ['/login', '/sign-up', '/setup']
  return (
    <>
      {!excludedRouter.includes(location.pathname) && <BottomNav /> }
      <Routes>
        <Route path='/' element={<Homepage />} />
        <Route path='/sign-up' element={<SignUp />} />
        <Route path='/login' element={<Login />} />
        <Route path='/setup' element={<Setup />} />
        <Route path='/profile/:uid' element={<Profile />} />
        <Route path='/upload' element={<Upload />} />
      </Routes>
    </>
  )
}

export default App
