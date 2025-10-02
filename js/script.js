// Function to toggle the search form's visibility
const searchForm = document.getElementById('search-form');
const searchBtn = document.getElementById('search-btn');

// Toggle function for the search button
searchBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Prevents the document click listener from triggering
    searchForm.style.display = searchForm.style.display === 'block' ? 'none' : 'block';
});

// Event listener to close the search form when clicking anywhere else
document.addEventListener('click', (e) => {
    // Check if the clicked element is not the search form and not the search button
    if (searchForm.style.display === 'block' && !searchForm.contains(e.target) && e.target !== searchBtn && !searchBtn.contains(e.target)) {
        searchForm.style.display = 'none';
    }
});