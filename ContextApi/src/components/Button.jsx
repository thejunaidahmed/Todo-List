import React, { useContext } from 'react'
import { globalContext } from './Context'

function Button() {

    const { setTheme, theme } = useContext(globalContext)

    return (
        <button onClick={() => { setTheme(theme === 'light' ? 'dark' : 'light') }}>Change Theme</button>
    )
}

export default Button