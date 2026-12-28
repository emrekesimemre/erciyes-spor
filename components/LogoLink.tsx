"use client";

import Link from "next/link";
import { club } from "@/data/site";

export function LogoLink({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" className="logo" aria-label={`${club.name} ana sayfa`}
      onClick={event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        onClick?.();
        if (window.location.pathname !== "/") return;
        event.preventDefault();
        window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
        window.scrollTo({ top: 0 });
      }}>
      <strong>{club.name.split(" ")[0]}</strong>
      <span>{club.category}</span>
    </Link>
  );
}
