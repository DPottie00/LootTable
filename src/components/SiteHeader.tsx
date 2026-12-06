
import { Link } from "react-router";
import logo from "../assets/logo.svg";

interface SiteHeaderProps {
    theme: "dark" | "light";
    onToggleTheme: () => void;
}

export default function SiteHeader({
    theme,
    onToggleTheme
}: SiteHeaderProps) {
    return (
        <header className="border-b-2 border-secondary bg-secondary/50">
            <div className="mx-auto flex max-w-site items-center justify-between px-8 py-5">

                {/* Branding */}
                <Link to="/" className="flex items-center gap-3">
                    <img
                        src={logo}
                        alt="The Loot Table"
                        className="h-10 w-auto"
                     />
                    <span className="font-display text-xl font-bold tracking-tight text-primary">
                        The Loot Table
                    </span>
                </Link>

                {/* Theme Toggle */}
                <button
                    onClick={onToggleTheme}
                    className="rounded-lg border-2 border-secondary px-4 py-2 text-sm text-text transition-colors hover:bg-secondary"
                >
                    {theme === "dark" ? "Light Mode" : "Dark Mode"}
                </button>

            </div>
        </header>
    );
}
