import NotFoundView from "@/components/layout/NotFoundView";

export const metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: true },
  alternates: { canonical: null },
};

export default function NotFound() {
  return <NotFoundView />;
}
