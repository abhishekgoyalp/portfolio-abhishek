import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abhishek Goyal - Backend Developer",
  description: "Backend Developer with 3.5+ years of experience in building scalable microservices using Java and Spring Boot.",
  openGraph: {
    title: "Abhishek Goyal - Backend Developer",
    description: "Backend Engineer | Microservices | Java | Spring Boot",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-dark-950 text-gray-200 antialiased">
        {children}
      </body>
    </html>
  );
}
