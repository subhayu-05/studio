
import { Header } from "@/components/common/header";
import { Footer } from "@/components/common/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HelpCircle } from "lucide-react";

function HelpContent() {
    return (
        <div className="container mx-auto px-4 py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">
                    Help Center
                </h1>
                <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
                   Find answers to your questions and get support.
                </p>
            </div>

            <Card className="bg-card/60 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                        <HelpCircle className="w-6 h-6 text-primary" />
                        <span>Feature Coming Soon</span>
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">
                        This section will contain FAQs, guides, and contact information for support.
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}

export default function HelpPage({ params }: { params: {} }) {
    return (
        <div className="flex flex-col min-h-screen bg-background">
            <Header />
            <main className="flex-grow p-4 md:p-8">
                <HelpContent />
            </main>
            <Footer />
        </div>
    )
}
