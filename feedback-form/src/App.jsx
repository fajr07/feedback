import { Route, Routes } from 'react-router-dom'
import './App.css'
import Auth from './pages/Auth'
import './bootstrap.min.css'

import Feedback from './pages/Feedback'

function App() {


  return (
    <>
      <Routes>
        <Route path='/login' element={<Auth />} />
        <Route path='/' element={<Auth />} />
        <Route path='/form' element={<Feedback/>}/>
      </Routes>
    </>
  )
}

export default App
