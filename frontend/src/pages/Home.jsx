import Hero from '../components/Hero'
import Card from '../components/Card'

function Home() {
  return (
    <>
      <Hero />
      <div className="mx-auto grid max-w-4xl gap-4 p-4 sm:grid-cols-2">
        <Card title="My Wardrobe" description="Upload and organize your clothes." action="View" />
        <Card title="AI Suggestions" description="Get outfits for any occasion." action="Try" />
      </div>
    </>
  )
}

export default Home