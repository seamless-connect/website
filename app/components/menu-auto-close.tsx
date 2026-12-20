"use client";
import { useEffect } from "react";

/** Closes the mobile menu popover when one of its links is followed. */
export default function MenuAutoClose({ id }: { id: string }) {
  useEffect(() => {
    const menu = document.getElementById(id);
    if (!menu) return;
    const close = (event: MouseEvent) => {
      if ((event.target as Element).closest("a") && menu.matches(":popover-open")) menu.hidePopover();
    };
    menu.addEventListener("click", close);
    return () => menu.removeEventListener("click", close);
  }, [id]);
  return null;
}
