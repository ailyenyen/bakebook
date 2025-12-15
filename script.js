// Favorites Management Functions
function getFavorites() {
    const favorites = localStorage.getItem('bakebookFavorites');
    return favorites ? JSON.parse(favorites) : [];
}

function addToFavorites(recipeId) {
    const favorites = getFavorites();
    if (!favorites.includes(recipeId)) {
        favorites.push(recipeId);
        localStorage.setItem('bakebookFavorites', JSON.stringify(favorites));
    }
}

function removeFromFavorites(recipeId) {
    const favorites = getFavorites();
    const updated = favorites.filter(id => id !== recipeId);
    localStorage.setItem('bakebookFavorites', JSON.stringify(updated));
}

function toggleFavorite(event, recipeId) {
    event.stopPropagation();
    const favorites = getFavorites();
    const btn = event.target;
    
    if (favorites.includes(recipeId)) {
        removeFromFavorites(recipeId);
        btn.classList.remove('favorited');
    } else {
        addToFavorites(recipeId);
        btn.classList.add('favorited');
    }
}

// Sample Recipe Data
const recipes = [
    {
        id: 1,
        name: "Chocolate Chip Banana Bread",
        type: "bread",
        difficulty: "easy",
        dietary: "",
        rating: 4.8,
        reviews: 234,
        image: "assets/R1%20-%20Chocolate%20Chip%20Banana%20Bread.png",
        description: "Moist and delicious banana bread loaded with chocolate chips. Perfect for breakfast or dessert.",
        ingredients: [
            "3 ripe bananas, mashed",
            "1/2 cup butter, softened",
            "1 1/2 cups sugar",
            "2 eggs",
            "1 3/4 cups flour",
            "1 tsp baking soda",
            "1/4 tsp salt",
            "1 cup chocolate chips"
        ],
        steps: [
            "Preheat oven to 350°F",
            "Mix butter and sugar until creamy",
            "Add eggs one at a time",
            "Stir in mashed bananas",
            "Fold in dry ingredients",
            "Add chocolate chips",
            "Pour into greased loaf pan",
            "Bake for 60-65 minutes"
        ]
    },
    {
        id: 2,
        name: "Gluten-free Cinnamon Rolls",
        type: "pastries",
        difficulty: "medium",
        dietary: "gluten-free",
        rating: 4.6,
        reviews: 189,
        image: "assets/R2%20-%20Gluten-free%20Cinnamon%20Rolls.png",
        description: "Soft and fluffy cinnamon rolls made with gluten-free flour blend.",
        ingredients: [
            "2 cups gluten-free flour",
            "1 cup milk, warmed",
            "3 tbsp sugar",
            "3 tbsp butter",
            "1 egg",
            "1 tbsp cinnamon",
            "Cream cheese frosting"
        ],
        steps: [
            "Mix wet and dry ingredients",
            "Knead into smooth dough",
            "Let rise for 1 hour",
            "Roll out and spread cinnamon filling",
            "Cut into rolls",
            "Bake at 375°F for 25 minutes",
            "Top with cream cheese frosting"
        ]
    },
    {
        id: 3,
        name: "Peanut Butter Chocolate Tarts",
        type: "cakes",
        difficulty: "medium",
        dietary: "",
        rating: 4.9,
        reviews: 312,
        image: "assets/R3%20-%20Peanut%20Butter%20Chocolate%20Tarts.png",
        description: "Rich chocolate and peanut butter tarts with a buttery crust.",
        ingredients: [
            "2 cups flour",
            "1/2 cup peanut butter",
            "1/2 cup dark chocolate",
            "1 cup butter",
            "3/4 cup sugar",
            "2 eggs"
        ],
        steps: [
            "Make tart shells",
            "Prepare filling",
            "Bake at 350°F",
            "Cool completely",
            "Top with chocolate"
        ]
    },
    {
        id: 4,
        name: "Peanut Butter Chocolate Tarts",
        type: "cookies",
        difficulty: "easy",
        dietary: "",
        rating: 4.7,
        reviews: 428,
        image: "assets/R4%20-%20Peanut%20Butter%20Chocolate%20Tarts.png",
        description: "Crispy chocolate cookies with a delightful crunch.",
        ingredients: [
            "2 cups flour",
            "1 cup chocolate chips",
            "1/2 cup sugar",
            "1/2 cup brown sugar",
            "1/2 cup butter",
            "1 egg",
            "1 tsp vanilla"
        ],
        steps: [
            "Cream butter and sugars",
            "Add egg and vanilla",
            "Mix in flour",
            "Fold in chocolate chips",
            "Scoop onto baking sheet",
            "Bake at 375°F for 12-14 minutes"
        ]
    },
    {
        id: 5,
        name: "Triple Chocolate Fudgy Brownies",
        type: "desserts",
        difficulty: "easy",
        dietary: "",
        rating: 4.9,
        reviews: 567,
        image: "assets/R5%20-%20Tripple%20Chocolate%20Fudgy%20Brownies.png",
        description: "Decadent triple chocolate brownies that are fudgy, rich, and irresistible.",
        ingredients: [
            "1 cup butter",
            "8 oz dark chocolate, chopped",
            "4 oz milk chocolate, chopped",
            "2 cups sugar",
            "4 eggs",
            "2 tsp vanilla extract",
            "1 1/2 cups flour",
            "3/4 cup cocoa powder",
            "1/2 tsp salt",
            "1 cup chocolate chips"
        ],
        steps: [
            "Preheat oven to 350°F",
            "Melt butter and chocolates together",
            "Mix sugar and eggs until fluffy",
            "Combine chocolate mixture with egg mixture",
            "Fold in flour, cocoa, and salt",
            "Stir in chocolate chips",
            "Pour into greased 9x13 pan",
            "Bake for 30-35 minutes",
            "Cool before serving"
        ]
    },
    {
        id: 6,
        name: "Black Forest Cake",
        type: "cakes",
        difficulty: "hard",
        dietary: "",
        rating: 4.8,
        reviews: 234,
        image: "assets/R6%20-%20Black%20Forest%20Cake.png",
        description: "Classic Black Forest cake with chocolate, cherries, and whipped cream layers.",
        ingredients: [
            "2 cups flour",
            "1 1/2 cups cocoa powder",
            "2 cups sugar",
            "4 eggs",
            "1 cup strong coffee",
            "1/2 cup oil",
            "1 can cherries, pitted",
            "Whipped cream",
            "Chocolate shavings"
        ],
        steps: [
            "Prepare chocolate cake batter",
            "Bake two 8-inch round cakes",
            "Cool completely",
            "Prepare cherry filling with juice reduction",
            "Layer cakes with cherries and cream",
            "Frost with whipped cream",
            "Decorate with chocolate shavings and cherries",
            "Chill for at least 2 hours before serving"
        ]
    },
    {
        id: 7,
        name: "Pumpkin Cheesecake",
        type: "desserts",
        difficulty: "medium",
        dietary: "",
        rating: 4.7,
        reviews: 189,
        image: "assets/R7%20-%20Pumpkin%20Cheesecake.png",
        description: "Creamy pumpkin cheesecake with warm autumn spices and a graham cracker crust.",
        ingredients: [
            "2 cups graham cracker crumbs",
            "1/2 cup melted butter",
            "32 oz cream cheese, softened",
            "1 1/4 cups sugar",
            "1 cup pumpkin puree",
            "3 eggs",
            "1/4 cup flour",
            "1 tsp vanilla",
            "2 tsp pumpkin pie spice",
            "1/2 tsp salt"
        ],
        steps: [
            "Mix graham crumbs with melted butter",
            "Press into 9-inch springform pan",
            "Bake crust at 325°F for 10 minutes",
            "Beat cream cheese and sugar",
            "Add pumpkin puree and spices",
            "Add eggs one at a time",
            "Fold in flour",
            "Pour over crust",
            "Bake at 325°F for 55-60 minutes",
            "Cool slowly in oven"
        ]
    },
    {
        id: 8,
        name: "Apple Pie à la Mode",
        type: "desserts",
        difficulty: "medium",
        dietary: "",
        rating: 4.8,
        reviews: 412,
        image: "assets/R8%20-%20Apple%20Pie%20Alamode.png",
        description: "Classic apple pie with a flaky crust, warm spices, and served with vanilla ice cream.",
        ingredients: [
            "2 cups flour",
            "1 cup cold butter",
            "1/2 cup water",
            "8 cups sliced apples",
            "3/4 cup sugar",
            "1/4 cup brown sugar",
            "2 tbsp flour",
            "1 tsp cinnamon",
            "1/4 tsp nutmeg",
            "2 tbsp lemon juice",
            "Vanilla ice cream"
        ],
        steps: [
            "Make pie crust from flour, butter, water",
            "Chill dough for 30 minutes",
            "Roll out and line pie pan",
            "Mix apples with sugars, spices, and lemon juice",
            "Pour into crust",
            "Cover with top crust",
            "Bake at 375°F for 45-50 minutes",
            "Cool before slicing",
            "Serve with vanilla ice cream"
        ]
    }
];

