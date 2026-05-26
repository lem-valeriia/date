import { CATEGORIES } from '../../data/dates'
import CategoryButton from './CategoryButton'

export default function CategoryList({ onSelectCategory }) {
  return (
    <div className="flex flex-col gap-3 sm:gap-4">
      {CATEGORIES.map((category, index) => (
        <CategoryButton
          key={category.id}
          category={category}
          index={index}
          onSelect={onSelectCategory}
        />
      ))}
    </div>
  )
}
