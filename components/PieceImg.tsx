/* eslint-disable @next/next/no-img-element */

/** Versão da foto recortada em fundo branco (usada só no modo claro). */
export function whiteSrc(src: string) {
  return src.replace(/^\/img\/([^/]+)\.webp$/, "/img/branco/$1.webp");
}

/**
 * Foto de uma peça: a original (fundo escuro) no modo escuro e a recortada em
 * fundo branco no modo claro. O CSS mostra só uma; a escondida não é baixada (lazy).
 */
export default function PieceImg({ src, alt, eager }: { src: string; alt: string; eager?: boolean }) {
  return (
    <>
      <img className="pi-d" src={src} alt={alt} loading={eager ? undefined : "lazy"} />
      <img className="pi-l" src={whiteSrc(src)} alt={alt} loading="lazy" />
    </>
  );
}
