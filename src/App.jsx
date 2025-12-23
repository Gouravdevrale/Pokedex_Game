import React from 'react'
import Navbar from './components/Navbar'
import PokemonCard from './components/PokemonCard'
import ScoreCard from './components/ScoreCard'
import Form from './components/Form'
import { PokeProvider } from './context/PokeContext'

const App = () => {
  return (
    <PokeProvider>
      <Navbar />
      <div className="p-8">
        <div className="p-4 rounded-md flex items-center justify-center flex-col">
          <PokemonCard />
          {/* Only show ScoreCard if game is not lost */}
          <ScoreCard />
          <Form />
        </div>
      </div>
    </PokeProvider>
  )
}

export default App
