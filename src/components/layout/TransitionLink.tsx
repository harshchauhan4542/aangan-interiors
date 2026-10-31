"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";
import { usePageTransition } from "./PageTransitionProvider";

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

/** A next/link that plays the curtain before routing. Modified clicks fall through to the browser. */
export function TransitionLink({ href, onClick, ...rest }: Props) {
  const { navigate } = usePageTransition();

  function handle(e: MouseEvent<HTMLAnchorElement>) {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (rest.target && rest.target !== "_self") return;
    e.preventDefault();
    navigate(href);
  }

  return <Link href={href} onClick={handle} {...rest} />;
}
