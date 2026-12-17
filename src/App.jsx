import Search from './Search'
import Profile from './Profile'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
function App() {

  return (
    <>
     <BrowserRouter>
        <Routes>
          <Route path='/' element={<Search/>}/>
          <Route path='/profile/:username' element={<Profile/>}/>
          <Route path='*' element={<Navigate to="/" replace/>}/>
        </Routes>
     </BrowserRouter>
    </>
  );
}

export default App
