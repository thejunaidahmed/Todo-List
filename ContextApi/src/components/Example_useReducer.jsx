import React, { useReducer } from 'react'


const initialState = {
    showText: false,
    changeTextStyles: false,
}


const reducer = (state, action) => {
    switch (action.type) {
        case 'hideText':
            return {
                ...state,
                showText: false
            };

        case 'showText':
            return {
                ...state,
                showText: true
            };

        case 'changeTextStyles':
            return {
                ...state,
                changeTextStyles: !state.changeTextStyles
            };

        default:
            return state;
    }
}

function Example_useReducer() {

    const [state, dispatch] = useReducer(reducer, initialState)

    return (
        <div>
            {
                state.showText ? <h1 style={{
                    color: state.changeTextStyles ? 'red' : 'black',
                    backgroundColor: state.changeTextStyles ? 'yellow' : 'white'
                }}>useReducer Hook</h1> : null
            }
            <button onClick={() => { dispatch({ type: 'hideText' }) }}>Hide Text</button>
            <button onClick={() => { dispatch({ type: 'showText' }) }}>Show Text</button>
            <button onClick={() => { dispatch({ type: 'changeTextStyles' }) }}>Toggle Text Styles</button>
        </div>
    )
}

export default Example_useReducer