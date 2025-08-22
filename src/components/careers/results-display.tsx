
'use client';

import { useAssessment } from "@/context/assessment-context";
import { Button } from "../ui/button";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Award, BookOpen, Briefcase, CalendarDays, DollarSign, Lightbulb, Sparkles, Star, TrendingUp, User } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion";
import { IkigaiVisualization } from "./ikigai-visualization";
import { ResultsSkeleton } from "./results-skeleton";
import { Badge } from "../ui/badge";

function SectionCard({ icon, title, children, className }: { icon: React.ReactNode, title: string, children: React.ReactNode, className?: string }) {
    return (
        <Card className={`shadow-lg bg-card/50 backdrop-blur-lg border-border/20 ${className}`}>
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
    const { careerSuggestions, formData, isLoading } = useAssessment();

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

    const mainstreamCareers = careerSuggestions.topCareerPathways.filter(c => !c.isUnconventional);
    const unconventionalCareers = careerSuggestions.topCareerPathways.filter(c => c.isUnconventional);
    
    return (
        <div className="container mx-auto max-w-7xl px-4 py-12">
            <div className="mb-12">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">Your Personalized Career Report</h1>
                <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
                    Powered by AI, here are career insights tailored to your unique profile and aspirations.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                 <div className="lg:col-span-2 space-y-8">
                    <SectionCard icon={<User className="w-8 h-8"/>} title="Your Profile Summary">
                         <p className="text-muted-foreground whitespace-pre-wrap">{careerSuggestions.summaryProfile}</p>
                    </SectionCard>

                    <SectionCard icon={<Briefcase className="w-8 h-8"/>} title="Recommended Career Pathways">
                         <Accordion type="single" collapsible className="w-full">
                            {mainstreamCareers.map((path, index) => (
                                <AccordionItem value={`item-${index}`} key={index}>
                                    <AccordionTrigger className="text-lg font-semibold">{path.careerTitle}</AccordionTrigger>
                                    <AccordionContent className="space-y-4 text-base text-muted-foreground">
                                        <p>{path.fitReason}</p>
                                        <div className="flex flex-wrap gap-4 text-sm">
                                            <div className="flex items-center gap-2"><Star className="w-4 h-4 text-yellow-500" /> <div><span className="font-semibold">Skills:</span> {path.skillsNeeded.join(', ')}</div></div>
                                            <div className="flex items-center gap-2"><DollarSign className="w-4 h-4 text-green-500" /> <div><span className="font-semibold">Salary:</span> {path.salaryPotential}</div></div>
                                            <div className="flex items-center gap-2"><TrendingUp className="w-4 h-4 text-blue-500" /> <div><span className="font-semibold">Demand:</span> <Badge variant={path.demandOutlook === 'High' ? 'default' : path.demandOutlook === 'Medium' ? 'secondary' : 'destructive'} className="capitalize">{path.demandOutlook}</Badge></div></div>
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </SectionCard>

                     <SectionCard icon={<Lightbulb className="w-8 h-8"/>} title="Unconventional Career Options">
                        <p className="text-muted-foreground mb-4">Thinking outside the box, here are some unique paths that might suit you:</p>
                        <Accordion type="single" collapsible className="w-full">
                            {unconventionalCareers.map((path, index) => (
                                <AccordionItem value={`item-unconventional-${index}`} key={index}>
                                    <AccordionTrigger className="text-lg font-semibold">{path.careerTitle}</AccordionTrigger>
                                     <AccordionContent className="space-y-4 text-base text-muted-foreground">
                                        <p>{path.fitReason}</p>
                                        <div className="flex flex-wrap gap-4 text-sm">
                                            <div className="flex items-center gap-2"><Star className="w-4 h-4 text-yellow-500" /> <div><span className="font-semibold">Skills:</span> {path.skillsNeeded.join(', ')}</div></div>
                                            <div className="flex items-center gap-2"><DollarSign className="w-4 h-4 text-green-500" /> <div><span className="font-semibold">Salary:</span> {path.salaryPotential}</div></div>
                                            <div className="flex items-center gap-2"><TrendingUp className="w-4 h-4 text-blue-500" /> <div><span className="font-semibold">Demand:</span> <Badge variant={path.demandOutlook === 'High' ? 'default' : path.demandOutlook === 'Medium' ? 'secondary' : 'destructive'} className="capitalize">{path.demandOutlook}</Badge></div></div>
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </SectionCard>
                    
                     <SectionCard icon={<CalendarDays className="w-8 h-8"/>} title="5-Year Career Roadmap">
                        <p className="text-muted-foreground whitespace-pre-wrap">{careerSuggestions.careerRoadmap}</p>
                    </SectionCard>

                     <SectionCard icon={<Sparkles className="w-8 h-8"/>} title="IKIGAI Alignment">
                        <p className="text-muted-foreground whitespace-pre-wrap">{careerSuggestions.ikigaiAlignment}</p>
                    </SectionCard>
                     <Card className="shadow-lg bg-gradient-to-r from-primary to-accent text-primary-foreground p-8">
                        <CardHeader className="p-0">
                           <CardTitle>A Note From Your AI Mentor</CardTitle>
                        </CardHeader>
                        <CardContent className="p-0 mt-4 text-lg">
                           <p className="whitespace-pre-wrap">{careerSuggestions.motivationalClosingNote}</p>
                        </CardContent>
                    </Card>

                </div>
                
                <div className="lg:col-span-1 space-y-8 sticky top-24">
                   <IkigaiVisualization />

                    <SectionCard icon={<BookOpen className="w-8 h-8"/>} title="Relevant Courses">
                        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                            {careerSuggestions.relevantCourses.map((course, index) => <li key={index}>{course}</li>)}
                        </ul>
                    </SectionCard>

                    <SectionCard icon={<Award className="w-8 h-8"/>} title="Scholarship & Aid">
                        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                            {careerSuggestions.scholarshipSuggestions.map((scholarship, index) => <li key={index}>{scholarship}</li>)}
                        </ul>
                    </SectionCard>
                </div>
            </div>
        </div>
    );
}
