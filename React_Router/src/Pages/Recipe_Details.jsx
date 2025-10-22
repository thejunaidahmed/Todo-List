import React from 'react'
import { useParams } from 'react-router-dom'

function Recipe_Details() {

    const {id} = useParams()

  return (
      <div>
          <h1>Recipe_Details {id}</h1>
    </div>
  )
}

export default Recipe_Details