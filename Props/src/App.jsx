import './App.css'
import Product from './components/Product'

function App() {

  const list = ["Product 1", "Product 2", "Product 3"]

  return (
    <>
      <Product name="Junaid" age={19} productList={list} />
    </>
  )
}

export default App
