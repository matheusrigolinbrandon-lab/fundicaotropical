import PieceImg from "@/components/PieceImg";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, findProduct } from "@/lib/catalog";
import { SITE, productMessage, whatsappUrl } from "@/lib/site";

type Props = { params: Promise<{ codigo: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.flatMap((c) => c.products.map((p) => ({ codigo: p.code })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const hit = findProduct((await params).codigo);
  if (!hit) return {};
  const { product: p } = hit;
  const title = `${p.code} · ${p.name}`;
  const image = `/img/peca/${p.code}.jpg`;
  return {
    title,
    description: `${p.description} Fundição Tropical, Maringá-PR.`,
    alternates: { canonical: `/peca/${p.code}` },
    openGraph: { title: `${title} | Fundição Tropical`, description: p.description, url: `/peca/${p.code}`, images: [{ url: image, alt: p.name }] },
    twitter: { card: "summary_large_image", images: [image] },
  };
}

export default async function ProductPage({ params }: Props) {
  const hit = findProduct((await params).codigo);
  if (!hit) notFound();
  const { product: p, category: c } = hit;

  return (
    <section className="page-hero">
      <div className="wrap peca">
        <div className="peca-foto">
          <PieceImg src={p.image} alt={p.name} eager />
        </div>
        <div>
          <p className="eyebrow">
            <Link href={`/catalogo/${c.slug}`}>{c.title}</Link> · {p.code}
          </p>
          <h1 className="display" style={{ marginTop: "1.2rem", fontSize: "clamp(2rem,4vw,3.4rem)" }}>
            {p.name}
          </h1>
          <p className="lead" style={{ marginTop: "1rem" }}>
            {p.description}
          </p>
          {p.application && <p style={{ marginTop: "1rem", opacity: 0.8 }}>Aplicação: {p.application}</p>}
          {p.finishes.length > 0 && <p style={{ marginTop: ".4rem", opacity: 0.8 }}>Acabamentos: {p.finishes.join(", ")}</p>}
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "2rem" }}>
            <a className="btn btn-solid" href={whatsappUrl(productMessage(p))} target="_blank" rel="noopener">
              Pedir orçamento no WhatsApp
            </a>
            <Link className="btn" href={`/catalogo/${c.slug}`}>
              Ver mais {c.title.toLowerCase()}
            </Link>
          </div>
          <p style={{ marginTop: "1.4rem", fontSize: ".9rem", opacity: 0.7 }}>
            {SITE.name} · {SITE.city}-{SITE.state} · desde {SITE.founded}
          </p>
        </div>
      </div>
    </section>
  );
}
