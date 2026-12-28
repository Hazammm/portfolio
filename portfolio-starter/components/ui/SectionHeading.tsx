export function SectionHeading({
  id,
  children,
  align = "left",
}: {
  id: string;
  children: React.ReactNode;
  align?: "left" | "center";
}) {
  return (
    <h2
      id={id}
      className={`text-4xl font-bold tracking-tight text-balance text-ink sm:text-[2.75rem] sm:leading-tight ${
        align === "center" ? "text-center" : ""
      }`}
    >
      {children}
    </h2>
  );
}