// Sample Creator Data
const creators = [
    {
        id: 1,
        name: "Jenna Smith",
        handle: "@buttermilkbakery",
        image: "assets/C1%20-%20Jenna%20Smith.png",
        recipes: 24,
        followers: 3421
    },
    {
        id: 2,
        name: "Sarah Peterson",
        handle: "@bromabakery",
        image: "assets/C2%20-%20Sarah%20Peterson.png",
        recipes: 18,
        followers: 2891
    },
    {
        id: 3,
        name: "Tessa Arias",
        handle: "@handletheheat",
        image: "assets/C3%20-%20Tessa%20Arias.png",
        recipes: 31,
        followers: 4156
    }
];

// Substitutions Library
const substitutions = {
    "buttermilk": ["milk + vinegar", "milk + lemon juice", "yogurt"],
    "milk": ["almond milk", "oat milk", "coconut milk"],
    "butter": ["coconut oil", "vegetable oil", "applesauce"],
    "egg": ["flax seed + water", "chia seed + water", "banana"],
    "sugar": ["honey", "maple syrup", "agave"],
    "chocolate": ["cocoa powder + butter", "carob powder"],
    "flour": ["almond flour", "coconut flour", "oat flour"]
};

// Unit Conversion Data
const conversions = {
    cups_to_grams: {
        flour: 125,
        sugar: 200,
        butter: 240,
        cocoa: 125,
        chocolate_chips: 175
    },
    temperature: {
        celsius_to_fahrenheit: (c) => (c * 9/5) + 32,
        fahrenheit_to_celsius: (f) => (f - 32) * 5/9
    }
};

