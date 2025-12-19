var foods = [
    {
        average: 4.7,
        quantity: 267,
        prepTime: 15,
        cookTime: 60,
        servings: 4,
        difficultyBadge: 'Intermediate',
        categoryBadge: 'French',
        recipeName: 'French Onion Soup',
        recipeDescription: 'Rich beef broth with caramelized onions and melted cheese',
        ingredient1: '2 large onions, thinly sliced',
        ingredient2: '3 tablespoons butter ',
        ingredient3: '1 liter beef broth ',
        ingredient4: '1/2 cup white wine',
        ingredient5: '2 bay leaves',
        ingredient6: 'Fresh thyme',
        ingredient7: 'Baguette slices',
        ingredient8: '200g Gruyère cheese, grated',
        num1: 1,
        num2: 2,
        num3: 3,
        num4: 4,
        num5: 5,
        num6: 6,
        num7: 7,
        num8: 8,
        img: 'images/onion soup.jpg',
    },
    {
        average: 4.9,
        quantity: 288,
        prepTime: 20,
        cookTime: 50,
        servings: 3,
        difficultyBadge: 'Easy',
        categoryBadge: 'Mexican',
        recipeName: 'Beef Tacos',
        recipeDescription: 'Flavorful Mexican tacos with seasoned ground beef',
        ingredient1: '500g ground beef',
        ingredient2: '8 taco shells',
        ingredient3: '1 onion, diced',
        ingredient4: '2 tablespoons taco seasoning',
        ingredient5: 'Shredded lettuce',
        ingredient6: 'Diced tomatoes',
        ingredient7: 'Shredded cheddar cheese',
        num1: 1,
        num2: 2,
        num3: 3,
        num4: 4,
        num5: 5,
        num6: 6,
        num7: 7,
        num8: 8,
        img: 'images/taaco.jpg',
    },
    {
        average: 4.7,
        quantity: 267,
        prepTime: 15,
        cookTime: 10,
        servings: 2,
        difficultyBadge: 'Easy',
        categoryBadge: 'Italian',
        recipeName: 'Caprese Sandwich',
        recipeDescription: 'Fresh Italian sandwich with mozzarella, tomato, and basil',
        ingredient1: '1 ciabatta bread',
        ingredient2: '200g fresh mozzarella, sliced',
        ingredient3: '2 large tomatoes, sliced',
        ingredient4: 'Fresh basil leaves',
        ingredient5: '3 tablespoons pesto',
        ingredient6: '2 tablespoons balsamic glaze',
        ingredient7: 'Olive oil',
        ingredient8: 'Salt and pepper',
        num1: 1,
        num2: 2,
        num3: 3,
        num4: 4,
        num5: 5,
        num6: 6,
        num7: 7,
        num8: 8,
        img: 'images/Cheese.jpg',
    },
    {
        
        average: 4.9,
        quantity: 257,
        prepTime: 20,
        cookTime: 30,
        servings: 4,
        difficultyBadge: 'Intermediate',
        categoryBadge: 'Asian',
        recipeName: 'Chicken Stir-Fry',
        recipeDescription: 'Quick and healthy stir-fry with colorful vegetables',
        ingredient1: '500g chicken breast, sliced',
        ingredient2: '2 bell peppers, sliced',
        ingredient3: '1 broccoli head, florets',
        ingredient4: '2 carrots, julienned',
        ingredient5: '3 tablespoons soy sauce',
        ingredient6: '2 tablespoons oyster sauce',
        ingredient7: '1 tablespoon sesame oil',
        num1: 1,
        num2: 2,
        num3: 3,
        num4: 4,
        num5: 5,
        num6: 6,
        num7: 7,
        num8: 8,
        img: 'images/chiken.jpg',
    },
    {
        average: 4.5,
        quantity: 250,
        prepTime: 20,
        cookTime: 15,
        servings: 3,
        difficultyBadge: 'Easy',
        categoryBadge: 'Thai',
        recipeName: 'Pad Thai',
        recipeDescription: 'Popular Thai stir-fried noodles with shrimp and peanuts',
        ingredient1: '200g rice noodles',
        ingredient2: '200g shrimp, peeled',
        ingredient3: '2 eggs',
        ingredient4: '3 tablespoons tamarind paste',
        ingredient5: 'Bean sprouts',
        ingredient6: 'Crushed peanuts',
        ingredient7: 'Lime wedges',
        ingredient8: 'Fresh cilantro',
        num1: 1,
        num2: 2,
        num3: 3,
        num4: 4,
        num5: 5,
        num6: 6,
        num7: 7,
        num8: 8,
        img: 'images/nodels.jpg',
    },
    {
        average: 4.9,
        quantity: 300,
        prepTime: 15,
        cookTime: 20,
        servings: 2,
        difficultyBadge: 'Intermediate',
        categoryBadge: 'Seafood',
        recipeName: 'Honey Garlic Salmon',
        recipeDescription: 'Pan-seared salmon with a sweet and savory glaze',
        ingredient1: '2 salmon fillets (6oz each)',
        ingredient2: '3 tablespoons honey',
        ingredient3: '2 tablespoons soy sauce',
        ingredient4: '4 cloves garlic, minced',
        ingredient5: '1 tablespoon olive oil',
        ingredient6: '1 teaspoon fresh ginger, grated',
        ingredient7: 'Sesame seeds for garnish',
        ingredient8: 'Green onions, sliced',
        num1: 1,
        num2: 2,
        num3: 3,
        num4: 4,
        num5: 5,
        num6: 6,
        num7: 7,
        num8: 8,
        img: 'images/salamon.jpg',
    }
];
var currentRecipeIndex = 0;

