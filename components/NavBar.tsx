"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavBar() {
  const pathname = usePathname();
  const linkStyle = (path: string) => ({
    marginRight: "16px",
    fontWeight: pathname === path ? "700" : "400",
    textDecoration: "none",
    color: "#111",
  });

  return (
    <nav style={{ padding: "16px", background: "#f5f5f5" }}>
      <Link style={linkStyle("/")} href="/">Home</Link>
      <Link style={linkStyle("/counter")} href="/counter">Counter</Link>
      <Link style={linkStyle("/feedback")} href="/feedback">Feedback</Link>
    </nav>
  );
}
