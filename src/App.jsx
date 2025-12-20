import React, { useState } from 'react'
import TaskAdder from './components/TaskAdder'

const App = () =>{
const [user,setUser] = useState('')
const [userList, setUserList] = useState([])

const submitHandler = (e) =>{
  e.preventDefault()
  
  const copyUser =[...userList];
  copyUser.push({user})
  setUserList(copyUser)
  SetUser('')

}
const deleteUser =(idx) =>{
  const copyUser=[...userList];
  copyUser.splice(idx,1)
  setUserList(copyUser)
}


  return(
    <div className='container'>
      <div className='user-form'>
        <h1>Add User</h1>
        <form onSubmit={(e) =>{
          submitHandler(e)
        }}>
          <input className='user-field' type="text" 
          placeholder='Enter the user name' 
          value={user}
          onChange={(e) =>{
            setUser(e.target.value)
          }}/>
          <button type='submit' id='btn-user'
            >Add User</button>
        </form>
      </div>

      <div className='user-list'>
        <h1>User List</h1>
        <div>
        <div className='delete-user'>
          {userList.map(function (elem, idx){
            return <div key={idx}>
              <div>
                <h3>{elem.user}</h3>

              </div>
              <button onClick={() =>{
                deleteUser(idx)
              }}><i url="https://icons8.com/icon/99961/delete"></i> Delete User</button>

            </div>
          })}
        </div>
        </div>
      </div>
    </div>
  )

}

export default App