import { Link } from "@tanstack/react-router";
import { ThemeSwitch } from "@/components/unlumen-ui/theme-switch";
import profileImage from "@/assets/profile image.jpg";

// Shared floating nav. On the home page links are plain in-page anchors; elsewhere they route home to the section.
export function Nav({ onHome = false }: { onHome?: boolean }) {
  const linkClass = "rounded-full px-4 py-2 text-sm font-semibold capitalize transition-colors hover:bg-muted";
  const logoClass = "block shrink-0 rounded-full transition-transform duration-500 ease-[cubic-bezier(.34,1.8,.5,1)] hover:scale-110";
  const logo = (
    <span className="block h-14 w-14 overflow-hidden rounded-full ring-2 ring-primary/40 ring-offset-2 ring-offset-card shadow-soft">
      <img
        src={profileImage}
        alt="Sujith S Poojary"
        width={56}
        height={56}
        style={{ objectPosition: "center 100%", transform: "translate(2px, -2px) scale(1.08)" }}
        className="h-14 w-14 rounded-full object-cover"
      />
    </span>
  );
  return (
    <header className="fixed inset-x-0 top-4 z-40 flex justify-center px-4">
      <nav className="flex items-center gap-1 rounded-full border bg-card/80 p-1.5 shadow-soft backdrop-blur">
        {onHome ? (
          <a href="#top" aria-label="Back to top" className={logoClass}>{logo}</a>
        ) : (
          <Link to="/" aria-label="Back to portfolio home" className={logoClass}>{logo}</Link>
        )}
        {["work", "about", "contact"].map((s) => onHome ? (
          <a key={s} href={`#${s}`} className={linkClass}>{s}</a>
        ) : (
          <Link key={s} to="/" hash={s} className={linkClass}>{s}</Link>
        ))}
        <ThemeSwitch className="ml-1" />
      </nav>
    </header>
  );
}
