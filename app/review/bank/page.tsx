import { requireAdminPage } from "@/lib/auth";
import { getTeacherQuestionBank } from "@/lib/review/bank";
import { availableForms } from "@/lib/review/curriculum";
import type { FormLevel } from "@/lib/review/types";
import { QuestionBankManager } from "@/components/review/question-bank-manager";

export const dynamic = "force-dynamic";

export default async function ReviewBankStudioPage({
  searchParams,
}: {
  searchParams: Promise<{ form?: string }>;
}) {
  await requireAdminPage();
  const forms = availableForms();
  const { form: rawForm } = await searchParams;
  const parsed = Number(rawForm) as FormLevel;
  const selectedForm = forms.includes(parsed) ? parsed : (forms[0] ?? 1);
  const initialBank = await getTeacherQuestionBank(selectedForm);
  return <QuestionBankManager initialBank={initialBank} forms={forms} />;
}
