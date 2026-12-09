
import pool from "@/lib/database";
import { auth } from "@/auth/auth-config";

// GETTING
export async function GET() {
  try {
    const result = await pool.query(
      "SELECT * FROM recipes ORDER BY id ASC"
    );

    return Response.json(result.rows);

  } catch (error) {
    console.error("Error fetching recipes:", error);

    return Response.json(
      { error: "Failed to fetch recipes" },
      { status: 500 }
    );
  }
}


// POSTING
export async function POST(request) {
  const session = await auth();

  if (!session?.user) {
    return Response.json(
      { error: "You must be signed in to add recipes." },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();

    const { title, ingredients, source_url } = body;

    if (!title || !ingredients) {
      return Response.json(
        { error: "Title and ingredients are required" },
        { status: 400 }
      );
    }

    const result = await pool.query(
      `INSERT INTO recipes (title, ingredients, source_url)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [title, ingredients, source_url || null]
    );

    return Response.json(result.rows[0], { status: 201 });

  } catch (error) {
    console.error("Error adding recipe:", error);

    return Response.json(
      { error: "Failed to add recipe" },
      { status: 500 }
    );
  }
}
