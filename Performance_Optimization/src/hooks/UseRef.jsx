import React, { useEffect, useRef } from 'react'

function UseRef() {

    const value = useRef(0)
    const divElement = useRef()

    const handleClick = () => {
        value.current++
        console.log(value);
    }

    useEffect(() => {
        const getDivReference = divElement.current
        getDivReference.style.color = 'red'
        console.log(getDivReference);
        
        setTimeout(() => {
            getDivReference.style.color = 'blue'
        }, 2000)
        
         setTimeout(() => {
            getDivReference.style.color = 'green'
        },3000)
    }, [])
    

  return (
      <div>
          <h1>useRef Hook</h1>
          <button onClick={handleClick}>Click</button>
          <div ref={divElement}>Some Random Text</div>
    </div>
  )
}

export default UseRef