import { siteBrand } from "@zonos/site-content/brand";
import { SignIn } from "@clerk/nextjs";

export const metadata = { title: `Sign in | ${siteBrand.name}` };

export default function SignInPage() {
  return <SignIn path="/sign-in" routing="path" />;
}
