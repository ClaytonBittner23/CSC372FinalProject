import RecipeForm from "@/components/RecipeForm";
import pool from "@/lib/database";
import RecipeCard from "@/components/RecipeCard";
import AuthControls from "@/components/AuthControls";

export default async function Home() {
  // Retrieve recipes from PostgreSQL
  const result = await pool.query(
    "SELECT * FROM recipes ORDER BY id ASC"
  );

  const recipes = result.rows;

  return (
    <main className="main-container">

      {/* Navigation bar */}

      <header className="navbar">
        <h1>Cook Book</h1>

        <AuthControls />
      </header>

      <div className="content-container">

        {/* Recipe collection */}
        <section className="recipe-section">
          <h2>Recipes</h2>

          <div className="recipe-grid">

            {recipes.map((recipe) => (
  <RecipeCard key={recipe.id} recipe={recipe} />
))}

            {recipes.length === 0 && (
              <p>No recipes have been added yet.</p>
            )}

          </div>
        </section>

        {/* Add recipe form */}
        <RecipeForm />

      </div>

    </main>
  );
}
