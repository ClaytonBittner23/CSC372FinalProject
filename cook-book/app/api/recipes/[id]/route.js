import { auth } from "@/auth/auth-config";
import {editRecipe,removeRecipe,} from "@/controllers/recipesController";

//PUT method, updating a existing recipe
export async function PUT(request, { params }) {
  //checks to see if you are signed in
  const session = await auth();

  //If you are not signed in, it stops you
  if (!session?.user) {
    return Response.json(
      {error: "Sign in with Github to edit recipes."},
      {status: 401}
    );
  }

  try {
    //Grabs the id and body from the database
    const {id} = await params;
    const body = await request.json();

    //Use the id and body with the editRecipe function
    const result = await editRecipe(id, body);

    //If there is a error
    if (result.error) {
      return Response.json(
        {error: result.error},
        {status: result.status}
      );
    }

    //return the result of the updated recipe
    return Response.json(result.recipe);

    //If theres a error, throw the code and spit out a message
  } catch (error) {
    console.error("Error updating recipe:", error);

    return Response.json(
      {error: "Issue updating recipe"},
      {status: 500}
    );
  }
}


//DELETE method, deleting a recipe from Neon
export async function DELETE(request, { params }) {
  //Checks to see if you are signed in
  const session = await auth();

  //If not, say you have to be
  if (!session?.user) {
    return Response.json(
      {error: "Sign in with Github to delete recipes." },
      {status: 401}
    );
  }

  try {
    //Pull the id
    const {id} = await params;
    //Call the removeRecipe function with the ID
    const result = await removeRecipe(id);

    //If there is a issue, do this
    if (result.error) {
      return Response.json(
        {error: result.error},
        {status: result.status}
      );
    }

    //If it worked, return that it worked
    return Response.json({message: "Recipe deleted", recipe: result.recipe,});

    //if theres a error, say so
  } catch (error) {
    console.error("Error deleting recipe:", error);

    return Response.json(
      {error: "Failed to delete recipe"},
      {status: 500}
    );
  }
}
