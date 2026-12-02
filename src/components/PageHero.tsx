import Image from "next/image";

export default function PageHero({
  label,
  title,
  text,
  image,
  alt,
  priority = true,
  children,
}: {
  label: string;
  title: string;
  text?: string;
  image: string;
  alt: string;
  priority?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-dark pt-20">
      <Image src={image} alt={alt} fill priority={priority} sizes="100vw" className="object-cover -z-10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-dark via-brand-dark/85 to-brand-dark/30" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-32">
        <p className="text-accent-light font-semibold tracking-widest uppercase text-sm mb-4">{label}</p>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight max-w-3xl">
          {title}
        </h1>
        {text && <p className="mt-6 text-lg lg:text-xl text-gray-100 max-w-2xl leading-relaxed">{text}</p>}
        {children && <div className="mt-9">{children}</div>}
      </div>
    </section>
  );
}
