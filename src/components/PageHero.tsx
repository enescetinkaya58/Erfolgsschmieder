import Image from "next/image";
import Orbit from "./Orbit";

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
    <section className="on-dark relative isolate overflow-hidden bg-brand-dark pt-[4.5rem]">
      <Image src={image} alt={alt} fill preload={priority} fetchPriority="high" sizes="100vw" className="object-cover -z-20" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-dark via-brand-dark/90 to-brand-dark/45" />
      <Orbit className="absolute -right-40 -top-24 -z-10 w-[40rem] opacity-70 hidden lg:block" />
      <div className="wrap py-20 lg:py-32">
        <p className="eyebrow rise">{label}</p>
        <h1 className="rise rise-2 mt-5 text-[2.5rem] sm:text-5xl lg:text-6xl text-white leading-[1.08] max-w-3xl">{title}</h1>
        {text && <p className="rise rise-3 mt-6 text-lg lg:text-xl text-soft max-w-2xl leading-relaxed">{text}</p>}
        {children && <div className="rise rise-4 mt-9">{children}</div>}
      </div>
    </section>
  );
}
