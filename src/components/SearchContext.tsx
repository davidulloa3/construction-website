import Link from "next/link";

export const origin = "https://www.ulloa-construction.com";
export const businessId = origin + "/#business";
export const googleProfile =
  "https://www.google.com/maps/search/?api=1&query=Ulloa+Construction&query_place_id=ChIJ15muJMic4mYRDDLlNMup6qQ";

export function Breadcrumbs({ trail }: { trail: [string, string][] }) {
  const items = [["Home", "/"], ...trail];
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name,
      item: origin + path,
    })),
  };
  return (
    <nav aria-label="Breadcrumb" className="crumb">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      {items.map(([name, path], idx) =>
        idx === items.length - 1 ? (
          <span key={path} aria-current="page">
            {name}
          </span>
        ) : (
          <Link prefetch={false} key={path} href={path}>
            {name}
          </Link>
        ),
      )}
    </nav>
  );
}
