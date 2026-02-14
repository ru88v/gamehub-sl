// Get elements
const gamesContainer = document.getElementById('gamesContainer');
const categoryButtons = document.querySelectorAll('.category-btn');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');

// Display games
function displayGames(games) {
    gamesContainer.innerHTML = '';
    
    games.forEach(game => {
        const gameCard = document.createElement('div');
        gameCard.className = 'game-card';
        
        const linksHTML = game.links.map(link => 
            `<a href="${link.url}" class="download-btn" target="_blank">
                <i class="fas fa-download"></i> ${link.name}
            </a>`
        ).join('');
        
        gameCard.innerHTML = `
            <img src="${game.image}" alt="${game.name}" class="game-image" 
                 onerror="this.src='https://via.placeholder.com/300x200/16213e/00ff88?text=${game.name}'">
            <div class="game-info">
                <h3 class="game-title">${game.name}</h3>
                <span class="game-version">${game.version}</span>
                <p style="color: #ccc; margin-bottom: 15px;">${game.description}</p>
                ${linksHTML}
            </div>
        `;
        
        gamesContainer.appendChild(gameCard);
    });
}

// Filter by category
function filterGames(category) {
    if (category === 'all') {
        displayGames(gamesData);
    } else {
        const filtered = gamesData.filter(game => game.category.includes(category));
        displayGames(filtered);
    }
}

// Search games
function searchGames() {
    const searchTerm = searchInput.value.toLowerCase();
    
    if (searchTerm === '') {
        displayGames(gamesData);
    } else {
        const searched = gamesData.filter(game => 
            game.name.toLowerCase().includes(searchTerm) ||
            game.description.toLowerCase().includes(searchTerm)
        );
        displayGames(searched);
    }
}

// Category click events
categoryButtons.forEach(button => {
    button.addEventListener('click', function() {
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        this.classList.add('active');
        filterGames(this.dataset.category);
    });
});

// Search events
searchBtn.addEventListener('click', searchGames);
searchInput.addEventListener('keyup', function(e) {
    if (e.key === 'Enter') searchGames();
});

// Load games when page opens
window.onload = () => displayGames(gamesData);