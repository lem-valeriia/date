import Header from '../components/home/Header'
import CategoryList from '../components/home/CategoryList'
import RandomDateButton from '../components/home/RandomDateButton'

export default function HomeView({ onSelectCategory, onRandom }) {
  return (
    <>
      <Header />
      <CategoryList onSelectCategory={onSelectCategory} />
      <RandomDateButton onClick={onRandom} />
    </>
  )
}
