import Sidebar from './components/Sidebar'
import Header from './components/Header'
import MensuraDashboard from './pages/MensuraDashboard'

export default function App() {
  return (
    <div className="flex h-screen overflow-hidden bg-gray-950">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />
        <MensuraDashboard />
      </div>
    </div>
  )
}
