export function PageHead({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: React.ReactNode }) {
  return (
    <section className="bg-night text-fog">
      <div className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 md:pb-16 md:pt-14">
        <p className="eyebrow text-lantern">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-fog">{title}</h1>
        <div className="mt-4 max-w-2xl text-lg text-fog/85">{intro}</div>
      </div>
    </section>
  );
}
