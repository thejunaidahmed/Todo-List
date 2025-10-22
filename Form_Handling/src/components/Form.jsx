import React, { useState } from 'react'

function Form() {

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    })

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData({...formData, [name]: value})
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        const { name, email, password } = formData;
        alert(`${name} ${email} ${password}`)
        setFormData({
            name: '',
            email: '',
            password: ''
        })
    }

  return (
      <div>
          <h1>LoginForm</h1>
          <form onSubmit={handleSubmit}>
              <input type='text' placeholder='Enter Your Name' value={formData.name} onChange={handleChange} name='name'/>
              <br />
              <input type='email' placeholder='Enter Your Email' value={formData.email} onChange={handleChange} name='email'/>
              <br />
              <input type='password' placeholder='Enter Your Password' value={formData.password} onChange={handleChange} name='password'/>
              <br />
              <button type='submit'>Submit</button>
          </form>
    </div>
  )
}

export default Form