import AboutView, { aboutMetadata } from "./AboutView";

export const metadata = aboutMetadata("ko");

export default function AboutPage() {
  return <AboutView lang="ko" />;
}
