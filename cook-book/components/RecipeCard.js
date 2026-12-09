
"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function RecipeCard({ recipe }) {
  const router = useRouter();

  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);

    const updatedRecipe = {
      title: formData.get("title"),
      ingredients: formData.get("ingredients"),
      source_url: formData.get("source_url"),
    };

    try {
      const response = await fetch(`/api/recipes/${recipe.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedRecipe),
      });

      if (!response.ok) {
        throw new Error("Failed to update recipe");
      }

      setEditing(false);
      setMessage("Recipe updated successfully!");
      router.refresh();

    } catch (error) {
      console.error(error);
      setMessage("Failed to update recipe.");
    }
  }

  return (
    <article className="recipe-card">

      {editing ? (
        <>
          <h3>Edit Recipe</h3>

          <form className="recipe-form" onSubmit={handleSubmit}>

            <label>Recipe Name</label>
            <input
              type="text"
              name="title"
              defaultValue={recipe.title}
              required
            />

            <label>Ingredients</label>
            <textarea
              name="ingredients"
              defaultValue={recipe.ingredients}
              rows="6"
              required
            />

            <label>External Link (Optional)</label>
            <input
              type="url"
              name="source_url"
              defaultValue={recipe.source_url || ""}
            />

            <button type="submit">Save Changes</button>

            <button
              type="button"
              onClick={() => setEditing(false)}
            >
              Cancel
            </button>

          </form>
        </>
      ) : (
        <>
          <h3>{recipe.title}</h3>

          <h4>Ingredients</h4>

          <p>{recipe.ingredients}</p>

          {recipe.source_url && (
            <a
              href={recipe.source_url}
              target="_blank"
              rel="noopener noreferrer"
            >
              View Original Recipe
            </a>
          )}

          <div className="recipe-actions">
  <button
    type="button"
    onClick={() => setEditing(true)}
  >
    Edit
  </button>

  <button
    type="button"
    onClick={handleDelete}
  >
    Delete
  </button>
</div>
        </>
      )}

      {message && <p>{message}</p>}

    </article>
  );


async function handleDelete() {
  const confirmed = window.confirm(
    `Are you sure you want to delete ${recipe.title}?`
  );

  if (!confirmed) {
    return;
  }

  try {
    const response = await fetch(`/api/recipes/${recipe.id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Failed to delete recipe");
    }

    router.refresh();

  } catch (error) {
    console.error(error);
    setMessage("Failed to delete recipe.");
  }
}

}


