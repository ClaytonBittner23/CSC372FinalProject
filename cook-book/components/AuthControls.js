
import { auth, signIn, signOut } from "@/auth/auth-config";

export default async function AuthControls() {
  const session = await auth();

  if (session?.user) {
    return (
      <div className="auth-controls">
        <span className="auth-message">
          Signed in as {session.user.name || session.user.email}
        </span>

        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/" });
          }}
        >
          <button className="auth-button" type="submit">
            Sign out
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="auth-controls">
      <span className="auth-message">
        Sign in to add or edit recipes.
      </span>

      <form
        action={async () => {
          "use server";
          await signIn("github", { redirectTo: "/" });
        }}
      >
        <button className="auth-button" type="submit">
          Sign in with GitHub
        </button>
      </form>
    </div>
  );
}
