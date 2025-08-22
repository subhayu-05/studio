import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { GraduationCap, Lightbulb, MessagesSquare, Rocket } from 'lucide-react';
import Link from 'next/link';

const features = [
  {
    icon: <GraduationCap className="w-8 h-8 text-primary" />,
    title: 'Comprehensive Assessment',
    description: 'Tell us about your academics, personality (MBTI), and passions to get a holistic evaluation.',
  },
  {
    icon: <Rocket className="w-8 h-8 text-primary" />,
    title: 'AI-Powered Suggestions',
    description: 'Receive personalized career pathways, courses, and scholarship opportunities powered by AI.',
  },
  {
    icon: <Lightbulb className="w-8 h-8 text-primary" />,
    title: 'Unconventional Paths',
    description: 'Explore unique career options beyond the traditional, tailored to your unique profile.',
  },
  {
    icon: <MessagesSquare className="w-8 h-8 text-primary" />,
    title: 'Career Chatbot',
    description: 'Get instant answers to your career questions from our intelligent AI chatbot.',
  },
];

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-24">
      <section className="text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-primary">
          Find Your Future with CareerCompass AI
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Navigate the complexities of career choices with clarity and confidence. Our AI-driven platform analyzes your unique potential to illuminate the path to your ideal career.
        </p>
        <div className="mt-8">
          <Button asChild size="lg" className="text-lg font-semibold shadow-lg transition-transform transform hover:scale-105">
            <Link href="/get-started">Get Started Now</Link>
          </Button>
        </div>
      </section>

      <section className="mt-24">
        <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <Card key={feature.title} className="text-center bg-card/80 backdrop-blur-sm border-border/20 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="flex items-center justify-center">
                <div className="p-4 bg-primary/10 rounded-full">
                  {feature.icon}
                </div>
              </CardHeader>
              <CardContent>
                <CardTitle className="text-xl font-semibold mb-2">{feature.title}</CardTitle>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
