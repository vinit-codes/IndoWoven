export default function JsonLd({ data }: { data: Record<string, unknown> }) {
  // Escape markup so a content value cannot end the script element.
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
