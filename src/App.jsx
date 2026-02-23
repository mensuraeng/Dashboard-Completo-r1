import Sidebar   from './components/Sidebar'
import Header    from './components/Header'
import Dashboard from './pages/Dashboard'

export default function App() {
  return (
    <div className="flex h-screen overflow-hidden bg-mia-dark">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />
        <Dashboard />
      </div>
    </div>
  )
}