// DOM Elements
const recipeGrid = document.getElementById('recipeGrid');
const creatorsGrid = document.getElementById('creatorsGrid');
const recipeModal = document.getElementById('recipeModal');
const closeModal = document.querySelector('.close');
const difficultyFilter = document.getElementById('difficultyFilter');
const typeFilter = document.getElementById('typeFilter');
const dietaryFilter = document.getElementById('dietaryFilter');
const searchModal = document.getElementById('searchModal');
const closeSearchBtn = document.querySelector('.close-search');
const navSearchInput = document.getElementById('navSearchInput');
const searchResults = document.getElementById('searchResults');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderRecipes(recipes.slice(0, 4));
    renderCreators(creators);
    setupEventListeners();
});

// Render Recipes
function renderRecipes(recipesToRender) {
    recipeGrid.innerHTML = '';
    
    if (recipesToRender.length === 0) {
        recipeGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem;">No recipes found. Try adjusting your filters.</p>';
        return;
    }
    
    recipesToRender.forEach(recipe => {
        const card = document.createElement('div');
        card.className = 'recipe-card';
        const isFavorited = getFavorites().includes(recipe.id);
        card.innerHTML = `
            <img src="${recipe.image}" alt="${recipe.name}" class="recipe-card-img">
            <button class="favorite-btn ${isFavorited ? 'favorited' : ''}" onclick="toggleFavorite(event, ${recipe.id})" title="${isFavorited ? 'Remove from favorites' : 'Add to favorites'}">
                ♥
            </button>
            <div class="recipe-card-content">
                <h3 class="recipe-card-title">${recipe.name}</h3>
                
                <div class="recipe-card-rating">
                    <span class="stars">★★★★★</span>
                    <span>${recipe.rating} (${recipe.reviews})</span>
                </div>
            </div>
        `;
        card.addEventListener('click', (e) => {
            if (e.target.classList.contains('favorite-btn')) return;
            openRecipeModal(recipe);
        });
        recipeGrid.appendChild(card);
    });
}

