/**
 * One BreadcrumbList for guide pages. Every ListItem carries an explicit name
 * on both the ListItem and the nested item, so Google never sees an unnamed crumb.
 */
export function guideBreadcrumbJsonLd(currentName: string, pageUrl: string) {
  const crumbs = [
    { name: "Home", url: "https://arverma.dev/" },
    { name: "Guides", url: "https://arverma.dev/guides/" },
    { name: currentName, url: pageUrl },
  ];

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: {
        "@type": "WebPage",
        "@id": crumb.url,
        name: crumb.name,
        url: crumb.url,
      },
    })),
  };
}
