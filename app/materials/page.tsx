import Link from "next/link";
import MaterialPicker from "../../components/material-picker";
import { leatherReferences } from "../../lib/material-library";
import { Plate, DetailDisclosure } from "../../components/editorial-visuals";
import { visualGuide, grainVisuals } from "../../lib/visual-guide";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata(
  "/materials",
  "Leather Types, Finishes & Sample Decisions for Wallets | IndoWoven",
  "Compare full-grain, top-grain, corrected-grain and split leather, then specify tannage, thickness, temper and finish for a wallet sample.",
);

const grains = [
  [
    "Full-grain",
    "The original grain surface remains intact. Natural markings may be visible.",
    "Evaluate when visible grain character is central to the collection. Ask what markings and shade range are acceptable.",
  ],
  [
    "Top-grain",
    "Describes the outer layer of the hide. Trade usage can include lightly buffed or corrected surfaces.",
    "Ask how much original grain remains and whether the leather was buffed, embossed or coated.",
  ],
  [
    "Corrected-grain",
    "Part of the original grain has been mechanically removed before finishing.",
    "Consider when visual uniformity matters. Ask whether a texture was embossed and how the finish responds to folding.",
  ],
  [
    "Split leather",
    "Leather made from an inner layer after the hide is split. Its surface and coatings vary.",
    "Specify which component will use it. Ask whether the surface is coated, suede-like or otherwise finished.",
  ],
];
const dimensions = [
  [
    "Tannage",
    "Vegetable tannins and chromium salts describe different tanning processes. Either can yield different handle and appearance depending on the leather and finish. Ask to compare swatches and verify any performance or compliance requirement independently.",
  ],
  [
    "Hide type and grain",
    "Animal or hide type and the hide layer refer to different properties. Request both, along with the degree of surface correction. Genuine leather alone gives too little information to specify a quality grade.",
  ],
  [
    "Finish, variation and patina",
    "A finish changes the visible and tactile surface. Specify matte or glossy appearance, grain effect and the light used to compare shades. Ask how the look may change with handling and use. Approve an acceptable range alongside your target swatch.",
  ],
  [
    "Thickness and temper",
    "Thickness is a measurement. Temper describes feel and flexibility. Ask for component thickness and tolerances, then load and fold the finished sample. A flexible swatch can behave differently once stitched to lining and several pockets.",
  ],
  [
    "Logo and edge finish",
    "Approve a test logo on the intended leather. Check position, depth, edge definition and any change in sheen. Compare edge paint or burnishing on the assembled fold, where the thickness and movement can reveal defects.",
  ],
];

export default function MaterialsPage() {
  return (
    <div>
      <header className="container-custom grid items-center gap-5 py-6 md:grid-cols-[.9fr_1.1fr] md:gap-12 md:py-12">
        <div>
          <h1 className="font-serif text-4xl leading-none text-eco-green-900 sm:text-6xl">
            Choose leather for a wallet sample
          </h1>
          <p className="mt-3 max-w-lg leading-relaxed text-eco-brown-800">
            See what grain, tannage, finish and thickness change on a wallet.
            Take a preference into your brief and confirm it on a physical
            sample.
          </p>
          <Link href="#choose-material" className="btn-primary mt-4">
            Choose a material preference
          </Link>
        </div>
        <Plate
          image={visualGuide.brownDetail}
          priority
          caption="Leather surface and stitching from a cropped design render. Confirm both against a physical swatch."
        />
      </header>

      <section className="container-custom section-rule">
        <h2 className="font-serif text-3xl text-eco-green-900 md:text-5xl">
          Compare grain and hide layer
        </h2>
        <p className="mt-2 max-w-3xl text-sm text-eco-brown-800">
          The cross-sections explain material terms. Confirm a hide’s
          classification and treatment with the supplier or tannery.
        </p>
        <div className="mt-5 grid grid-cols-2 gap-x-5 gap-y-7 lg:grid-cols-4">
          {grains.map(([term, meaning, question], index) => (
            <article key={term} className="border-b border-eco-brown-200 pb-4">
              <Plate
                image={Object.values(grainVisuals)[index]}
                sizes="(min-width: 1024px) 295px, 45vw"
              />
              <h3 className="mt-3 font-serif text-2xl text-eco-green-900">
                {term}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-eco-brown-800">
                {meaning}
              </p>
              <p className="mt-2 text-xs font-semibold leading-relaxed text-eco-green-800">
                {question}
              </p>
            </article>
          ))}
        </div>
        <p className="mt-4 text-sm text-eco-brown-800">
          Terminology sources{" "}
          <a className="underline" href={leatherReferences.glossary}>
            Leather Working Group glossary
          </a>{" "}
          and{" "}
          <a className="underline" href={leatherReferences.processing}>
            Modern Cow Leather Processing
          </a>
          .
        </p>
      </section>

      <section className="container-custom section-rule">
        <h2 className="font-serif text-3xl text-eco-green-900 md:text-5xl">
          Decisions beyond the grain
        </h2>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {[
            {
              title: "Tannage and finish",
              image: visualGuide.tanning,
              caption:
                "Vegetable and chrome tannage can each produce different finishes and temper. Compare finished swatches.",
            },
            {
              title: "Thickness at a loaded fold",
              image: visualGuide.thickness,
              caption:
                "Outer leather, pocket layers and lining stack at the fold. Check how the assembled sample closes.",
            },
            {
              title: "Natural shade variation",
              image: visualGuide.variation,
              caption:
                "Agree a shade range under the same light. Ask how handling and use could change its appearance.",
            },
          ].map(({ title, image, caption }) => (
            <article key={title}>
              <Plate image={image} />
              <h3 className="mt-2 font-serif text-2xl text-eco-green-900">
                {title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-eco-brown-800">
                {caption}
              </p>
            </article>
          ))}
        </div>
        <div className="mt-6">
          <DetailDisclosure label="Read the technical material and finishing guide">
            <dl className="grid gap-4 md:grid-cols-2">
              {dimensions.map(([title, body]) => (
                <div key={title}>
                  <dt className="font-semibold text-eco-green-800">{title}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-eco-brown-800">
                    {body}
                  </dd>
                </div>
              ))}
            </dl>
          </DetailDisclosure>
        </div>
      </section>

      <section
        id="choose-material"
        className="scroll-mt-24 bg-eco-green-50 py-9 md:py-12"
      >
        <div className="container-custom">
          <h2 className="font-serif text-3xl text-eco-green-900">
            Take a preference into your brief
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-eco-brown-800">
            These are educational material categories. Confirm leather
            availability, finish and thickness on the model you plan to sample.
            Use the{" "}
            <Link className="underline" href="/resources/sample-approval">
              sample approval checklist
            </Link>{" "}
            for appearance and fit, and the{" "}
            <Link className="underline" href="/resources/quality-inspection">
              bulk inspection checklist
            </Link>{" "}
            for follow-up checks.
          </p>
          <MaterialPicker />
        </div>
      </section>
    </div>
  );
}
