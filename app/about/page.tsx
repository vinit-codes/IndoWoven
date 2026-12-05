import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata(
  "/about",
  "About IndoWoven | Leather Wallet Supply Partner in India",
  "Meet the IndoWoven leadership team and learn how the India-based wallet supply partner approaches sourcing briefs, samples and bulk enquiries.",
);

const team = [
  {
    name: "Dr. Md. Ehtesham Hasan",
    role: "Strategic Leadership & Product Innovation",
    image: "/images/team/md-ehtesham-hasan.webp",
    position: "object-[50%_36%]",
  },
  {
    name: "Shahid Nezam",
    role: "Finance, Compliance & International Trade",
    image: "/images/team/shahid-nezam.webp",
    position: "object-[50%_59%]",
  },
  {
    name: "Vineeth Kundu",
    role: "Global Marketing & Brand Strategy",
    image: "/images/team/vineeth-kundu.webp",
    position: "object-center",
  },
  {
    name: "Md Arquam Sayeed",
    role: "Export Operations & Client Relations",
    image: "/images/team/md-arquam-sayeed.webp",
    position: "object-[50%_29%]",
  },
];

export default function AboutPage() {
  return (
    <div className="container-custom py-10 text-eco-green-800">
      <section className="mb-16 text-center">
        <h1 className="mb-4 text-4xl font-extrabold tracking-tight md:text-5xl">
          Your leather wallet supply partner in India
        </h1>
        <p className="mx-auto max-w-3xl text-lg text-eco-green-700 md:text-xl">
          IndoWoven works with brands, importers, distributors and retailers on
          private-label and custom leather wallet enquiries from Kolkata, India.
        </p>
        <figure className="mt-8">
          <div className="relative aspect-[1.88] overflow-hidden rounded-xl bg-eco-brown-50 shadow-xl">
            <Image
              src="/images/wallet-collection-display.webp"
              alt="Five bifold wallets standing upright in green, brown and black"
              fill
              priority
              className="object-contain"
              sizes="(min-width: 1280px) 1216px, (min-width: 1024px) calc(100vw - 64px), (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"
            />
          </div>
          <figcaption className="mt-3 text-sm text-gray-600">
            Wallet design reference. Confirm the finish and construction against
            your approved sample.
          </figcaption>
        </figure>
      </section>
      <section className="mx-auto mb-16 max-w-4xl text-center">
        <h2 className="mb-5 font-serif text-3xl font-semibold">
          From a design brief to a bulk quote
        </h2>
        <p className="text-lg leading-relaxed text-eco-green-700">
          Start with an existing{" "}
          <Link href="/products" className="underline">
            bifold model
          </Link>{" "}
          or bring your own drawing. We discuss the specification, sample
          requirements and destination before agreeing commercial terms. Keep
          approvals, changes and{" "}
          <Link href="/quality-control" className="underline">
            inspection criteria
          </Link>{" "}
          with the project brief.
        </p>
      </section>
      <section className="mb-16">
        <h2 className="mb-8 text-center font-serif text-3xl font-semibold">
          Leadership team
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map(({ name, role, image, position }) => (
            <article
              key={name}
              className="rounded-2xl bg-white p-6 text-center shadow-lg"
            >
              <div className="relative mx-auto mb-4 h-28 w-28 overflow-hidden rounded-full border-4 border-eco-green-200">
                <Image
                  src={image}
                  alt={`Portrait of ${name}`}
                  fill
                  sizes="112px"
                  className={`object-cover ${position}`}
                />
              </div>
              <h3 className="text-lg font-bold">{name}</h3>
              <p className="mt-1 text-sm text-eco-green-700">{role}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="rounded-xl bg-eco-green-700 px-6 py-10 text-center text-white">
        <h2 className="font-serif text-3xl font-bold">
          Tell us what you plan to source
        </h2>
        <p className="mt-4 text-eco-green-100">
          Share a reference, estimated quantities and your delivery destination.
        </p>
        <Link
          href="/contact"
          className="mt-6 inline-block rounded-md bg-white px-6 py-3 font-medium text-eco-green-800"
        >
          Send your sourcing brief
        </Link>
      </section>
    </div>
  );
}
