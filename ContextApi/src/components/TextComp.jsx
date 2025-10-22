import React, { useContext } from 'react'
import { globalContext } from './Context'

function TextComp() {

    const { theme } = useContext(globalContext)

    return (
        <h1 style={{ color: theme === 'light' ? 'red' : 'black' }}>Junaid Ahmed</h1>
    )
}

export default TextComp