import Hero from '../components/home/Hero'
import PopularBurgers from '../components/home/PopularBurgers'
import Offers from '../components/home/Offers'
import StoryTeaser from '../components/home/StoryTeaser'
import Reviews from '../components/home/Reviews'
import HomeCTA from '../components/home/HomeCTA'

export default function Home() {
  return (
    <div className="home-page">
      <Hero />
      <PopularBurgers />
      <Offers />
      <StoryTeaser />
      <Reviews />
      <HomeCTA />
    </div>
  )
}
