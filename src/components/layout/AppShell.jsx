import FloralBackground from '../floral/FloralBackground'

export default function AppShell({ children }) {
  return (
    <div className="relative mx-auto min-h-screen max-w-lg px-4 pb-10 pt-6 sm:px-6 sm:pt-8">
      <FloralBackground />
      <div className="relative z-10">{children}</div>
    </div>
  )
}
