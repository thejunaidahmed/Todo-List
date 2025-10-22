import React, { useState } from 'react'

function Form() {

    const [formData, setFormData] = useState({
        name: '',
        password: '',
        email: '',
    })

    const { name, password, email } = formData;

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData({...formData, [name]: value})
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        const { name, password, email } = formData;
        alert(`Name: ${name} \n Password: ${password} \n Email: ${email}`)
        setFormData({
            name: '',
            password: '',
            email: ''
        })
    }

    return (
      <div className='container'>
      <div className='form'>
          <form onSubmit={handleSubmit}>
              <input type='text' placeholder='Enter Your Name' name='name' value={name} required onChange={handleChange}/>
              <input type='password' placeholder='Enter Your Password' name='password' value={password} required onChange={handleChange}/>
              <input type='email' placeholder='Enter Your Email' name='email' value={email} required onChange={handleChange}/>
              <button type='submit'>Submit</button>
          </form>
            </div>
        </div>
  )
}

export default Form