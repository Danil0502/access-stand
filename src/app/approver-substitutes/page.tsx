import { WidgetApproverSubstitutes } from '@/widgets/approver-substitutes';
import type { Metadata } from 'next';

const title = 'Замещающие согласующие';
const description = 'Управление заменами согласующих сотрудников';

export const metadata: Metadata = {
  title: `${process.env.NEXT_PUBLIC_TITLE} ${process.env.NEXT_PUBLIC_SEPARATOR} ${title}`,
  description,
};

export default function ApproverSubstitutesPage() {
  return <WidgetApproverSubstitutes title={title} description={description} />;
}