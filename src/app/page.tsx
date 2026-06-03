import LandingPage from "@/components/landing-page";
import { localBusinessJsonLd } from "@/lib/schema";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessJsonLd),
        }}
      />
      <LandingPage />
    </>
  );
}
