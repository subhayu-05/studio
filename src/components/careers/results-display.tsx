'use client';

import { useAssessment } from "@/context/assessment-context";
import { Button } from "../ui/button";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Award, BookOpen, Briefcase, Lightbulb, TrendingUp, User } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion";
import { IkigaiVisualization } from "./ikigai-visualization";
import { ResultsSkeleton } from "./results-skeleton";

function SectionCard({ icon, title, children }: { icon: React.ReactNode, title: string, children: React.ReactNode }) {
    return (
        <Card className="shadow-lg bg-card/50 backdrop-blur-lg border-border/20">
            <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                <div className="p-3 bg-accent/10 rounded-full text-accent">{icon}</div>
                <CardTitle>{title}</CardTitle>
            </CardHeader>
            <CardContent>
                {children}
            </CardContent>
        </Card>
    );
}

export function ResultsDisplay() {
    const { careerSuggestions, alternativeCareers, formData, isLoading } = useAssessment();

    if (isLoading) {
        return <ResultsSkeleton />;
    }

    if (!careerSuggestions || !formData) {
        return (
            <div className="container mx-auto text-center py-24">
                <h2 className="text-3xl font-bold">Your Career Report Awaits</h2>
                <p className="mt-4 text-lg text-muted-foreground">
                    Complete the assessment to unlock your personalized AI-driven career insights.
                </p>
                <Button asChild size="lg" className="mt-8 bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg">
                    <Link href="/get-started">Get Started</Link>
                </Button>
            </div>
        );
    }
    
    return (
        <div className="container mx-auto max-w-7xl px-4 py-12">
            <div className="mb-12">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">Your Personalized Career Report</h1>
                <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
                    Powered by AI, here are career insights tailored to your unique profile and aspirations.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                <div className="lg:col-span-3 space-y-8">
                    <IkigaiVisualization />
                </div>
                 <div className="lg:col-span-2 space-y-8">
                    <SectionCard icon={<Briefcase className="w-8 h-8"/>} title="Recommended Career Pathways">
                         <Accordion type="single" collapsible className="w-full">
                            {careerSuggestions.careerPathways.map((path, index) => (
                                <AccordionItem value={`item-${index}`} key={index}>
                                    <AccordionTrigger className="text-lg font-semibold">{path}</AccordionTrigger>
                                    <AccordionContent className="text-base text-muted-foreground">
                                        This career aligns with your profile based on your skills in {formData.skills.toLowerCase()} and interest in {formData.interests.toLowerCase()}. It offers potential for growth and aligns with your stated values.
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </SectionCard>

                     <SectionCard icon={<Lightbulb className="w-8 h-8"/>} title="Unconventional Career Options">
                        <p className="text-muted-foreground mb-4">Thinking outside the box, here are some unique paths that might suit you:</p>
                        <ul className="space-y-4">
                            {alternativeCareers?.alternativeCareers.map((career, index) => (
                                <li key={index} className="p-4 bg-background/70 rounded-lg border">
                                    <h4 className="font-semibold text-lg">{career.careerName}</h4>
                                    <p className="text-muted-foreground">{career.careerDescription}</p>
                                </li>
                            ))}
                        </ul>
                    </SectionCard>
                </div>
                
                <div className="lg:col-span-1 space-y-8 sticky top-24">
                    <SectionCard icon={<User className="w-8 h-8"/>} title="Your Profile Summary">
                        <div className="space-y-2 text-sm">
                            <p><strong>MBTI Type:</strong> <span className="font-semibold text-primary">{formData.mbtiType.toUpperCase()}</span></p>
                            <p><strong>Academics:</strong> {formData.academicPerformance}</p>
                            <p><strong>Interests:</strong> {formData.interests}</p>
                            <p><strong>Skills:</strong> {formData.skills}</p>
                        </div>
                    </SectionCard>

                    <SectionCard icon={<BookOpen className="w-8 h-8"/>} title="Relevant Courses">
                        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                            {careerSuggestions.relevantCourses.map((course, index) => <li key={index}>{course}</li>)}
                        </ul>
                    </SectionCard>

                    <SectionCard icon={<Award className="w-8 h-8"/>} title="Scholarship Opportunities">
                        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                            {careerSuggestions.scholarshipOpportunities.map((scholarship, index) => <li key={index}>{scholarship}</li>)}
                        </ul>
                    </SectionCard>

                    <SectionCard icon={<TrendingUp className="w-8 h-8"/>} title="Demand Forecasts">
                        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                            {careerSuggestions.demandForecasts.map((forecast, index) => <li key={index}>{forecast}</li>)}
                        </ul>
                    </SectionCard>
                </div>
            </div>
        </div>
    );
}