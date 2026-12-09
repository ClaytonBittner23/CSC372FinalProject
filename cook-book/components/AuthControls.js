import { auth, signIn, signOut } from "@/auth/auth-config";

//The main function
export default async function AuthControls() {
  const session = await auth();

  //if they are logged in, show who they are logged in as
  if (session?.user) {
    return (
      <div className="auth-controls">
        <span className="auth-message">
          Signed in as {session.user.name || session.user.email}
        </span>

        {/*Sign out button*/}
        <form action={async () => {"use server"; await signOut({ redirectTo: "/" });}}>
          <button className="auth-button" type="submit">Sign out</button>
        </form>
      </div>
    );
  }

  //Prompt the user to sign in with github to edit or add recipes
  return (
    <div className="auth-controls">
      <span className="auth-message">Sign in to add or edit recipes.</span>

      <form action={async () => {"use server"; await signIn("github", { redirectTo: "/" });}}>
        <button className="auth-button" type="submit">Sign in with GitHub</button>
      </form>
    </div>
  );
}
