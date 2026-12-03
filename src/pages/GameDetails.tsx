import { useParams } from "react-router";
import { useState, useEffect } from "react";
import type { Game } from "../models/Game";

export default function GameDetails() {
    const { id } = useParams();

    const [game, setGame] = useState<Game | null>(null);

    useEffect(() => {
        fetch(`https://nscc-0517932-loottable-api-f0ftchh6dke4ane3.belgiumcentral-01.azurewebsites.net/api/games/${id}`)
            .then(response => response.json())
            .then(data => setGame(data));
    }, [id]);

    if (!game) {
        return <p>Loading...</p>;
    }

    return (
        <div>
            <h1>{game.title}</h1>

            <img src={game.imageUrl} alt={game.title} />

            <p>{game.summary}</p>

            <p>Genre: {game.genre.title}</p>
            <p>Platform: {game.platform.name}</p>
            <p>Developer: {game.developer.name}</p>
            <p>Rating: {game.audienceRating.title}</p>
        </div>
    );
}