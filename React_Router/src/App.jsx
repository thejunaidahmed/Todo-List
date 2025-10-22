import { NavLink, Route, Routes, useNavigate } from 'react-router-dom'
import './App.css'
import Recipes from './Pages/Recipes'
import Comments from './Pages/Comments'
import Recipe_Details from './Pages/Recipe_Details'
import Not_Found_Page from './Pages/Not_Found_Page'
import Layout from './Pages/Layout'

function App() {

  const navigate = useNavigate()

  return (
    <>
      <h1>React Router</h1>
      <button onClick={()=>navigate('/Recipes')}>Recipes</button>
      <button onClick={() => navigate('/Comments')}>Comments</button>
      <div>
        <NavLink to={'/Recipes'}>Recipes</NavLink>
        <NavLink to={'/Comments'}>Comments</NavLink>
      </div>
      <Routes>
        <Route path='/' element={<Layout/>}>
          <Route path='Recipes' element={<Recipes />} />
          <Route path='Comments' element={<Comments />} />
          <Route path='Recipes/:id' element={<Recipe_Details />} />
        </Route>
        <Route path='*' element={<Not_Found_Page/>} />
      </Routes>
    </>
  )
}

export default App
