import { Link } from 'react-router'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const { logout, user} = useAuth()
  return (
    <nav>
      <Link to='/'>Homepage</Link> 
      {user 
      ? 
      (<>
      <Link to='/dashboard'>Dashboard</Link>
      <button onClick={logout}>Sign Out</button>
      <Link to='/products'>Create Product</Link>
      <Link to='/products/all'>All Products</Link>
      <Link to='/warranties'>Create Warranty</Link>
      <Link to='/warranties/all'>All Warranties</Link>
      </>) : 
      (<>
        <Link to='/sign-up'>Sign Up</Link>
        <Link to='/sign-in'>Sign In</Link>
      </>)}
    </nav>
  )
}

export default Navbar