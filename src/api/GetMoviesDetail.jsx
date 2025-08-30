export const GetMoviesDetail = async ({ params }) => {
  try {
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Fix: sanitize ID
    let id = params.movieId.trim();
    if (!id.startsWith("tt")) {
      id = "tt" + id.replace(/[^0-9]/g, ""); // remove unwanted chars, ensure starts with 'tt'
    }

    console.log("Fetching details for:", id);

    const response = await fetch(`https://www.omdbapi.com/?i=${id}&apikey=1c12799f`);

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();

    if (data.Response === "False") {
      throw new Error(data.Error || "Movie not found");
    }

    return data;
  } catch (error) {
    console.error("Error fetching movie details:", error);
    throw error;
  }
};
