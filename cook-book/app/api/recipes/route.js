import { auth } from "@/auth/auth-config";
import {getRecipes,createRecipe,} from "@/controllers/recipesController";

//GETTING RECIPES
export async function GET() {
  try {
    //calls the getRecipes function from the controller to grab the recipes
    const recipes = await getRecipes();

    return Response.json(recipes);

    //if there is a problem, do this junk
  } catch (error) {
    console.error("Error fetching recipes:", error);

    return Response.json(
      { error: "Failed to fetch recipes" },
      { status: 500 }
    );
  }
}


//POSTING RECIPES
export async function POST(request) {
  //Checks to see if you are signed in
  const session = await auth();

  //if you are not signed in, it doesnt allow you to edit
  if (!session?.user) {
    return Response.json(
      { error: "You must be signed in to add recipes." },
      { status: 401 }
    );
  }

  //Otherwise try to add by using createRecipe
  try {
    const body = await request.json();
    const result = await createRecipe(body);

    //If theres a issue, do this
    if (result.error) {
      return Response.json(
        { error: result.error },
        { status: result.status }
      );
    }

    //Return the result and the status if it worked
    return Response.json(result.recipe, { status: result.status });

    //catch any errors here and spit out a message
  } catch (error) {
    console.error("Error adding recipe:", error);

    return Response.json(
      { error: "Failed to add recipe" },
      { status: 500 }
    );
  }
}
