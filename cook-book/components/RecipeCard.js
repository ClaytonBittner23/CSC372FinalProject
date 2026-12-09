"use client";

//Importing React state and router
import { useRouter } from "next/navigation";
import { useState } from "react";

//The overall function for the Recipe Card components
export default function RecipeCard({ recipe }) {
  //Using router for nativation
  const router = useRouter();

  //Editing is for if the card is in the edit form or its base form, defualt to false
  const [editing, setEditing] = useState(false);
  //setMessage is the message that will be spat out if you try to edit or change it
  const [message, setMessage] = useState("");

  //The function for submitting
  async function handleSubmit(event) {

    //preventing the defualt browser submission
    event.preventDefault();

    const formData = new FormData(event.target);

    //the updated recipie is the inputed data
    const updatedRecipe = {
      title: formData.get("title"),
      ingredients: formData.get("ingredients"),
      source_url: formData.get("source_url"),
    };

    //It will try to use a PUT method by locating the id and changing to fit the inputed data
    try {
      const response = await fetch(`/api/recipes/${recipe.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedRecipe),
      });

      //if it doesnt work say so
      if (!response.ok) {
        throw new Error("Failed to update recipe");
      }

      //other wise, change back to basic form, say you updated, and refresh the page
      setEditing(false);
      setMessage("Recipe updated successfully!");
      router.refresh();

      //catch if theres a error
    } catch (error) {
      console.error(error);
      setMessage("Failed to update recipe.");
    }
  }

  //what the component is actually spitting back
  return (
    <article className="recipe-card">

      
      {editing ? (
        //This block if for if the card is in the editing form
        <>
          <h3>Edit Recipe</h3>

          <form className="recipe-form" onSubmit={handleSubmit}>

            <label>Recipe Name</label>
            <input type="text" name="title" defaultValue={recipe.title} required/>

            <label>Ingredients</label>
            <textarea name="ingredients" defaultValue={recipe.ingredients} rows="6" required/>

            <label>External Link (Optional)</label>
            <input type="url" name="source_url" defaultValue={recipe.source_url || ""}/>

            <button type="submit">Save Changes</button>

            <button type="button" onClick={() => setEditing(false)}>Cancel</button>

          </form>
        </>
      ) : (
        //This block is for when the card is in its defualt form
        <>
          <h3>{recipe.title}</h3>

          <h4>Ingredients:</h4>

          <p>{recipe.ingredients.split("\n").join(", ")}</p>

          {recipe.source_url && (
            <a href={recipe.source_url} target="_blank" rel="noopener noreferrer"> View Full Recipe </a>
          )}

          <div className="recipe-actions">
            <button type="button" onClick={() => setEditing(true)}> Edit </button>

            <button type="button" onClick={handleDelete}> Delete</button>
          </div>
        </>
      )}

      {/*Displays the message at the bottom of the card*/}
      {message && <p>{message}</p>}

    </article>
  );

//Function for handing deleting a card
async function handleDelete() {
  //When you go to delete a entry, it will do a popup asking to confirm
  const confirmed = window.confirm(
    `Are you sure you want to delete ${recipe.title}?`
  );

  //if you dont confirm, it just returns
  if (!confirmed) {
    return;
  }

  //otherwise, it will call the entry in the Node database and use a DELETE method to strike it
  try {
    const response = await fetch(`/api/recipes/${recipe.id}`, {
      method: "DELETE",
    });

    //if it fails, it spits out a message
    if (!response.ok) {
      throw new Error("Failed to delete recipe");
    }

    //fail or not, it refreshes the page to show the most up to date version
    router.refresh();

    //and then if there was a error, it will say so at the bottom of the card
  } catch (error) {
    console.error(error);
    setMessage("Failed to delete recipe.");
  }
}

}


