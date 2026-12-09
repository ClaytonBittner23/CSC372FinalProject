
"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function RecipeForm() {
  const router = useRouter();
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);

    const recipe = {
      title: formData.get("title"),
      ingredients: formData.get("ingredients"),
      source_url: formData.get("source_url"),
    };

    try {
      const response = await fetch("/api/recipes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(recipe),
      });

      if (!response.ok) {
        throw new Error("Failed to add recipe");
      }

      event.target.reset();
      setMessage("Recipe added successfully!");

      router.refresh();

    } catch (error) {
      console.error(error);
      setMessage("Something went wrong. Please try again.");
    }
  }

  return (
    <aside className="add-recipe-section">

      <h2>Add a Recipe</h2>

      <form className="recipe-form" onSubmit={handleSubmit}>

        <label htmlFor="recipe-name">Recipe Name</label>
        <input
          type="text"
          id="recipe-name"
          name="title"
          placeholder="Enter recipe name"
          required
        />

        <label htmlFor="ingredients">Ingredients</label>
        <textarea
          id="ingredients"
          name="ingredients"
          placeholder="Enter each ingredient on a new line"
          rows="8"
          required
        />

        <label htmlFor="recipe-link">
          External Link (Optional)
        </label>
        <input
          type="url"
          id="recipe-link"
          name="source_url"
          placeholder="https://..."
        />

        <button type="submit">
          Add Recipe
        </button>

        {message && <p>{message}</p>}

      </form>

    </aside>
  );
}
