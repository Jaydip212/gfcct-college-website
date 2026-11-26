import type { Metadata } from "next";
import { site } from "@/data/site";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://gfcct-college-website.vercel.app";

export const defaultDescription =
  "Greenfingers College of Computer and Technology, Akluj — BCA, B.Sc. (ECS) and M.Sc. (Computer Science) programmes affiliated to Punyashlok Ahilyadevi Holkar Solapur University.";

interface MetadataInput {
  title: string;
  description: string;
  path: string;
  image?: string;
}

export function buildMetadata({ title, description, path, image }: MetadataInput): Metadata {
  const url = `${siteUrl}${path}`;
  const ogImage = image ?? "/images/campus-exterior.jpg";

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      locale: "en_IN",
      type: "website",
      images: [{ url: ogImage, width: 1400, height: 800, alt: site.name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

/** Structured data for the institution, emitted once in the root layout. */
export function collegeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "CollegeOrUniversity",
    name: site.name,
    alternateName: "GFCCT Akluj",
    url: siteUrl,
    logo: `${siteUrl}/images/gfcct-logo.png`,
    description: defaultDescription,
    foundingDate: "2007-07-02",
    telephone: "+91-2185-223225",
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Shivratna Knowledge City, Shivamrut Road, Yashwantnagar",
      addressLocality: "Akluj",
      addressRegion: "Maharashtra",
      postalCode: "413118",
      addressCountry: "IN",
    },
    parentOrganization: {
      "@type": "Organization",
      name: site.trustName,
    },
    memberOf: {
      "@type": "CollegeOrUniversity",
      name: site.affiliation,
    },
  };
}
