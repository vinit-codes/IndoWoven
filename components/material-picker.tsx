"use client";

import Link from "next/link";
import { useBuyerState } from "./buyer-state";
import { VisualOptions } from "./visual-options";
import { grainVisuals } from "../lib/visual-guide";
import { materialChoices, readMaterial } from "../lib/material-library";
import { briefPath } from "../lib/manufacturing-brief";

export const materialOptions = Object.entries(materialChoices).map(
  ([value, label]) => ({
    value,
    label,
    image: grainVisuals[value as keyof typeof grainVisuals],
  }),
);

export default function MaterialPicker() {
  const { material, chooseMaterial } = useBuyerState();
  return (
    <div className="mt-4 max-w-4xl">
      <VisualOptions
        legend="Material preference for your brief"
        value={material}
        choices={materialOptions}
        onChoose={(value) => chooseMaterial(readMaterial(value))}
      />
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <Link className="btn-primary" href={briefPath}>
          Continue to manufacturing brief
        </Link>
        {material && (
          <button
            className="min-h-11 text-sm font-semibold text-eco-green-800 underline"
            type="button"
            onClick={() => chooseMaterial("")}
          >
            Clear preference
          </button>
        )}
        <p role="status" className="text-sm text-eco-brown-800">
          {material ? `Preference set to ${materialChoices[material]}.` : ""}
        </p>
      </div>
    </div>
  );
}
