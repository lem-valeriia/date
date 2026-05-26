import IdeaCard from './IdeaCard'

export default function IdeaList({ ideas, onSelectIdea }) {
  return (
    <div className="flex flex-col gap-3 sm:gap-4">
      {ideas.map((idea, index) => (
        <IdeaCard key={`${idea.category}-${idea.title}`} idea={idea} index={index} onSelect={onSelectIdea} />
      ))}
    </div>
  )
}
