export interface Game {
    id: number;
    title: string;
    summary: string;

    genreId: number;
    genre: Genre;

    audienceRatingId: number;
    audienceRating: AudienceRating;

    platformId: number;
    platform: Platform;

    developerId: number;
    developer: Developer;

    criticReviews: CriticReview[];

    timeToBeat: number;
    releaseDate: string;
    imageUrl: string;
}

export interface Genre {
    id: number;
    title: string;
}

export interface AudienceRating {
    id: number;
    title: string;
}

export interface Platform {
    id: number;
    name: string;
}

export interface Developer {
    id: number;
    name: string;
}

export interface CriticReview {
    
}