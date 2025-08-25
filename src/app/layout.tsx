import type { Metadata } from "next";
import "./globals.css";  


export const metadata: Metadata = {
    title: "CamperRent | Аренда автодомов",
    description: "Аренда автодомов",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body
                className={``}
            >
                {children}
            </body>
        </html>
    );
}
