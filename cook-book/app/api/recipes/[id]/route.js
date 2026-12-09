import pool from "@/lib/database";
import { auth } from "@/auth/auth-config";

export async function PUT(request, { params }) {

    const session = await auth();

if (!session?.user) {
  return Response.json(
    { error: "You must be signed in to edit recipes." },
    { status: 401 }
  );
}
  try {
    const { id } = await params;
    const body = await request.json();

    const { title, ingredients, source_url } = body;

    if (!title || !ingredients) {
      return Response.json(
        { error: "Title and ingredients are required" },
        { status: 400 }
      );
    }

    const result = await pool.query(
      `UPDATE recipes
       SET title = $1, ingredients = $2, source_url = $3
       WHERE id = $4
       RETURNING *`,
      [title, ingredients, source_url || null, id]
    );

    if (result.rows.length === 0) {
      return Response.json(
        { error: "Recipe not found" },
        { status: 404 }
      );
    }

    return Response.json(result.rows[0]);

  } catch (error) {
    console.error("Error updating recipe:", error);

    return Response.json(
      { error: "Failed to update recipe" },
      { status: 500 }
    );
  }
}


//DELETE

export async function DELETE(request, { params }) {
    const session = await auth();

if (!session?.user) {
  return Response.json(
    { error: "You must be signed in to delete recipes." },
    { status: 401 }
  );
}
  try {
    const { id } = await params;

    const result = await pool.query(
      "DELETE FROM recipes WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return Response.json(
        { error: "Recipe not found" },
        { status: 404 }
      );
    }

    return Response.json({
      message: "Recipe deleted successfully",
      recipe: result.rows[0],
    });

  } catch (error) {
    console.error("Error deleting recipe:", error);

    return Response.json(
      { error: "Failed to delete recipe" },
      { status: 500 }
    );
  }
}
