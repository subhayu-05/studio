
'use client';

import { Header } from "@/components/common/header";
import { Footer } from "@/components/common/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useEffect, useState } from "react";

function PrivacyPolicyContent() {
    const [currentDate, setCurrentDate] = useState('');

    useEffect(() => {
        setCurrentDate(new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }));
    }, []);

    return (
        <div className="container mx-auto px-4 py-12 max-w-4xl">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">
                    Privacy Policy
                </h1>
                <p className="mt-4 text-lg text-muted-foreground">
                    Last Updated: {currentDate}
                </p>
            </div>

            <Card className="bg-card/60 backdrop-blur-sm">
                <CardContent className="p-8 space-y-6 text-muted-foreground">
                    <section>
                        <h2 className="text-2xl font-semibold text-foreground mb-3">1. Introduction</h2>
                        <p>
                            Welcome to CareerCompass AI. We are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our web application.
                        </p>
                    </section>
                    <section>
                        <h2 className="text-2xl font-semibold text-foreground mb-3">2. Information We Collect</h2>
                        <p>
                            We may collect personal information that you voluntarily provide to us when you register on the application, express an interest in obtaining information about us or our products and services, when you participate in activities on the application, or otherwise when you contact us. The personal information we collect includes academic performance, MBTI type, physical abilities, financial capacity, interests, values, and passions.
                        </p>
                    </section>
                    <section>
                        <h2 className="text-2xl font-semibold text-foreground mb-3">3. How We Use Your Information</h2>
                        <p>
                            We use the information we collect to:
                        </p>
                        <ul className="list-disc list-inside ml-4 space-y-1 mt-2">
                            <li>Generate personalized career pathways and suggestions.</li>
                            <li>Provide you with tailored scholarship opportunities.</li>
                            <li>Improve our AI models and service offerings.</li>
                            <li>Communicate with you about your account or our services.</li>
                        </ul>
                    </section>
                    <section>
                        <h2 className="text-2xl font-semibold text-foreground mb-3">4. Disclosure of Your Information</h2>
                        <p>
                           We do not share, sell, rent, or trade your information with any third parties for their promotional purposes. All data is used exclusively for the purpose of providing the CareerCompass AI service.
                        </p>
                    </section>
                     <section>
                        <h2 className="text-2xl font-semibold text-foreground mb-3">5. Data Security</h2>
                        <p>
                           We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable.
                        </p>
                    </section>
                </CardContent>
            </Card>
        </div>
    );
}


export default function PrivacyPolicyPage({ params }: { params: {} }) {
    return (
       <div className="flex flex-col md:flex-row min-h-screen bg-background">
            <Header />
            <div className="flex-1 flex flex-col">
                <main className="flex-grow p-4 md:p-8 overflow-y-auto">
                    <PrivacyPolicyContent />
                </main>
                <Footer />
            </div>
        </div>
    )
}
