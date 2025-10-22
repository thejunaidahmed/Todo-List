import './App.css'
import Use_Fetch from './components/Use_Fetch'
import UseWindowResize_Hook from './components/UseWindowResize_Hook';

function App() {

  const { data, loading, error } = Use_Fetch('https://dummyjson.com/recipes');
  const windowSize = UseWindowResize_Hook();
  
  console.log(data);
  
  
  if (loading) return <h1>Fetching Recipes! Please Wait</h1>
  if (error) return <h1>Error fetching data: {error.message}</h1>

  return (
    <>
      <h1 style={{color: windowSize.width < 768 ? 'red' : 'black'}}>Recipe List Page</h1>
      <h2>Current Window Width is {windowSize.width}</h2>
      <h2>Current Window Height is {windowSize.height}</h2>
      <ul>
        {data?.recipes?.map((data, index) => {
          return (
            <li key={index} className='list'>
              <img src={data.image} width={100}/>
              <label>{data.name}</label>
            </li>
          )
        })}
      </ul>
    </>
  )
}

export default App
