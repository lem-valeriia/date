import { useCallback, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import AppShell from './components/layout/AppShell'
import IdeaModal from './components/ideas/IdeaModal'
import HomeView from './views/HomeView'
import CategoryView from './views/CategoryView'
import { getRandomIdea } from './data/dates'

const VIEWS = {
  home: 'home',
  category: 'category',
}

export default function App() {
  const [view, setView] = useState(VIEWS.home)
  const [activeCategory, setActiveCategory] = useState(null)
  const [selectedIdea, setSelectedIdea] = useState(null)

  const goHome = useCallback(() => {
    setView(VIEWS.home)
    setActiveCategory(null)
  }, [])

  const handleSelectCategory = useCallback((categoryId) => {
    setActiveCategory(categoryId)
    setView(VIEWS.category)
  }, [])

  const handleSelectIdea = useCallback((idea) => {
    setSelectedIdea(idea)
  }, [])

  const handleCloseModal = useCallback(() => {
    setSelectedIdea(null)
  }, [])

  const handleRandom = useCallback(() => {
    const idea = getRandomIdea()
    setSelectedIdea(idea)
  }, [])

  return (
    <AppShell>
      <AnimatePresence mode="wait">
        {view === VIEWS.home ? (
          <motion.div
            key="home"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 12 }}
            transition={{ duration: 0.3 }}
          >
            <HomeView
              onSelectCategory={handleSelectCategory}
              onRandom={handleRandom}
            />
          </motion.div>
        ) : (
          <motion.div
            key={`category-${activeCategory}`}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.3 }}
          >
            <CategoryView
              categoryId={activeCategory}
              onBack={goHome}
              onSelectIdea={handleSelectIdea}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedIdea && (
          <IdeaModal
            key={selectedIdea.title}
            idea={selectedIdea}
            onClose={handleCloseModal}
          />
        )}
      </AnimatePresence>
    </AppShell>
  )
}
