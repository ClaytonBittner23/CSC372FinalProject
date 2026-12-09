
const recipes = [
  {
    id: 1,
    title: "Chicken Alfredo",
    ingredients: [
      "Chicken breast",
      "Fettuccine pasta",
      "Heavy cream",
      "Parmesan cheese"
    ],
    link: "https://www.allrecipes.com/"
  },
  {
    id: 2,
    title: "Beef Tacos",
    ingredients: [
      "Ground beef",
      "Taco seasoning",
      "Tortillas",
      "Lettuce",
      "Cheese"
    ],
    link: "https://www.allrecipes.com/"
  },
  {
    id: 3,
    title: "Pancakes",
    ingredients: [
      "Flour",
      "Milk",
      "Eggs",
      "Baking powder"
    ],
    link: ""
  },
  {
    id: 4,
    title: "Chocolate Cake",
    ingredients: [
      "Flour",
      "Sugar",
      "Cocoa powder",
      "Eggs",
      "Butter"
    ],
    link: ""
  }
];

export default function Home() {
  return (
    <main className="main-container">

      <header className="navbar">
        <h1>Cook Book</h1>

        <button className="login-button" type="button">
          Login with GitHub
        </button>
      </header>

      <div className="content-container">

        {/* Recipe collection */}
        <section className="recipe-section">
          <h2>Recipes</h2>

          <div className="recipe-grid">

            {recipes.map((recipe) => (
              <article className="recipe-card" key={recipe.id}>

                <h3>{recipe.title}</h3>

                <h4>Ingredients</h4>

                <ul>
                  {recipe.ingredients.map((ingredient, index) => (
                    <li key={index}>{ingredient}</li>
                  ))}
                </ul>

                {recipe.link && (
                  <a
                    href={recipe.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Original Recipe
                  </a>
                )}

              </article>
            ))}

          </div>
        </section>

        {/* Add recipe form */}
        <aside className="add-recipe-section">

          <h2>Add a Recipe</h2>

          <form className="recipe-form">

            <label htmlFor="recipe-name">Recipe Name</label>
            <input
              type="text"
              id="recipe-name"
              placeholder="Enter recipe name"
            />

            <label htmlFor="ingredients">Ingredients</label>
            <textarea
              id="ingredients"
              placeholder="Enter each ingredient on a new line"
              rows="8"
            />

            <label htmlFor="recipe-link">
              External Link (Optional)
            </label>
            <input
              type="url"
              id="recipe-link"
              placeholder="https://..."
            />

            <button type="button">
              Add Recipe
            </button>

          </form>

        </aside>

      </div>

    </main>
  );
}
