import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="flex flex-wrap items-center justify-between gap-2 bg-purple-600 px-4 py-3 text-white">
      <Link to="/" className="text-xl font-bold">StyleSense AI</Link>
      <div className="flex gap-4 text-sm">
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/about">About</Link>
        <Link to="/login">Login</Link>
      </div>
      <span className="ml-auto text-2xl">👤</span>
    </nav>
  )
}

export default Navbar