// Render Creators
function renderCreators(creatorsToRender) {
    creatorsGrid.innerHTML = '';
    
    creatorsToRender.forEach(creator => {
        const card = document.createElement('div');
        card.className = 'creator-card';
        card.innerHTML = `
            <img src="${creator.image}" alt="${creator.name}" class="creator-img">
            <h3 class="creator-name">${creator.name}</h3>
            <p class="creator-handle">${creator.handle}</p>
            <p class="creator-recipes">${creator.recipes} recipes • ${creator.followers.toLocaleString()} followers</p>
        `;
        card.addEventListener('click', () => openCreatorModal(creator));
        creatorsGrid.appendChild(card);
    });
}

// Open Recipe Modal
function openRecipeModal(recipe) {
    document.getElementById('modalRecipeName').textContent = recipe.name;
    document.getElementById('modalRecipeDesc').textContent = recipe.description;
    document.getElementById('modalRecipeFullDesc').textContent = recipe.description;
    document.getElementById('modalRecipeImg').src = recipe.image;
    
    // Populate ingredients
    const ingredientsList = document.getElementById('ingredientsList');
    ingredientsList.innerHTML = recipe.ingredients.map(ing => `<li>${ing}</li>`).join('');
    
    // Populate steps
    const stepsList = document.getElementById('stepsList');
    stepsList.innerHTML = recipe.steps.map(step => `<li>${step}</li>`).join('');
    
    // Populate reviews
    const reviewsList = document.getElementById('reviewsList');
    const sampleReviews = [
        { name: "Emma Johnson", rating: 5, comment: "Absolutely delicious! Easy to follow recipe." },
        { name: "Michael Chen", rating: 5, comment: "My family loved it. Will definitely make again." },
        { name: "Sarah Williams", rating: 4, comment: "Great recipe! Took a bit longer than expected." },
        { name: "David Brown", rating: 5, comment: "Perfect for beginners. Very detailed instructions." }
    ];
    reviewsList.innerHTML = sampleReviews.map(review => `
        <div style="padding: 1rem; background-color: var(--cream); border-radius: 8px; border-left: 4px solid #8C1007;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                <p style="font-weight: 500; color: #333;">${review.name}</p>
                <span style="color: #8C1007;">★★★★★</span>
            </div>
            <p style="color: #666; font-size: 0.9rem;">${review.comment}</p>
        </div>
    `).join('');
    
    // Setup conversion tool
    const conversionDiv = document.getElementById('conversion');
    conversionDiv.innerHTML = `
        <div>
            <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Convert Temperature:</label>
            <div style="display: flex; gap: 0.5rem;">
                <input type="number" id="tempInput" placeholder="°C" style="flex: 1; padding: 0.5rem;">
                <button onclick="convertTemp()" class="btn-tool">Convert to °F</button>
            </div>
            <p id="tempResult" style="margin-top: 0.5rem; color: #333;"></p>
        </div>
        <div style="margin-top: 1rem;">
            <p style="font-weight: 500; margin-bottom: 0.5rem;">Common Conversions:</p>
            <p style="font-size: 0.9rem;">1 cup flour = 125g</p>
            <p style="font-size: 0.9rem;">1 cup sugar = 200g</p>
            <p style="font-size: 0.9rem;">1 cup butter = 240g</p>
        </div>
    `;
    
    // Setup scaling tool
    const scalingDiv = document.getElementById('scaling');
    scalingDiv.innerHTML = `
        <div style="display: flex; gap: 0.5rem; margin-bottom: 1rem;">
            <button onclick="scaleRecipe(0.5)" class="btn-tool">Halve</button>
            <button onclick="scaleRecipe(1)" class="btn-tool">Original</button>
            <button onclick="scaleRecipe(2)" class="btn-tool">Double</button>
        </div>
        <div>
            <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Custom Servings:</label>
            <div style="display: flex; gap: 0.5rem;">
                <input type="number" id="servings" placeholder="Enter servings" min="1" style="flex: 1; padding: 0.5rem;">
                <button onclick="customScale()" class="btn-tool">Scale</button>
            </div>
        </div>
    `;
    
    // Setup cost tool
    const costDiv = document.getElementById('cost');
    costDiv.innerHTML = `
        <p style="margin-bottom: 1rem;">Enter estimated costs for ingredients:</p>
        <div id="costInputs" style="display: grid; gap: 0.75rem; margin-bottom: 1rem;"></div>
        <button onclick="calculateCost()" class="btn-tool">Calculate Total Cost</button>
        <div id="costResult" style="margin-top: 1rem; padding: 1rem; background-color: white; border-radius: 5px; display: none;">
            <p id="totalCost" style="font-weight: 500; color: #8C1007;"></p>
            <p id="costPerServing" style="font-size: 0.9rem; color: #666;"></p>
        </div>
    `;
    
    // Create ingredient cost inputs
    const costInputs = document.getElementById('costInputs');
    recipe.ingredients.forEach((ingredient, index) => {
        const label = ingredient.split(',')[0] || ingredient;
        costInputs.innerHTML += `<input type="number" placeholder="Cost for ${label}" data-index="${index}" step="0.01" min="0" style="padding: 0.5rem; border: 1px solid #ddd; border-radius: 5px;">`;
    });
    
    // Setup tab functionality
    setupTabFunctionality();
    
    recipeModal.style.display = 'block';
}

