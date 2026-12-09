//Importing the functions from the Model into the controller
import {getAllRecipes,addRecipe,updateRecipe,deleteRecipe,} from "@/model/recipesModel";

//Calls the models getAllRecipes function
export async function getRecipes() {
  return await getAllRecipes();
}

//Adding a recipe
export async function createRecipe(body) {
  //sets the data as the body
  const { title, ingredients, source_url } = body;

  //Throw a error if there is no title or ingredents
  if (!title || !ingredients) {
    return {
      error: "Title and ingredients are required",
      status: 400,
    };
  }

  //Calls the addRecipe from the model
  const recipe = await addRecipe(title, ingredients, source_url);

  return { recipe, status: 201 };
}

//Edit a recipe
export async function editRecipe(id, body) {
    //Sets the data as the body
  const { title, ingredients, source_url } = body;
    //requires a title and ingredents
  if (!title || !ingredients) {
    return {
      error: "Title and ingredients are required",
      status: 400,
    };
  }
  //Calls the function from the model
  const recipe = await updateRecipe(id, title, ingredients, source_url);

  //if theres no recipe to update, throw a error
  if (!recipe) {
    return {
      error: "Recipe not found",
      status: 404,
    };
  }
  //otherwise, return with a success status
  return { recipe, status: 200 };
}

//Deleting a recipe
export async function removeRecipe(id) {
    //calls the deleteRecipe function from the model, using the ID
  const recipe = await deleteRecipe(id);
    //if there is no recipe found, throw a error
  if (!recipe) {
    return {
      error: "Recipe not found",
      status: 404,
    };
  }
  //otherwise return with a success status
  return { recipe, status: 200 };
}
