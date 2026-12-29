import { redirect } from "next/navigation";
import { requireAdminPage } from "@/lib/auth";

// Keep bookmarked planning links and student preselection working.
export default async function NewClassPage({
  searchParams,
}: {
  searchParams: Promise<{ student?: string }>;
}) {
  await requireAdminPage();
  const { student } = await searchParams;
  const query = new URLSearchParams({ plan: "1" });
  if (student) query.set("student", student);
  redirect(`/schedule?${query}`);
}
