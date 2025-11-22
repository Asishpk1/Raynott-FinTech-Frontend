import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <>
    <div className='mt-5'>
        <hr className='text-secondary opacity-25' />
        <div className='p-md-5 p-4 d-flex flex-wrap justify-content-between align-items-center'>
            <div className='d-flex justify-content-between gap-3 align-items-center'>
                <Link to={'/about'} className='text-decoration-none text-light opacity-50 fw-light'>About</Link>
                <Link to={'/contact'} className='text-decoration-none text-light opacity-50 fw-light'>Contact</Link>
                <Link to={'/about'} className='text-decoration-none text-light opacity-50 fw-light'>Privacy</Link>
                <Link to={'/about'} className='text-decoration-none text-light opacity-50 fw-light'>Terms</Link>
            </div>
            <div style={{color:"rgb(255,255,255,0.4)"}}>
                © 2025 MarketPulse. All rights reserved.
            </div>
        </div>
    </div>
    </>
  )
}

export default Footer