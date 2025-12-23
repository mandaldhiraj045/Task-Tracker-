import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
    return (
        <div className='nav'>
            <h2>Task Manager</h2>
            <div>
                <Link to='/'>Home</Link>
                <Link to='/about'>About</Link>
                <Link to='/login'>Login</Link>
                
            </div>
        </div>
    )
}

export default Navbar