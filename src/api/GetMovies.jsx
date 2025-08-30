// Fetches movies from the OMDB API with search parameters
export const GetMovies = async (searchTerm = "movie", type = "", page = 1) => {
    try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        let apiUrl = `https://www.omdbapi.com/?apikey=1c12799f&s=${encodeURIComponent(searchTerm)}&page=${page}`;
        
        if (type) {
            apiUrl += `&type=${type}`;
        }
        
        const response = await fetch(apiUrl);
        const data = await response.json();
        return data;
    }
    catch(error) {
        console.error("Error fetching movies:", error);
        return { Search: [], totalResults: "0", Response: "False", Error: "Failed to fetch movies" };
    }
};
