import { ContinuousPage } from "@/features/continuous/continuous-page";

export const metadata = {
  title: "Preview | Reynald Quijano",
  robots: { index: false, follow: false },
};

export default async function Page({ searchParams }: PageProps<"/preview">) {
  const query = await searchParams;
  return <ContinuousPage tab={typeof query.tab === "string" ? query.tab : undefined} />;
}
