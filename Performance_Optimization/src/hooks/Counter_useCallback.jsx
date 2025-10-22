import React, { memo } from 'react'

function Counter_useCallback({ countValue, onClick }) {

  console.log('It is rendered', countValue);
  
  return (
    <div>
      <p>{countValue}</p>
      <button onClick={onClick}>Click</button>
    </div>
  )
}

export default memo(Counter_useCallback)