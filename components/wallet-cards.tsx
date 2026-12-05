import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ModelActions } from "./buyer-actions";
import { walletInteriors, walletDistinctions } from "../lib/wallet-visuals";
import type { Wallet } from "../lib/wallets";

export function WalletCard({
  wallet,
  concise = false,
}: {
  wallet: Wallet;
  concise?: boolean;
}) {
  const image = walletInteriors[wallet.id];
  return (
    <article className="flex min-w-0 flex-col">
      <Link href={`/products/${wallet.id}`} className="group block">
        <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-[#eee9df]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes={
              concise
                ? "(min-width: 1280px) 225px, (min-width: 1024px) 19vw, 46vw"
                : "(min-width: 1280px) 385px, (min-width: 768px) 31vw, 46vw"
            }
            className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.035]"
          />
        </div>
        <div className="mt-3 flex items-start justify-between gap-1">
          <div>
            <p className="text-xs font-semibold text-eco-brown-700">
              {wallet.code}
            </p>
            <h3
              className={`mt-1 font-serif leading-tight text-eco-green-900 ${concise ? "text-xl" : "text-2xl"}`}
            >
              {wallet.title}
            </h3>
          </div>
          <ArrowUpRight
            aria-hidden="true"
            className="mt-1 h-4 w-4 shrink-0 text-eco-green-700"
          />
        </div>
        <p className="mt-1 text-xs font-medium leading-relaxed text-eco-brown-800 md:text-sm">
          {walletDistinctions[wallet.id]}
        </p>
      </Link>
      {!concise && (
        <p className="mt-3 text-sm leading-relaxed text-eco-brown-800">
          {wallet.positioning}
        </p>
      )}
      <div className="mt-auto border-b border-eco-brown-200 pb-3 pt-3">
        <ModelActions id={wallet.id} code={wallet.code} compact />
      </div>
    </article>
  );
}
