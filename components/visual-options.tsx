"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import { useId } from "react";
import type { GuideImage } from "../lib/visual-guide";

export function VisualOptions({
  legend,
  value,
  choices,
  onChoose,
}: {
  legend: string;
  value: string;
  choices: readonly {
    value: string;
    label: string;
    image?: GuideImage;
    description?: string;
  }[];
  onChoose: (value: string) => void;
}) {
  const name = useId();
  return (
    <fieldset>
      <legend className="text-sm font-semibold text-eco-green-900">
        {legend}
      </legend>
      <div
        className={`mt-2 grid grid-cols-2 gap-2 ${choices.length > 3 ? "md:grid-cols-3" : "sm:grid-cols-3"}`}
      >
        {choices.map((choice) => (
          <label
            key={choice.value}
            className="relative block min-w-0 cursor-pointer rounded-md border border-eco-brown-200 bg-white p-1.5 has-[:checked]:border-eco-green-700 has-[:checked]:bg-eco-green-50 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-eco-green-700"
          >
            <input
              name={name}
              className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
              type="radio"
              checked={choice.value === value}
              aria-label={choice.label}
              onChange={() => onChoose(choice.value)}
            />
            {choice.image && (
              <span className="relative block aspect-[8/5] overflow-hidden rounded bg-[#eee5d7]">
                <Image
                  src={choice.image.src}
                  alt={choice.image.alt}
                  fill
                  sizes="(min-width: 768px) 230px, 45vw"
                  className="object-cover"
                />
              </span>
            )}
            <span className="flex min-h-9 items-center justify-between gap-1 px-1 text-sm font-semibold text-eco-green-900">
              {choice.label}
              {choice.value === value && (
                <Check size={15} className="shrink-0" aria-hidden="true" />
              )}
            </span>
            {choice.description && (
              <span className="block px-1 pb-1 text-xs leading-relaxed text-eco-brown-800">
                {choice.description}
              </span>
            )}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
