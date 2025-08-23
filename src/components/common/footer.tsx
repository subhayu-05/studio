
'use client';

import Link from "next/link";
import { useEffect, useState } from "react";

export function Footer() {
    const [year, setYear] = useState(new Date().getFullYear());

    useEffect(() => {
        setYear(new Date().getFullYear());
    }, []);

    return (
        <footer className="border-t mt-auto bg-card/50 backdrop-blur-sm w-full">
            <div className="container mx-auto px-6 py-4 flex flex-col sm:flex-row justify-between items-center text-sm text-muted-foreground">
                <div className="flex flex-col sm:flex-row items-center gap-x-4 gap-y-2">
                    <p>&copy; {year} CareerCompass AI. All Rights Reserved.</p>
                    <div className="flex gap-x-4">
                        <Link href="/about" className="hover:text-primary transition-colors">About Us</Link>
                        <Link href="/contact" className="hover:text-primary transition-colors">Contact</Link>
                        <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
                    </div>
                </div>
                <div className="mt-4 sm:mt-0">
                    <p>
                        Made with
                        <a href="https://firebase.google.com/studio" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary hover:underline ml-1">
                            Firebase Studio
                        </a>
                    </p>
                </div>
            </div>
        </footer>
    );
}
