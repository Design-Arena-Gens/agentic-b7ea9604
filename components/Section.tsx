type SectionProps = {
  title: string;
  children: React.ReactNode;
};

export function Section({ title, children }: SectionProps) {
  return (
    <section className="mb-12 rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-100">
      <h2 className="mb-4 text-2xl font-semibold text-primary">{title}</h2>
      <div className="space-y-4 text-slate-700">{children}</div>
    </section>
  );
}
