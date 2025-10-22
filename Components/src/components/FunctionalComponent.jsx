import React from 'react'

const FunctionalComponent = () => {
  return (
      <>
          <h1>FunctionalComponent</h1>
          <Child />
      </>
  )
}

const Child = () => {
    return (
        <>
            <h2>ChildComponent</h2>
            <Button />
        </>
    )
}

const Button = () => {
    return (
        <button>Click</button>
    )
}

export default FunctionalComponent