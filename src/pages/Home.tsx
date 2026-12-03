import { useState, useEffect } from "react";
import type { Game } from "../models/Game";
import { Link } from "react-router";

export default function Home() {
    const [games, setGames] = useState<Game[] | null>(null)

    useEffect(() => {
        fetch("https://nscc-0517932-loottable-api-f0ftchh6dke4ane3.belgiumcentral-01.azurewebsites.net/api/games")
        .then((response) => response.json())
        .then((data) => setGames(data))
      }, [])
    
      if (!games) return <p>Loading...</p>

      return (
        <div>
            <h1>Games</h1>

            {games.map(game => (
                <div>
                    <h2>Game ID: {game.id}</h2>
                    <h3>{game.title}</h3>
                    <p>{game.genre.title}</p>
                    <p>{game.platform.name}</p>

                    <Link to={`/games/${game.id}`} state={{title: game.title}}>
                        Go To Game
                    </Link>
                </div>
            ))}
        </div>
      )
}