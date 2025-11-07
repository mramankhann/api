import React from 'react'
import '../index.css'

const header = () => {
  return (
<nav>
    <div className="navbar flex justify-between items-center p-4 bg-gray-800 text-white">
        <div className="logo px-6">
            <h2>Google Books</h2>
        </div>
        
        <div className="menu px-20 flex gap-8">
            <div>
            <input className='font-white placeholder-white border px-3 rounded' type="search" name="search" id="search" placeholder='Search Book' />
        </div>
            <ul className='flex gap-8'>
                <li><a href="#">Home</a></li>
                <li><a href="#">Contact</a></li>
                <li><a href="#">Feature</a></li>
            </ul>
        </div>
    </div>
</nav>
  )
}

export default header
