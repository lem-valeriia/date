import { getCategoryMeta, getIdeasByCategory } from '../data/dates'
import BackButton from '../components/ui/BackButton'
import Header from '../components/home/Header'
import IdeaList from '../components/ideas/IdeaList'

export default function CategoryView({ categoryId, onBack, onSelectIdea }) {
  const meta = getCategoryMeta(categoryId)
  const ideas = getIdeasByCategory(categoryId)

  if (!meta) return null

  return (
    <>
      <BackButton onClick={onBack} />
      <Header subtitle={meta.label} />
      <p className="-mt-4 mb-6 text-center text-sm text-lavender-500">
        {ideas.length} ideas · {meta.description}
      </p>
      <IdeaList ideas={ideas} onSelectIdea={onSelectIdea} />
    </>
  )
}
