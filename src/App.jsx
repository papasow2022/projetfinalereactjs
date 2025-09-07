import { Routes, Route, Link } from 'react-router-dom'
import './App.css'
import TasksPage from './pages/TasksPage.jsx'

function HomePage() {
  return (
    <div className="p-4 sm:p-6 text-center">
      <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 sm:p-6 lg:p-8 shadow-lg border border-white/50">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">
          Gestionnaire de Tâches
        </h1>
        <p className="text-gray-600 text-base sm:text-lg mb-6 px-2">
          Bienvenue ! Organisez votre journée et gérez vos tâches efficacement.
        </p>
        <Link 
          to="/tasks" 
          className="inline-flex items-center px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 text-sm sm:text-base"
        >
          <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
          Commencer
        </Link>
      </div>
    </div>
  )
}


function NotFoundPage() {
  return (
    <div className="p-4 sm:p-6 text-center">
      <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 sm:p-6 lg:p-8 shadow-lg border border-white/50">
        <div className="text-4xl sm:text-6xl mb-4">😕</div>
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Page introuvable</h2>
        <p className="text-gray-600 mb-6 text-sm sm:text-base">La page que vous cherchez n'existe pas.</p>
        <Link 
          className="inline-flex items-center px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 text-sm sm:text-base" 
          to="/"
        >
          <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Retour à l'accueil
        </Link>
      </div>
    </div>
  )
}

function App() {
  return (
    <div className={"min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50"}>
      <nav className="bg-white/80 backdrop-blur-sm border-b border-gray-200/50 shadow-sm">
        <div className="max-w-4xl mx-auto px-3 sm:px-4 py-2 sm:py-3 flex items-center gap-2 sm:gap-4">
          <Link className="font-semibold text-gray-900 hover:text-indigo-600 transition-colors text-sm sm:text-base" to="/">Accueil</Link>
          <Link className="text-gray-700 hover:text-indigo-600 transition-colors text-sm sm:text-base" to="/tasks">Tâches</Link>
          <div className="ml-auto" />
        </div>
      </nav>
      <main className="max-w-4xl mx-auto px-3 sm:px-4 py-4 sm:py-6 text-gray-900">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tasks" element={<TasksPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
