"use client";

import Image from "next/image";
import { useState } from "react";
import {
  walletIllustrationNotice,
  type Wallet,
  type WalletImage,
} from "../lib/wallets";

export default function WalletGallery({
  images,
  provenance,
}: {
  images: WalletImage[];
  provenance: Wallet["imageProvenance"];
}) {
  const [selected, setSelected] = useState(0);
  const active = images[selected];

  return (
    <figure>
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#f2ede4]">
        <Image
          src={active.src}
          alt={active.alt}
          fill
          priority={selected === 0}
          fetchPriority={selected === 0 ? undefined : "high"}
          loading={selected === 0 ? undefined : "eager"}
          className="object-contain"
          sizes="(min-width: 1280px) 588px, (min-width: 1024px) calc((100vw - 104px) / 2), (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"
        />
      </div>
      <div
        className="mt-3 grid grid-cols-5 gap-2 sm:max-w-sm sm:gap-3"
        role="group"
        aria-label="Design views"
      >
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setSelected(index)}
            className={`relative aspect-square w-full overflow-hidden rounded-lg border-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-eco-green-700 ${index === selected ? "border-eco-green-600" : "border-eco-brown-200"}`}
            aria-label={image.alt}
            aria-pressed={index === selected}
          >
            <Image
              src={image.src}
              alt=""
              fill
              className="object-contain"
              sizes="(min-width: 1280px) 138px, (min-width: 1024px) calc((100vw - 184px) / 8), (min-width: 640px) calc((100vw - 100px) / 4), calc((100vw - 68px) / 3)"
            />
          </button>
        ))}
      </div>
      <figcaption className="mt-3 text-sm leading-relaxed text-gray-600">
        {provenance === "physical-sample"
          ? "Physical sample photography."
          : walletIllustrationNotice}
      </figcaption>
    </figure>
  );
}
