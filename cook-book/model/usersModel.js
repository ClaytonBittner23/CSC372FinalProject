//Model for adding user login data to a neon table from Github
import pool from "@/lib/database";

export async function upsertUser(user) {
  const { githubId, name, email, avatarUrl } = user;

  const result = await pool.query(
    `INSERT INTO users (github_id, name, email, avatar_url)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (github_id) DO UPDATE
     SET name = EXCLUDED.name,
         email = EXCLUDED.email,
         avatar_url = EXCLUDED.avatar_url
     RETURNING *`,
    [githubId, name, email, avatarUrl]
  );

  return result.rows[0];
}
