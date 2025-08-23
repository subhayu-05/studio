
import { Header } from "@/components/common/header";
import { Footer } from "@/components/common/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Search } from "lucide-react";

function ScholarshipsContent() {
    return (
        <div className="container mx-auto px-4 py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">
                    Scholarship Opportunities
                </h1>
                <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
                    Find funding for your educational journey. Explore scholarships tailored to your profile.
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
                        We are working hard to bring you a personalized scholarship search engine. Based on your completed assessments, this section will automatically display scholarships that you are eligible for.
                    </p>
                    <div className="mt-8 flex justify-center">
                        <DollarSign className="w-24 h-24 text-accent/20" />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

export default function ScholarshipsPage({ params }: { params: {} }) {
    return (
        <div className="flex flex-col md:flex-row min-h-screen bg-background">
            <Header />
            <div className="flex-1 flex flex-col">
                <main className="flex-grow p-4 md:p-8 overflow-y-auto">
                    <ScholarshipsContent />
                </main>
                <Footer />
            </div>
        </div>
    )
}
