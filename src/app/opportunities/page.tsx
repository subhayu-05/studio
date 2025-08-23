
import { Header } from "@/components/common/header";
import { Footer } from "@/components/common/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Search } from "lucide-react";

function OpportunitiesContent() {
    return (
        <div className="container mx-auto px-4 py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">
                    Your Personalized Opportunities
                </h1>
                <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
                    Discover free courses, special offers, and events curated just for you based on your career goals.
                </p>
            </div>

            <Card className="bg-card/60 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                        <Search className="w-6 h-6 text-primary" />
                        <span>Feature Coming Soon</span>
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">
                        We are working hard to bring you a personalized opportunities feed. Based on your completed assessments and pathway, this section will automatically display relevant offers to help you reach your goals.
                    </p>
                    <div className="mt-8 flex justify-center">
                        <Sparkles className="w-24 h-24 text-accent/20" />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

export default function OpportunitiesPage({ params }: { params: {} }) {
    return (
        <div className="flex flex-col min-h-screen bg-background">
            <Header />
            <main className="flex-grow p-4 md:p-8">
                <OpportunitiesContent />
            </main>
            <Footer />
        </div>
    )
}
