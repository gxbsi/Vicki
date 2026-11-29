import type { ReactNode } from "react"

type Props = {
  children: ReactNode
  className?: string
  innerClassName?: string
  as?: "div" | "article" | "li"
}

export default function DoubleBezel({
  children,
  className = "",
  innerClassName = "",
  as: Tag = "div",
}: Props) {
  return (
    <Tag className={`bezel-outer ${className}`}>
      <div className={`bezel-inner ${innerClassName}`}>{children}</div>
    </Tag>
  )
}
