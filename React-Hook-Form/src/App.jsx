import { Route, Routes, useNavigate } from 'react-router-dom'
import './App.css'
import ReactHookForm from './components/ReactHookForm'

function App() {

  const navigate = useNavigate();

  return (
    <>
      <button onClick={() => navigate('/ReactHookForm')}>go to React-Hook-Form</button>
      <button onClick={() => navigate('/')}>go to Home</button>
      
      <Routes>
        <Route path='/ReactHookForm' element={<ReactHookForm/>} />
      </Routes>
    </>
  )
}

export default App
