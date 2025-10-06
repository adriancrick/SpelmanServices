import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import './App.css'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  return (
    <div>
    <Header onSearch={setSearchTerm} />
    <Hero title="SpelmanServices" />
    {/* Render categories and providers */}
    </div>
  )
}

export default App