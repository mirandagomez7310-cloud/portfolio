import type { ComponentProps } from "react";
import { site } from "@/config/site";

export function ExternalLink(props: ComponentProps<"a">) {
  return <a {...props} target="_blank" rel="noopener noreferrer" />;
}

export function SiteLinks() {
  return (
    <>
      {site.links.github && <ExternalLink href={site.links.github}>GitHub</ExternalLink>}
      {site.links.linkedin && <ExternalLink href={site.links.linkedin}>LinkedIn</ExternalLink>}
      {site.links.email && <a href={"mailto:" + site.links.email}>{site.links.email}</a>}
    </>
  );
}
