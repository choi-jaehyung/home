import AboutView, { aboutMetadata } from "../AboutView";

export const metadata = aboutMetadata("ja");

export default function AboutJaPage() {
  return <AboutView lang="ja" />;
}
