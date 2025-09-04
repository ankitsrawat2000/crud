import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
<<<<<<< HEAD
import Fcitable from './Fcitable'
import Okss from './Okss'
import Home from './Home'
import Fci from './Fci'
=======
import Landing from './Landing'
import ProtectedRoute from './routes/ProtectedRoute'
import PublicRoute from './routes/PublicRoute'
import SheetRouter from './routes/SheetRouter'
import Home from './Home'
import { Signup } from './Auth/Signup'
import { Signin } from './Auth/Signin'

>>>>>>> 812bb71 (final commit)

function App() {

  return <>
    <BrowserRouter>
      <Routes>
<<<<<<< HEAD
        <Route path='/' element={<Home/>}/>
        <Route path="/fciall" element={<Fcitable />} />
        <Route path='/okss' element={<Okss/>}/>
        <Route path='/fci' element={<Fci/>}/>
=======
        <Route path='/' element={<PublicRoute><Landing /></PublicRoute>} />
        <Route path='/signup' element={
          <PublicRoute><Signup /></PublicRoute>} />
        <Route path='/signin' element={<PublicRoute><Signin /></PublicRoute>} />
        <Route path='/home' element={<ProtectedRoute>
          <Home />
        </ProtectedRoute>} />
        <Route
          path="/sheet/:sheetId"
          element={
            <ProtectedRoute>
              <SheetRouter />
            </ProtectedRoute>
          }
        />
>>>>>>> 812bb71 (final commit)
      </Routes>
    </BrowserRouter>
  </>
}

export default App
