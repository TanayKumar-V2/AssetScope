import { signIn, signOut, auth } from "@/auth";
import { Button } from "@/components/ui/button";

export async function AuthButton() {
  const session = await auth();

  if (session?.user) {
    return (
      <div className="flex items-center gap-4">
        <span className="text-sm font-medium text-zinc-400">
          {session.user.name}
        </span>
        <form
          action={async () => {
            "use server";
            await signOut();
          }}
        >
          <Button variant="outline" className="border-zinc-800 text-black hover:bg-zinc-900 hover:text-zinc-50">
            Sign Out
          </Button>
        </form>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 w-full max-w-sm">
      <form
        action={async () => {
          "use server";
          await signIn("github");
        }}
      >
        <Button className="w-full bg-zinc-100 text-zinc-900 hover:bg-zinc-200">
          Sign In with GitHub
        </Button>
      </form>

      <form
        action={async () => {
          "use server";
          await signIn("google");
        }}
      >
        <Button variant="outline" className="w-full border-zinc-800 text-black hover:bg-zinc-900 hover:text-zinc-50">
          Sign In with Google
        </Button>
      </form>
    </div>
  );
}