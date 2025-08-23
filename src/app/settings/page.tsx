
import { Header } from "@/components/common/header";
import { Footer } from "@/components/common/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SlidersHorizontal } from "lucide-react";

function SettingsContent() {
    return (
        <div className="container mx-auto px-4 py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">
                    Settings
                </h1>
                <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
                   Manage your account and application preferences.
                </p>
            </div>

            <Card className="bg-card/60 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                        <SlidersHorizontal className="w-6 h-6 text-primary" />
                        <span>Feature Coming Soon</span>
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">
                        This area will allow you to manage your account details, notification preferences, and data privacy settings.
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}

export default function SettingsPage({ params }: { params: {} }) {
    return (
        <div className="flex flex-col min-h-screen bg-background">
            <Header />
            <main className="flex-grow p-4 md:p-8">
                <SettingsContent />
            </main>
            <Footer />
        </div>
    )
}
