"use client";
//importing the router and states
import { useRouter } from "next/navigation";
import { useState } from "react";

//The whole function for the RecipeForm sidebar
export default function RecipeForm() {
  //its gonna use the router
  const router = useRouter();

  //have a message state for when we need to relay information
  const [message, setMessage] = useState("");

  //handleSubmit function
  async function handleSubmit(event) {
    //preventing the defualt of the browser
    event.preventDefault();
    //collects the data entered into the form
    const formData = new FormData(event.target);

    //creating a item using the entered data of the form
    const recipe = {
      title: formData.get("title"),
      ingredients: formData.get("ingredients"),
      source_url: formData.get("source_url"),
    };

    //Once it makes a recipe item, it will try to use POST endpoint to add it to the Neon database
    try {
      const response = await fetch("/api/recipes", {
        method: "POST",
        headers: {"Content-Type": "application/json",},
        body: JSON.stringify(recipe),
      });

      //If it fails, say so
      if (!response.ok) {
        throw new Error("Failed to add recipe");
      }

      //otherwise, clear the form and say you added it
      event.target.reset();
      setMessage("Recipe added successfully!");

      //refresh the page so the new one shows
      router.refresh();

      //if anything went awry, say so
    } catch (error) {
      console.error(error);
      setMessage("Something went wrong. Please try again.");
    }
  }

  //what the RecipeForm is actually displaying
  return (
    //This is a aside
    <aside className="add-recipe-section">

      <h2>Add a Recipe</h2>

      {/*This form will ask for a title, ingredents, and a link to the full recipe, and then spit out any message if there is one at the bottom*/}
      <form className="recipe-form" onSubmit={handleSubmit}>

        <label htmlFor="recipe-name">Recipe Name:</label>
        <input type="text" id="recipe-name" name="title" placeholder="Enter recipe name" required/>

        <label htmlFor="ingredients">Ingredients:</label>
        <textarea id="ingredients" name="ingredients" placeholder="Enter each ingredient on a new line" rows="8" required/>

        <label htmlFor="recipe-link">Link to Full Recipe:</label>
        <input type="url" id="recipe-link" name="source_url" placeholder="https://youtube.com"/>

        <button type="submit">Add</button>

        {message && <p>{message}</p>}

      </form>

    </aside>
  );
}
