
import { Header } from "@/components/common/header";
import { Footer } from "@/components/common/footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Phone, MapPin } from "lucide-react";

function ContactContent() {
    return (
        <div className="container mx-auto px-4 py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">
                    Get In Touch
                </h1>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                    Have questions or feedback? We'd love to hear from you.
                </p>
            </div>

            <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8">
                 <Card className="bg-card/60 backdrop-blur-sm text-center">
                    <CardHeader>
                        <div className="mx-auto bg-accent/10 p-4 rounded-full w-fit">
                           <Mail className="w-8 h-8 text-accent" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <CardTitle className="text-xl mb-2">Email</CardTitle>
                        <CardDescription>
                            <a href="mailto:contact@careercompass.ai" className="hover:text-primary transition-colors">
                                contact@careercompass.ai
                            </a>
                        </CardDescription>
                    </CardContent>
                </Card>

                 <Card className="bg-card/60 backdrop-blur-sm text-center">
                    <CardHeader>
                        <div className="mx-auto bg-accent/10 p-4 rounded-full w-fit">
                           <Phone className="w-8 h-8 text-accent" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <CardTitle className="text-xl mb-2">Phone</CardTitle>
                        <CardDescription>
                            <a href="tel:+1234567890" className="hover:text-primary transition-colors">
                                +1 (234) 567-890
                            </a>
                        </CardDescription>
                    </CardContent>
                </Card>

                <Card className="bg-card/60 backdrop-blur-sm text-center">
                    <CardHeader>
                        <div className="mx-auto bg-accent/10 p-4 rounded-full w-fit">
                           <MapPin className="w-8 h-8 text-accent" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <CardTitle className="text-xl mb-2">Address</CardTitle>
                        <CardDescription>
                           123 Future Drive, Innovation City
                        </CardDescription>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

export default function ContactPage({ params }: { params: {} }) {
    return (
        <div className="flex flex-col md:flex-row min-h-screen bg-background">
            <Header />
            <div className="flex-1 flex flex-col">
                <main className="flex-grow p-4 md:p-8 overflow-y-auto">
                    <ContactContent />
                </main>
                <Footer />
            </div>
        </div>
    )
}
