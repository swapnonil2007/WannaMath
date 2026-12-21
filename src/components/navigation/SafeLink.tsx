import Link from "next/link";
import type { ComponentProps } from "react";

export type SafeLinkProps = ComponentProps<typeof Link>;

/**
 * Server-compatible wrapper around `next/link` defaulting `prefetch` to `false`
 * to eliminate background RSC payload floods from drawers, syllabus matrices,
 * formula grids, and footers. Pass `prefetch={true}` explicitly where desired.
 */
export function SafeLink({ prefetch = false, ...props }: SafeLinkProps) {
  return <Link prefetch={prefetch} {...props} />;
}
