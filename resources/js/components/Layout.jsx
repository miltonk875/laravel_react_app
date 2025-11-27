import React from 'react'
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer'; // Make sure to import Footer
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <>
      <Header/>
      <Sidebar/>
      <Outlet/>
      <Footer/>
    </>
  )
}

export default Layout