// Home.jsx
import React, { useState, useEffect } from 'react';
import { useLoaderData, useSearchParams } from 'react-router-dom';
import Card from './Card';
import './Home.css';
import { GetMovies } from '../api/GetMovies';

export default function Home() {
  const initialData = useLoaderData();
  const [searchParams] = useSearchParams();
  const [page, setPage] = useState(1);
  const [moviesData, setMoviesData] = useState(initialData);
  const [loading, setLoading] = useState(false);

  const searchTerm = searchParams.get('search') || 'movie';
  const category = searchParams.get('type') || '';

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      try {
        const data = await GetMovies(searchTerm, category, 1);
        setMoviesData(data);
        setPage(1);
      } catch (error) {
        console.error('Failed to fetch movies:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [searchTerm, category]);

  const fetchNextPage = async () => {
    const nextPage = page + 1;
    setLoading(true);
    try {
      const data = await GetMovies(searchTerm, category, nextPage);
      if (data.Search && data.Search.length > 0) {
        setMoviesData(prev => ({
          ...data,
          Search: [...(prev.Search || []), ...data.Search]
        }));
        setPage(nextPage);
      }
    } catch (error) {
      console.error('Failed to fetch next page:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home-container">
      <div className="hero-section">
        <h1 className="hero-title">🎬 Discover Amazing Movies</h1>
        <p className="hero-subtitle">
          {searchTerm !== 'movie' ? `Search results for "${searchTerm}"` : 'Browse through our curated collection of films from around the world'}
          {category && ` in ${category}`}
        </p>
      </div>

      {loading && (
        <div className="loading-indicator">
          <h3>Loading movies...</h3>
        </div>
      )}
      
      <div className="movies-grid">
        {moviesData?.Search?.map((movie) => (
          <Card
            key={movie.imdbID}
            id={movie.imdbID}  
            title={movie.Title}
            image={movie.Poster}
            description={`Year: ${movie.Year} | Type: ${movie.Type}`}
          />
        ))}
      </div>

      {moviesData?.Search?.length > 0 && (
        <div className="pagination">
          <button onClick={fetchNextPage} className="next-button" disabled={loading}>
            {loading ? 'Loading...' : 'Next'}
          </button>
        </div>
      )}
      
      {!loading && moviesData?.Search?.length === 0 && (
        <div className="no-movies">
          <h2>No movies found</h2>
          <p>Try searching for different movies or check your connection.</p>
        </div>
      )}
    </div>
  );
}
