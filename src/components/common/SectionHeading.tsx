type SectionHeadingProps = {
  title: string;
  action?: React.ReactNode;
};

export default function SectionHeading({ title, action }: SectionHeadingProps) {
  return (
    <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <h2 className="font-heading text-3xl font-bold text-dark">{title}</h2>
      {action}
    </div>
  );
}