// Open Creator Modal
function openCreatorModal(creator) {
    const creatorModal = document.getElementById('creatorModal');
    document.getElementById('modalCreatorName').textContent = creator.name;
    document.getElementById('modalCreatorHandle').textContent = creator.handle;
    document.getElementById('modalCreatorImg').src = creator.image;
    document.getElementById('creatorRecipeCount').textContent = creator.recipes;
    document.getElementById('creatorFollowerCount').textContent = creator.followers.toLocaleString();
    
    // Show some sample recipes from this creator
    const creatorRecipesDiv = document.getElementById('creatorRecipes');
    const creatorRecipes = recipes.slice(0, Math.min(3, recipes.length));
    creatorRecipesDiv.innerHTML = creatorRecipes.map(recipe => `
        <div style="padding: 1rem; background-color: var(--cream); border-radius: 8px; margin-bottom: 1rem; cursor: pointer;" onclick="openRecipeModal(JSON.parse('${JSON.stringify(recipe).replace(/'/g, "\\'")}'))">
            <p style="font-weight: 500; color: #8C1007;">${recipe.name}</p>
            <p style="font-size: 0.85rem; color: #666;">${recipe.difficulty}</p>
        </div>
    `).join('');
    
    creatorModal.style.display = 'block';
    
    // Handle close button
    const closeCreatorBtn = document.querySelector('.close-creator');
    closeCreatorBtn.onclick = () => {
        creatorModal.style.display = 'none';
    };
}

