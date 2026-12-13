type Props = {
  children: React.ReactNode;
  tone?: "" | "stone";
  inner?: string;
};

export function Section({ children, tone = "", inner = "" }: Props) {
  return (
    <section className={tone}>
      <div className={`w ${inner}`.trim()}>{children}</div>
    </section>
  );
}
