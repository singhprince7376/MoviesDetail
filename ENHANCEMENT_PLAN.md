# Enhancement Plan for 4route Project

## Features to Implement:

1. [ ] Search functionality in navbar
2. [ ] Category-wise selection (movie, series, episode)
3. [ ] Remove blur effects from UI
4. [ ] Add "See Details" button instead of "Watch now"
5. [ ] Proper API integration with search parameters
6. [ ] Update GetMovies.jsx to accept search parameters
7. [ ] Add search input field in navbar
8. [ ] Add category dropdown in navbar
9. [ ] Update Home.jsx to handle search and category filtering
10. [ ] Remove backdrop-filter from all components

## Steps:

1. Update Layout.jsx to add search input and category dropdown
2. Modify GetMovies.jsx to accept search term and category
3. Update Home.jsx to handle search functionality
4. Update Card.jsx to change "Watch now" to "See Details"
5. Remove all blur effects from CSS files
6. Add proper state management for search and filtering
7. Test the complete functionality

## API Structure:
- Current API: http://www.omdbapi.com/?i=tt3896198&apikey=1c12799f&s=titanic&page=2
- Parameters to add:
  - `s` - search term (from user input)
  - `type` - movie/series/episode (from category dropdown)
  - `page` - for pagination

## Expected Behavior:
- User can search movies by title
- User can filter by category (movie, series, episode)
- Search results update in real-time
- "See Details" button navigates to movie details
- No blur effects in the UI
