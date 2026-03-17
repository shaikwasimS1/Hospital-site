import { BrowserRouter as Router ,Routes,Route } from 'react-router-dom'
import Landing from './Landing'
import Login from './pages/Login'
import Contact from './pages/Contact'
import Doctor from './pages/Doctor'
import NotFound from './pages/NotFound'


const App = () => {
  return (
    
    <Router>
      <Routes>
        <Route path='/' element={<Landing/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/doctor' element={<Doctor/>}/>
        <Route path='*' element={<NotFound/>}/>
      </Routes>
    </Router>
  )
}

export default App