// Close Modal
closeModal.onclick = () => {
    recipeModal.style.display = 'none';
};

window.onclick = (event) => {
    if (event.target === recipeModal) {
        recipeModal.style.display = 'none';
    }
};

// Setup Tab Functionality
function setupTabFunctionality() {
    // Main tabs
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabName = btn.getAttribute('data-tab');
            
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            btn.classList.add('active');
            document.getElementById(tabName).classList.add('active');
        });
    });
    
    // Tool tabs
    const toolTabBtns = document.querySelectorAll('.tool-tab-btn');
    const toolTabContents = document.querySelectorAll('.tool-tab-content');
    
    toolTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const toolName = btn.getAttribute('data-tool');
            
            toolTabBtns.forEach(b => b.classList.remove('active'));
            toolTabContents.forEach(content => content.classList.remove('active'));
            
            btn.classList.add('active');
            document.getElementById(toolName).classList.add('active');
        });
    });
}

// Filter Functions
function setupEventListeners() {
    difficultyFilter.addEventListener('change', applyFilters);
    typeFilter.addEventListener('change', applyFilters);
    dietaryFilter.addEventListener('change', applyFilters);
}

function applyFilters() {
    const difficulty = difficultyFilter.value;
    const type = typeFilter.value;
    const dietary = dietaryFilter.value;
    
    const filtered = recipes.filter(recipe => {
        const matchesDifficulty = !difficulty || recipe.difficulty === difficulty;
        const matchesType = !type || recipe.type === type;
        const matchesDietary = !dietary || recipe.dietary === dietary;
        
        return matchesDifficulty && matchesType && matchesDietary;
    });
    
    renderRecipes(filtered);
}

// Unit Conversion Tool
function showUnitConversion(recipe) {
    const conversionHTML = `
        <div style="background-color: #FFF7E1; padding: 1.5rem; border-radius: 10px; margin-top: 1rem;">
            <h4 style="color: #8C1007; margin-bottom: 1rem;">Unit Conversion Tool</h4>
            <div style="display: grid; gap: 1rem;">
                <div>
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Convert Temperature:</label>
                    <div style="display: flex; gap: 0.5rem;">
                        <input type="number" id="tempInput" placeholder="°C" style="flex: 1; padding: 0.5rem;">
                        <button onclick="convertTemp()" class="btn-tool">Convert to °F</button>
                    </div>
                    <p id="tempResult" style="margin-top: 0.5rem; color: #333;"></p>
                </div>
                <div>
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Common Conversions:</label>
                    <p style="font-size: 0.85rem; color: #666;">1 cup flour = 125g</p>
                    <p style="font-size: 0.85rem; color: #666;">1 cup sugar = 200g</p>
                    <p style="font-size: 0.85rem; color: #666;">1 cup butter = 240g</p>
                </div>
            </div>
        </div>
    `;
    
    const modalInfo = document.querySelector('.modal-info');
    let existingTool = modalInfo.querySelector('.conversion-tool');
    if (existingTool) existingTool.remove();
    
    const toolDiv = document.createElement('div');
    toolDiv.className = 'conversion-tool';
    toolDiv.innerHTML = conversionHTML;
    modalInfo.appendChild(toolDiv);
}

