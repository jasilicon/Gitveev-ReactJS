import { useState } from 'react'
import Search from './Search'
import Profile from './Profile'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
function App() {

  return (
    <>
     <BrowserRouter>
        <Routes>
          <Route path='/' element={<Search/>}/>
          <Route path='/profile' element={<Profile/>}/>
        </Routes>
     </BrowserRouter>
    </>
  );
}

export default App
