import pool from "@/lib/database";

// Get all recipes from Neon
export async function getAllRecipes() {
  const result = await pool.query(
    "SELECT * FROM recipes ORDER BY id ASC"
  );

  return result.rows;
}

// Add a recipe to the Neon db
export async function addRecipe(title, ingredients, source_url) {
  const result = await pool.query(
    `INSERT INTO recipes (title, ingredients, source_url)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [title, ingredients, source_url || null]
  );

  return result.rows[0];
}

// Update a existing recipe in the database by locating with id
export async function updateRecipe(id, title, ingredients, source_url) {
  const result = await pool.query(
    `UPDATE recipes
     SET title = $1, ingredients = $2, source_url = $3
     WHERE id = $4
     RETURNING *`,
    [title, ingredients, source_url || null, id]
  );

  return result.rows[0];
}

// Delete a recipe in Neon by locating with id then deleting it
export async function deleteRecipe(id) {
  const result = await pool.query(
    "DELETE FROM recipes WHERE id = $1 RETURNING *",
    [id]
  );

  return result.rows[0];
}
