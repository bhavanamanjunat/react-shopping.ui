import React from 'react'

const Header = () => {
  return (
   <div className="headerSection">
    <div className="left">
        <div className="title">
            <h2>Shopping mall</h2>
        </div>
    </div>
    <div className="center">
        <ul>
            <li>Women</li>
            <li>Men</li>
            <li>children</li>
            <li>beauty</li>
        </ul>
    </div>
    <div className="search">
        <input type="text" placeholder='search...' />
    </div>
    <div className="right">
        <div className="signin">
            Signin/signup
        </div>
        <div className="cart">cart</div>
    </div>
   </div>
  )
}

export default Header