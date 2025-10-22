import './App.css'
import {useForm} from 'react-hook-form'

function App() {

  const { register, handleSubmit, reset, formState: { errors } } = useForm()
  
  const submitForm = (formData) => {
    console.log(formData);
    reset()
    
  }

  return (
    <>
      <h1>Login</h1>
      <form onSubmit={handleSubmit(submitForm)}>
        <div>
          <input {...register('name', {
            required: true
          })} type='name' placeholder='Enter Your Name' name='name' />
          {
            errors.name && errors.name.type === 'required' ?
              <p style={{color: 'red'}}>Name is Required</p> : null
          }
        </div>
        <div>
          <input {...register('email', {
            required: true
          })} type='email' placeholder='Enter Your Email' name='email' />
          {
            errors.email && errors.email.type === 'required' ?
              <p style={{color: 'red'}}>Email is Required</p> : null
          }
        </div>
        <div>
          <input {...register('password', {
            required: true,
            minLength: 8,
            maxLength: 20
          })} type='password' placeholder='Enter Your Password' name='password' />
          {
            errors.password && errors.password.type === 'required' ?
              <p style={{color: 'red'}}>Password is Required</p> : null
          }
          {
            errors.password && errors.password.type === 'minLength' ?
              <p style={{color: 'red'}}>Password should have atleast 8 characters</p> : null
          }
          {
            errors.password && errors.password.type === 'maxLength' ?
              <p style={{color: 'red'}}>Password should have less than 20 characters</p> : null
          }
        </div>
        <button type='submit'>Submit</button>
     </form>
    </>
  )
}

export default App
