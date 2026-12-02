export default function JsonLd({ data }: { data: Record<string, unknown> }) {
  // "<" wird escaped, damit kein </script> aus den Daten ausbrechen kann
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
