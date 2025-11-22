import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <>
    <Navbar expand='lg' className=''>
      <Container className='px-md-0'>
        <Link to={'/'}  className='text-decoration-none'><Navbar.Brand style={{background: 'linear-gradient(to right, #1b7c82ff, #29ccc0)', WebkitBackgroundClip: 'text', color: 'transparent',}} className='fs-3 fw-bold'> <i className="fa-solid fa-hand-holding-dollar"></i> MarketPulse </Navbar.Brand></Link>
        <Navbar.Toggle />
        <Navbar.Collapse className="justify-content-end">
          <Navbar.Text className=' d-flex justify-content-center gap-sm-5 gap-2 flex-wrap' style={{fontWeight:'500'}}>
            <Link to={'/'} className=' text-decoration-none text-light opacity-50 fw-light highlight'>Home</Link>
            <Link to={'/market'} className=' text-decoration-none text-light opacity-50 fw-light highlight'>Market</Link>
            <Link to={'/news'} className=' text-decoration-none text-light opacity-50 fw-light highlight'>News</Link>
            <Link to={'/about'} className=' text-decoration-none text-light opacity-50 fw-light highlight'>About</Link>
          </Navbar.Text>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    <hr className='text-secondary' />
    </>
  )
}

export default Header