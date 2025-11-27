import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <>
      <h1>Header</h1>
      <Link to='/dashboard'>Dashboard</Link>
      <Link to='/about'>About</Link>
      </>
  )
}

export default Header
