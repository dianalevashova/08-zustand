import { Metadata } from "next";
import css from "./page.module.css";

export const metadata: Metadata = {
  title: "404 - Not Found",
  description: "We couldn't find the page you're looking for. Error code 404",
  openGraph: {
    title: "404 - Not Found",
    description: "We couldn't find the page you're looking for. Error code 404",
    url: "https://08-zustand-fawn-two.vercel.app/error",
    images: [
      {
        url: "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg",
        width: 1200,
        height: 630,
        alt: "Note image",
      },
    ],
    type: "article",
  },
};
export default function NotFound() {
  return (
    <>
      <h1 className={css.title}>404 - Page not found</h1>
      <p className={css.description}>
        Sorry, the page you are looking for does not exist
      </p>
    </>
  );
}
