import AboutView, { aboutMetadata } from "../AboutView";

export const metadata = aboutMetadata("en");

export default function AboutEnPage() {
  return <AboutView lang="en" />;
}
