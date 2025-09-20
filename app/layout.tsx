export const metadata ={
    title: "ThreatWatch Lite",
    description: "Mini early warning dashboard",
};

export default function RootLayout({ children }: { children: React.ReactNode }){
    return(
        <html lang="en">
        <body className="min-h-screen bg-gray-50 text-gray-900">
        <div className="max-w-7xl mx-auto max-w-6x1 p-6">
            <header className="mb-8">
                <h1 className="text-2xl font-semibold">ThreatWatch Light</h1>
                <p className="text-sm text-gray-600">Learning Path for React, Next.js, and DevOps</p>
            </header>
            <main>{children}</main>
            <footer className="mt-12 text-sm text-gray-500">
                Built by Prof. David Allenotor
            </footer>
        </div>
        </body>
        </html>
    )
};