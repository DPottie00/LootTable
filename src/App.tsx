import { Routes, Route } from "react-router";
import './App.css'
import Home from './pages/Home';
import GameDetails from './pages/GameDetails'

function App() {

  return (
    <>
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/games/:id" element={<GameDetails />} />
    </Routes>
    </>
  )
}

export default App
