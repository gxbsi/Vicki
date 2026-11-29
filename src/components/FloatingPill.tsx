import Link from "next/link"

type Props = {
  href?: string
  label?: string
}

/** Geschenkanhänger, der an der Lichterkette baumelt. */
export default function FloatingPill({
  href = "/",
  label = "Advent 2026",
}: Props) {
  return (
    <header className="floating-pill-wrap">
      <Link href={href} className="gift-tag">
        <span className="gift-tag-string" aria-hidden="true" />
        <span className="gift-tag-body">
          <span className="gift-tag-hole" aria-hidden="true" />
          {label}
        </span>
      </Link>
    </header>
  )
}