// Scaling Tool
function showScalingTool(recipe) {
    const scalingHTML = `
        <div style="background-color: #FFF7E1; padding: 1.5rem; border-radius: 10px; margin-top: 1rem;">
            <h4 style="color: #8C1007; margin-bottom: 1rem;">Scale Recipe</h4>
            <div style="display: flex; gap: 0.5rem; margin-bottom: 1rem;">
                <button onclick="scaleRecipe(0.5)" class="btn-tool">Halve</button>
                <button onclick="scaleRecipe(1)" class="btn-tool">Original</button>
                <button onclick="scaleRecipe(2)" class="btn-tool">Double</button>
            </div>
            <div>
                <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Custom Servings:</label>
                <div style="display: flex; gap: 0.5rem;">
                    <input type="number" id="servings" placeholder="Enter servings" min="1" style="flex: 1; padding: 0.5rem;">
                    <button onclick="customScale()" class="btn-tool">Scale</button>
                </div>
            </div>
            <div id="scaledIngredients" style="margin-top: 1rem; font-size: 0.9rem;"></div>
        </div>
    `;
    
    const modalInfo = document.querySelector('.modal-info');
    let existingTool = modalInfo.querySelector('.scaling-tool');
    if (existingTool) existingTool.remove();
    
    const toolDiv = document.createElement('div');
    toolDiv.className = 'scaling-tool';
    toolDiv.innerHTML = scalingHTML;
    modalInfo.appendChild(toolDiv);
}

// Cost Estimator Tool
function showCostEstimator(recipe) {
    const costHTML = `
        <div style="background-color: #FFF7E1; padding: 1.5rem; border-radius: 10px; margin-top: 1rem;">
            <h4 style="color: #8C1007; margin-bottom: 1rem;">Cost Estimator</h4>
            <p style="font-size: 0.9rem; margin-bottom: 1rem;">Enter estimated costs for ingredients:</p>
            <div id="costInputs" style="display: grid; gap: 0.75rem; margin-bottom: 1rem; font-size: 0.85rem;"></div>
            <button onclick="calculateCost()" class="btn-tool">Calculate Total Cost</button>
            <div id="costResult" style="margin-top: 1rem; padding: 1rem; background-color: white; border-radius: 5px; display: none;">
                <p id="totalCost" style="font-weight: 500; color: #8C1007;"></p>
                <p id="costPerServing" style="font-size: 0.85rem; color: #666;"></p>
            </div>
        </div>
    `;
    
    const modalInfo = document.querySelector('.modal-info');
    let existingTool = modalInfo.querySelector('.cost-tool');
    if (existingTool) existingTool.remove();
    
    const toolDiv = document.createElement('div');
    toolDiv.className = 'cost-tool';
    toolDiv.innerHTML = costHTML;
    modalInfo.appendChild(toolDiv);
    
    // Create input fields for each ingredient
    const costInputs = document.getElementById('costInputs');
    recipe.ingredients.forEach((ingredient, index) => {
        const label = ingredient.split(',')[0] || ingredient;
        costInputs.innerHTML += `<input type="number" placeholder="Cost for ${label}" data-index="${index}" step="0.01" min="0" style="padding: 0.5rem;">`;
    });
}

// Tool Functions
function convertTemp() {
    const input = document.getElementById('tempInput').value;
    if (input) {
        const fahrenheit = conversions.temperature.celsius_to_fahrenheit(parseFloat(input));
        document.getElementById('tempResult').textContent = `${input}°C = ${fahrenheit.toFixed(1)}°F`;
    }
}

function scaleRecipe(factor) {
    alert(`Recipe scaled by ${factor}x! All ingredients have been adjusted.`);
}

function customScale() {
    const servings = document.getElementById('servings').value;
    if (servings) {
        alert(`Recipe scaled to ${servings} servings!`);
    }
}

function calculateCost() {
    let total = 0;
    document.querySelectorAll('#costInputs input').forEach(input => {
        const value = parseFloat(input.value) || 0;
        total += value;
    });
    
    document.getElementById('costResult').style.display = 'block';
    document.getElementById('totalCost').textContent = `Total Cost: $${total.toFixed(2)}`;
    document.getElementById('costPerServing').textContent = `Cost Per Serving: $${(total / 4).toFixed(2)}`;
}

// Navigation - Search Button Opens Modal
document.getElementById('searchBtn').addEventListener('click', () => {
    searchModal.style.display = 'block';
    navSearchInput.focus();
});

// Search Modal Close
closeSearchBtn.addEventListener('click', () => {
    searchModal.style.display = 'none';
});

