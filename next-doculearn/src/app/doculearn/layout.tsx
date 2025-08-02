// src/app/doculearn/layout.tsx

import Image from 'next/image';

export default function DocuLearnLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div>
            <header style={{ background: "#0070f3", color: "#fff", padding: "10px", display: 'flex', alignItems: 'center' }}>
                <Image
                    src="/logo.png" // Adjust the path as necessary
                    alt="DocuLearn Logo"
                    width={60}
                    height={60}
                    style={{ borderRadius: '50%' }}
                />
                <h1 style={{ marginLeft: '10px' }}>DocuLearn Section</h1>
            </header>
            <main style={{ padding: "20px" }}>{children}</main>
            <footer>footer</footer>
        </div>
    );
}
