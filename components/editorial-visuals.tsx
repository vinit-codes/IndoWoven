import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { GuideImage } from "../lib/visual-guide";

export function Plate({
  image,
  caption,
  sizes = "(min-width: 1024px) 540px, (min-width: 640px) 48vw, calc(100vw - 32px)",
  priority = false,
  square = false,
}: {
  image: GuideImage;
  caption?: string;
  sizes?: string;
  priority?: boolean;
  square?: boolean;
}) {
  return (
    <figure>
      <div
        className={`relative overflow-hidden rounded-lg bg-[#eee5d7] ${square ? "aspect-square" : "aspect-[8/5]"}`}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      </div>
      {caption && (
        <figcaption className="mt-2 text-xs leading-relaxed text-eco-brown-800">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export function VisualLink({
  href,
  title,
  image,
  description,
  compact = false,
}: {
  href: string;
  title: string;
  image: GuideImage;
  description: string;
  compact?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`group border-b border-eco-brown-200 pb-4 ${compact ? "grid grid-cols-[.75fr_1fr] items-start gap-3 sm:block" : "block"}`}
    >
      <Plate
        image={image}
        sizes={compact
          ? "(min-width: 1280px) 392px, (min-width: 640px) 30vw, 40vw"
          : "(min-width: 1280px) 300px, (min-width: 768px) 29vw, 47vw"}
      />
      <div className={compact ? "sm:mt-3" : "mt-3"}>
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-serif text-xl leading-tight text-eco-green-900 md:text-2xl">
            {title}
          </h3>
          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-eco-green-700 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </div>
        <p className="mt-1 text-sm leading-relaxed text-eco-brown-800">
          {description}
        </p>
      </div>
    </Link>
  );
}

export function DetailDisclosure({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <details className="border-y border-eco-brown-200 py-1">
      <summary className="min-h-11 cursor-pointer py-3 font-semibold text-eco-green-800">
        {label}
      </summary>
      <div className="pb-4">{children}</div>
    </details>
  );
}
