import Image from "next/image";

export function BrandLogo({ inFooter = false }: { inFooter?: boolean }) {
  return (
    <a
      href="#top"
      aria-label="Skool of Languages, home"
      className={`inline-flex shrink-0 items-center justify-center ${inFooter ? "rounded-lg bg-paper p-3" : ""}`}
    >
      <Image
        src="/logo.png"
        alt="Skool of Languages"
        width={96}
        height={84}
        sizes={inFooter ? "84px" : "(min-width: 640px) 84px, 66px"}
        className={inFooter ? "h-auto w-21" : "h-auto w-16.5 sm:w-21"}
      />
    </a>
  );
}
