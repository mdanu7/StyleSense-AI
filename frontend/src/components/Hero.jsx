import { Link } from 'react-router-dom'

function Hero() {
  return (
    <section className="bg-purple-50 px-4 py-16 text-center">
      <h1 className="text-3xl font-bold text-gray-900">Your Smart Wardrobe</h1>
      <p className="mt-3 text-gray-600">Organize your clothes and find the perfect outfit.</p>
      <Link to="/login" className="mt-6 inline-block rounded-lg bg-purple-600 px-6 py-3 text-white">
        Get Started
      </Link>
    </section>
  )
}

export default Hero