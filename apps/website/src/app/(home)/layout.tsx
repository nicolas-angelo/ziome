import "../globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { siteBrand } from "@zonos/site-content/brand";
import { SiteDocument, siteMetadata } from "../site-document";

export const metadata = siteMetadata;

export default function HomeLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <SiteDocument theme="home">
      <ClerkProvider
        signInUrl="/sign-in"
        waitlistUrl="/early-access"
        localization={{
          signIn: {
            start: {
              title: `Sign in to ${siteBrand.name}`,
              titleCombined: `Continue to ${siteBrand.name}`,
            },
          },
        }}
        appearance={{
          cssLayerName: "clerk",
          elements: {
            rootBox: "w-full max-w-[26rem]",
            logoBox: "h-9",
            logoImage: "h-9 w-auto object-contain",
            dividerLine: "h-px bg-[#686868]",
            cardBox:
              "zonos-account-card w-full overflow-hidden rounded-[17px] sm:rounded-[20px]",
            card: "w-full rounded-none bg-transparent bg-none px-6 py-8 shadow-none sm:px-9",
            headerTitle: "font-sans text-white",
            headerSubtitle: "text-sm leading-relaxed text-muted-foreground",
            formFieldLabel: "text-sm font-medium text-foreground",
            formFieldInput:
              "min-h-11 rounded-full border border-white/15 bg-[#222222] px-4 text-base text-foreground shadow-[inset_0_2px_4px_#0005] placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-primary",
            formButtonPrimary:
              "account-submit min-h-12 rounded-full font-semibold focus-visible:outline-2 focus-visible:outline-primary",
            socialButtonsIconButton: "zonos-provider-button",
            socialButtonsBlockButton: "zonos-provider-button",
            footer: "border-0 border-t border-solid border-[#434343] bg-[#202020] bg-none shadow-none",
            footerActionText: "text-sm text-muted-foreground",
            footerActionLink: "font-semibold text-primary",
            footerItem: "has-[[data-clerk-dev-mode-notice]]:hidden",
          },
          variables: {
            colorPrimary: "#79debb",
            colorPrimaryForeground: "#090909",
            colorBackground: "#181818",
            colorForeground: "#f4f4f5",
            colorInput: "#232323",
            colorInputForeground: "#f4f4f5",
            colorMutedForeground: "#b0b0b8",
            fontFamily: "var(--font-body)",
          },
        }}
      >
        {children}
      </ClerkProvider>
    </SiteDocument>
  );
}
