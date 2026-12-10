import { siteBrand } from "@zonos/site-content/brand";
import { Waitlist } from "@clerk/nextjs";

export const metadata = { title: `Early access | ${siteBrand.name}` };

export default function EarlyAccessPage() {
  return <Waitlist />;
}
