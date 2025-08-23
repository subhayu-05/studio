
import { Header } from "@/components/common/header";
import { Footer } from "@/components/common/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, Users, Lightbulb } from "lucide-react";

function AboutContent() {
    return (
        <div className="container mx-auto px-4 py-12">
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">
                    About CareerCompass AI
                </h1>
                <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
                    Empowering students to navigate their future with clarity and confidence through the power of AI.
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 text-center">
                <Card className="bg-card/60 backdrop-blur-sm">
                    <CardHeader>
                        <div className="mx-auto bg-accent/10 p-4 rounded-full w-fit">
                           <Target className="w-8 h-8 text-accent" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <CardTitle className="mb-2">Our Mission</CardTitle>
                        <p className="text-muted-foreground">
                            To provide personalized, data-driven career guidance that aligns with each student's unique potential, passions, and life goals, making career discovery an inspiring and empowering process.
                        </p>
                    </CardContent>
                </Card>

                <Card className="bg-card/60 backdrop-blur-sm">
                    <CardHeader>
                         <div className="mx-auto bg-accent/10 p-4 rounded-full w-fit">
                           <Lightbulb className="w-8 h-8 text-accent" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <CardTitle className="mb-2">Our Vision</CardTitle>
                        <p className="text-muted-foreground">
                            We envision a world where every individual can find their IKIGAI—a harmonious intersection of what they love, what they are good at, what the world needs, and what they can be paid for.
                        </p>
                    </CardContent>
                </Card>

                <Card className="bg-card/60 backdrop-blur-sm">
                     <CardHeader>
                         <div className="mx-auto bg-accent/10 p-4 rounded-full w-fit">
                           <Users className="w-8 h-8 text-accent" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <CardTitle className="mb-2">Who We Are</CardTitle>
                        <p className="text-muted-foreground">
                            We are a team of educators, technologists, and career counselors passionate about leveraging artificial intelligence to solve the complex challenge of career choice for the next generation.
                        </p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

export default function AboutPage({ params }: { params: {} }) {
    return (
        <div className="flex flex-col md:flex-row min-h-screen bg-background">
            <Header />
            <div className="flex-1 flex flex-col">
                <main className="flex-grow p-4 md:p-8 overflow-y-auto">
                    <AboutContent />
                </main>
                <Footer />
            </div>
        </div>
    )
}
