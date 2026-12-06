
import { Link } from "react-router";

export default function SiteFooter() {
    return (
        <footer className="border-t border-primary bg-surface">
            <div className="mx-auto flex max-w-site flex-col gap-6 px-8 py-8 sm:flex-row sm:items-center sm:justify-between">

                {/* Branding */}
                <Link to="/" className="text-lg font-bold tracking-tight text-text">
                    The Loot Table
                </Link>

                {/* Tagline */}
                <p className="text-sm text-text-muted">
                    Grinding for the next drop.
                </p>

                {/* Copyright */}
                <p className="text-xs text-text-muted">
                    © 2026 The Loot Table
                </p>

            </div>
        </footer>
    );
}
