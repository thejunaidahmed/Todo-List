import React from 'react'
import {useForm} from 'react-hook-form'

function ReactHookForm() {

    const { register, handleSubmit, formState: { errors }, reset } = useForm();
    
    const onSubmitForm = (formdata) => {
        console.log(formdata);
        reset()
    }

  return (
      <div>
          <h1>React Hook Form</h1>

          <form onSubmit={handleSubmit(onSubmitForm)}>
              <div>
                  <label>Email</label>
                  <input {...register('email', {
                      required: true
                  })} type='email' name='email' />
                  {
                      errors.email && errors.email.type === 'required' ? <p style={{color: 'red' , fontWeight: 'bold'}}>Email is Required</p> : null
                  }
              </div>
              <div>
                  <label>Password</label>
                  <input {...register('password', {
                      required: true,
                      minLength: 8
                  })} type='password' name='password' />
                   {
                      errors.password && errors.password.type === 'required' ? <p style={{color: 'red' , fontWeight: 'bold'}}>Password is Required</p> : null
                  }
                  {
                      errors.password && errors.password.type === 'minLength' ? <p style={{color: 'red' , fontWeight: 'bold'}}>Password should be atleast 8 characters</p> : null
                  }
              </div>
              <button type='submit'>Submit</button>
          </form>
    </div>
  )
}

export default ReactHookForm