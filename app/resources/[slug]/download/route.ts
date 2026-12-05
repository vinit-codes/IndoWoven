import {
  buyerResources,
  editableResource,
} from "../../../../lib/buyer-resources";

export function generateStaticParams() {
  return buyerResources.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const resource = buyerResources.find((item) => item.slug === slug);
  if (!resource) return new Response(null, { status: 404 });

  return new Response(editableResource(resource), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": `attachment; filename="${resource.slug}.txt"`,
      "X-Robots-Tag": "noindex",
    },
  });
}
