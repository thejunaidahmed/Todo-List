import React, { useCallback, useState } from 'react'
import Counter_useCallback from './Counter_useCallback'

function UseCallback() {

    const [countOne, setCountOne] = useState(0)
    const [countTwo, setCountTwo] = useState(0)

   const countOneFunc = useCallback(() => setCountOne(countOne + 1),[countOne])
    const countTwoFunc = useCallback(() => setCountTwo(countTwo + 1),[countTwo])
    

  return (
      <div>
          <h1>use Callback</h1>
          <Counter_useCallback countValue={countOne} onClick={countOneFunc}/>
          <Counter_useCallback countValue={countTwo} onClick={countTwoFunc}/>
    </div>
  )
}

export default UseCallback