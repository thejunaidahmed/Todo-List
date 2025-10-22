import './App.css'
import FunctionalComponent from './components/FunctionalComponent'

function App() {

  let array = ['mango', 'apple', 'banana']

  return (
    <>
      <FunctionalComponent />
      
      {array.map((item, index) => {
        return (
          <div key={index}>{item}</div>
        )
      })}
    </>
  )
}

export default App
