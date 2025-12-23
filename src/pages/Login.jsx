import React from 'react'


const Login =() => {

    const submitHandler =(e) =>{
        e.preventDefault()
    }
  return (
    <div>
        <div className='login-form'>
            <h2>Login</h2>
        <form  onSubmit={
            (e)=>{
                submitHandler(e)
            }
        } action="" className='login-form'>
            <input type="text" name="" placeholder='Username' id="" />
            <input type="password" placeholder='password' id='' />
            <button className='btn'>Login</button>
        </form>
        </div>
    </div>
  )
}

export default Login