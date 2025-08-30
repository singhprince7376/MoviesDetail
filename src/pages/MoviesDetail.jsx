import React from "react";
import { useLoaderData } from "react-router-dom";
import "./MoviesDetail.css";

export default function MovieDetail() {
  const movie = useLoaderData();

  return (
    <div className="movie-detail-container">
      <div className="movie-detail-content">
        
        {/* Poster */}
        <div className="movie-poster">
          <img
            src={movie.Poster}
            alt={movie.Title}
            className="poster-image"
          />
        </div>

        {/* Info */}
        <div className="movie-info">
          <h1 className="movie-title">{movie.Title}</h1>
          
          <div className="movie-meta">
            <span className="movie-year">{movie.Year}</span>
            <span className="movie-runtime">{movie.Runtime}</span>
            <span className="movie-genre">{movie.Genre}</span>
          </div>

          <div className="movie-rating">
            <span className="rating-star">⭐</span>
            <span className="rating-value">{movie.imdbRating}</span>
            <span className="rating-votes">({movie.imdbVotes} votes)</span>
          </div>

          <p className="movie-plot">{movie.Plot}</p>

          <div className="movie-details">
            <div className="detail-item">
              <strong>Director:</strong> {movie.Director}
            </div>
            <div className="detail-item">
              <strong>Writer:</strong> {movie.Writer}
            </div>
            <div className="detail-item">
              <strong>Actors:</strong> {movie.Actors}
            </div>
            <div className="detail-item">
              <strong>Language:</strong> {movie.Language}
            </div>
            <div className="detail-item">
              <strong>Country:</strong> {movie.Country}
            </div>
            <div className="detail-item">
              <strong>Awards:</strong> {movie.Awards}
            </div>
          </div>

          <a
            href={`https://www.imdb.com/title/${movie.imdbID}`}
            target="_blank"
            rel="noopener noreferrer"
            className="imdb-link"
          >
            View on IMDb
          </a>
        </div>
      </div>
    </div>
  );
}
