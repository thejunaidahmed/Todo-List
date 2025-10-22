import React, { useEffect, useMemo, useState } from 'react'

function UseMemo() {

    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [flag, setFlag] = useState(false)

    useEffect(() => {
        const fetchApi = async () => {
            const Api = await fetch('https://dummyjson.com/products')
            const data = await Api.json()
            console.log(data);
            setProducts(data.products)
            setLoading(false)
            
        }
        fetchApi()
    }, [])


    const filterProductByPrice = (getProducts) => {
        console.log('This function is getting rendered');
        
       return getProducts.filter((product) => product.price  > 10)
    }

    const filteredProduct = useMemo(() => {
        console.log('useMemo is called');
        return filterProductByPrice(products)
   }, [products])
    

  return (
      <div>
          {
              loading ? <h1>Loading data! Please wait.</h1> : <h1 style={{color: flag ? 'red' : 'blue'}}>useMemo</h1>
          }

          <button onClick={()=> setFlag(!flag)}>Toggle Flag</button>

          <ul>
              {
                  filteredProduct.map((item,index) => (
                      <li key={index}>
                          {item.title}
                      </li>
                  ))
              }
          </ul>
    </div>
  )
}

export default UseMemo