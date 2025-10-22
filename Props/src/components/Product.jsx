import React, { useEffect } from 'react'
import '../App.css'
import { useState } from 'react';

function Product({ name, age, productList }) {

    const Introduction = false;
    const [on, setOn] = useState(false);
    let [count, setCount] = useState(0)
    let [changeColor, setChangeColor] = useState(false)

    useEffect(() => {
        setOn(!on)
    }, [])


    const handleToggle = () => {
        setOn(!on);
    }

    const handleCount = () => {
        setCount(count + 1)
    }

    useEffect(() => {
        if (count === 5) {
            setChangeColor(true)
        }
    }, [count])

    console.log(changeColor)


    return (
        <div className='container'>
            <h1 className='title'>E-Commerce</h1>

            {
                on ?
                    Introduction ? <h4>Name: {name} , Age: {age}</h4> : <h4>Hello World</h4>
                    : <h4></h4>
            }

            <button onClick={handleToggle}>Toggle Button</button>

            <h3>Count: {count}</h3>
            <button style={{ backgroundColor: changeColor ? 'darkblue' : 'rgb(0, 88, 0)' }} onClick={handleCount}>Increase</button>

            {productList.map((product, index) => {
                return (
                    <div key={index} className='product'>
                        <h2>{product}</h2>
                        <Button />
                    </div>
                )
            })}
        </div>
    )
}


const Button = () => {
    return (
        <button>Click</button>
    )
}

export default Product