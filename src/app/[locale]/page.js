import Home from "../../components/home";

export const metadata = {
  alternates: {
    canonical: "https://romaricguth.com",
    languages: {
      en: "https://romaricguth.com/en",
      fr: "https://romaricguth.com/fr",
    },
  },
};

export default async function HomePage() {
  console.error("[TEST] Erreur volontaire au chargement de la page d'accueil");
  throw new Error("Erreur volontaire au chargement de la page d'accueil (test)");
  return <Home />;
}
