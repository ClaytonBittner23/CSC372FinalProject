import RecipeForm from "@/components/RecipeForm";
import pool from "@/lib/database";
import RecipeCard from "@/components/RecipeCard";
import AuthControls from "@/components/AuthControls";
import DailyQuote from "@/components/DailyQuote";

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
        <h1>Clayton's Communal Cookbook</h1>
        {/*Call the DailyQuote component for the quote*/}
        <DailyQuote />

        {/*Call the AuthControls component for the login button*/}
        <AuthControls />
      </header>

      <div className="content-container">
        {/* Recipe collection */}
        <section className="recipe-section">
          <h2>Recipes</h2>

          <div className="recipe-grid">
            {/*Creates a card for each recipe*/}
            {recipes.map((recipe) => (<RecipeCard key={recipe.id} recipe={recipe} />))}

            {/*If there is none in Neon, display no cards and say there is none*/}
            {recipes.length === 0 && (<p>No recipes have been added yet.</p>)}

          </div>
        </section>

        {/* Add recipe form component to the side because it is a aside*/}
        <RecipeForm />

      </div>

    </main>
  );
}
