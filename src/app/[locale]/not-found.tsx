import Link from "next/link";
import { dictionaries } from "@/i18n/dictionaries";

export default function NotFound() {
  return (
    <div className="shell section not-found">
      <h1>{dictionaries.en.notFound} <span lang="es">/ {dictionaries.es.notFound}</span></h1>
      <div className="actions">
        <Link className="control" href="/en">{dictionaries.en.home}</Link>
        <Link className="control" href="/es" lang="es">{dictionaries.es.home}</Link>
      </div>
    </div>
  );
}
