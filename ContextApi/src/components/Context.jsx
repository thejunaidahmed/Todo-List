import React, { createContext, useState } from 'react'

export const globalContext = createContext();

function Context({ children }) {

    const [theme, setTheme] = useState('light')

    return (
        <globalContext.Provider value={{ theme, setTheme }}>{children}</globalContext.Provider>
    )
}

export default Context