// Search Modal Input Functionality
navSearchInput.addEventListener('input', () => {
    const search = navSearchInput.value.toLowerCase();
    
    // Search in both recipes and creators
    const recipeResults = recipes.filter(recipe => 
        recipe.name.toLowerCase().includes(search)
    );
    
    const creatorResults = creators.filter(creator =>
        creator.name.toLowerCase().includes(search) ||
        creator.handle.toLowerCase().includes(search)
    );

    if (!search) {
        searchResults.innerHTML = '';
        return;
    }

    let html = '';

    if (recipeResults.length === 0 && creatorResults.length === 0) {
        searchResults.innerHTML = '<p style="text-align: center; color: #666;">No recipes or creators found.</p>';
        return;
    }

    if (recipeResults.length > 0) {
        html += '<p style="font-weight: 600; color: #8C1007; margin-bottom: 1rem;">Recipes</p>';
        html += recipeResults.map(recipe => `
            <div style="padding: 1rem; background-color: var(--cream); border-radius: 8px; margin-bottom: 0.75rem; cursor: pointer;" onclick="openRecipeModal(JSON.parse('${JSON.stringify(recipe).replace(/'/g, "\\'")}'))">
                <p style="font-weight: 500; color: #8C1007;">${recipe.name}</p>
                <p style="font-size: 0.85rem; color: #666;">${recipe.difficulty} • ${recipe.type}</p>
            </div>
        `).join('');
    }

    if (creatorResults.length > 0) {
        html += '<p style="font-weight: 600; color: #8C1007; margin: 1.5rem 0 1rem 0;">Creators</p>';
        html += creatorResults.map(creator => `
            <div style="padding: 1rem; background-color: var(--cream); border-radius: 8px; margin-bottom: 0.75rem; cursor: pointer;" onclick="openCreatorModal(JSON.parse('${JSON.stringify(creator).replace(/'/g, "\\'")}'))">
                <p style="font-weight: 500; color: #8C1007;">${creator.name}</p>
                <p style="font-size: 0.85rem; color: #666;">${creator.handle}</p>
            </div>
        `).join('');
    }

    searchResults.innerHTML = html;
});

window.addEventListener('click', (event) => {
    if (event.target === searchModal) {
        searchModal.style.display = 'none';
    }
});

document.getElementById('favoriteBtn').addEventListener('click', () => {
    window.location.href = 'favorites.html';
});

document.getElementById('accountBtn').addEventListener('click', () => {
    window.location.href = 'profile.html';
});

// Button Navigation
document.getElementById('discoverBtn').addEventListener('click', () => {
    document.getElementById('recipes').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('joinUsBtn').addEventListener('click', () => {
    document.getElementById('authModal').style.display = 'block';
});

document.getElementById('exploreMoreBtn').addEventListener('click', () => {
    window.location.href = 'recipes.html';
});

document.getElementById('discoverMoreCreatorsBtn').addEventListener('click', () => {
    window.location.href = 'creators.html';
});

// Auth Modal Functionality
const authModal = document.getElementById('authModal');
const closeAuthBtn = document.querySelector('.close-auth');

closeAuthBtn.addEventListener('click', () => {
    authModal.style.display = 'none';
});

window.addEventListener('click', (event) => {
    if (event.target === authModal) {
        authModal.style.display = 'none';
    }
});

// Auth Modal Tab Switching
document.querySelectorAll('[data-auth-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
        const tabName = btn.getAttribute('data-auth-tab');
        
        // Hide all auth tabs
        document.querySelectorAll('.auth-tab-content').forEach(tab => {
            tab.style.display = 'none';
        });
        
        // Remove active class from all buttons
        document.querySelectorAll('[data-auth-tab]').forEach(b => {
            b.classList.remove('active');
        });
        
        // Show selected tab
        document.getElementById(tabName + '-tab').style.display = 'block';
        btn.classList.add('active');
    });
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
