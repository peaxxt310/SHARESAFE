import AppLayout from './components/AppLayout'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import DashboardPage from './pages/DashboardPage'

function App() {
  return (
    <AppLayout>
      <Header />
      <DashboardPage />
      <Footer />
    </AppLayout>
  )
}

export default App