import { SignIn } from "@clerk/nextjs";

export const metadata = { title: "Sign in | Zonos" };

export default function SignInPage() {
  return <SignIn path="/sign-in" routing="path" />;
}