function updateRecipe(recipeIndex) {
    const recipe = foods[recipeIndex];
    document.getElementById('averageRating').textContent = recipe.average;
    document.getElementById('reviewCount').textContent = `(${recipe.quantity} reviews)`;
    document.getElementById('prepTime').textContent = `${recipe.prepTime} min`;
    document.getElementById('cookTime').textContent = `${recipe.cookTime} min`;
    document.getElementById('servings').textContent = `${recipe.servings} people`;
    const recipeImage = document.getElementById('recipeImage');
    recipeImage.src = recipe.img;
    recipeImage.alt = recipe.recipeName; 
    document.querySelector('.difficultyBadge').textContent = recipe.difficultyBadge;
    document.querySelector('.categoryBadge').textContent = recipe.categoryBadge;
    document.getElementById('recipeName').textContent = recipe.recipeName;
    document.getElementById('recipeDescription').textContent = recipe.recipeDescription;
    const ingredientsList = document.getElementById('ingredients-list');
    ingredientsList.innerHTML = '';
    for (let i = 1; i <= 8; i++) {
        const ingredientKey = `ingredient${i}`;
        const numKey = `num${i}`;
        
        if (recipe[ingredientKey]) {
            const li = document.createElement('li');
            li.className = 'd-flex mb-3';
            li.innerHTML = `
                <div class="ingredient-number me-3">${recipe[numKey]}</div>
                <span>${recipe[ingredientKey]}</span>
            `;
            ingredientsList.appendChild(li);
        }
    }
}

function getRandomRecipe() {
    let newIndex;
    do {
        newIndex = Math.floor(Math.random() * foods.length);
    } while (newIndex === currentRecipeIndex && foods.length > 1);
    
    return newIndex;
}

document.addEventListener('DOMContentLoaded', function() {
    updateRecipe(currentRecipeIndex);
    document.getElementById('try-another-btn').addEventListener('click', function() {
        currentRecipeIndex = getRandomRecipe();
        updateRecipe(currentRecipeIndex);
        this.classList.add('btn-clicked');
        setTimeout(() => {
            this.classList.remove('btn-clicked');
        }, 300);
    });
});
































