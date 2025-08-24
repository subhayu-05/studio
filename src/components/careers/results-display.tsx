
'use client';

import { useAssessment } from "@/context/assessment-context";
import { Button } from "../ui/button";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Award, BookOpen, Briefcase, CalendarDays, Code, DollarSign, Gift, Globe, Group, Handshake, Lightbulb, LinkIcon, Mic, Sparkles, Star, Telescope, TrendingUp, User } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion";
import { IkigaiVisualization } from "./ikigai-visualization";
import { ResultsSkeleton } from "./results-skeleton";
import { Badge } from "../ui/badge";

function SectionCard({ icon, title, children, className }: { icon: React.ReactNode, title: string, children: React.ReactNode, className?: string }) {
    return (
        <Card className={`shadow-lg bg-card/50 backdrop-blur-lg border-border/20 ${className}`}>
            <CardHeader className="flex flex-row items-center gap-4 space-y-0 p-4 sm:p-6">
                <div className="p-3 bg-accent/10 rounded-full text-accent">{icon}</div>
                <CardTitle className="text-xl sm:text-2xl">{title}</CardTitle>
            </CardHeader>
            <CardContent className="p-4 sm:p-6">
                {children}
            </CardContent>
        </Card>
    );
}

function CareerPathwayAccordion({ pathways }: { pathways: any[] }) {
    return (
        <Accordion type="single" collapsible className="w-full">
            {pathways.map((path, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                    <AccordionTrigger className="text-base sm:text-lg font-semibold text-left">{path.careerTitle}</AccordionTrigger>
                    <AccordionContent className="space-y-4 text-sm sm:text-base text-muted-foreground">
                        <p>{path.fitReason}</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                            <div className="flex items-start gap-2"><Star className="w-4 h-4 text-yellow-500 flex-shrink-0 mt-1" /> <div><span className="font-semibold text-foreground">Skills:</span> {path.skillsNeeded.join(', ')}</div></div>
                            <div className="flex items-start gap-2"><DollarSign className="w-4 h-4 text-green-500 flex-shrink-0 mt-1" /> <div><span className="font-semibold text-foreground">Salary (INR):</span> {path.salaryPotential}</div></div>
                            <div className="flex items-start gap-2"><TrendingUp className="w-4 h-4 text-blue-500 flex-shrink-0 mt-1" /> <div><span className="font-semibold text-foreground">Demand:</span> <Badge variant={path.demandOutlook === 'High' ? 'default' : path.demandOutlook === 'Medium' ? 'secondary' : 'destructive'} className="capitalize">{path.demandOutlook}</Badge></div></div>
                            <div className="flex items-start gap-2"><Globe className="w-4 h-4 text-purple-500 flex-shrink-0 mt-1" /> <div><span className="font-semibold text-foreground">High Demand In:</span> {path.countriesWithHighDemand.join(', ')}</div></div>
                        </div>
                    </AccordionContent>
                </AccordionItem>
            ))}
        </Accordion>
    );
}

const offerIcons = {
    'Course': <BookOpen className="w-6 h-6 sm:w-8 sm:h-8" />,
    'Tool': <Telescope className="w-6 h-6 sm:w-8 sm:h-8" />,
    'Workshop': <Group className="w-6 h-6 sm:w-8 sm:h-8" />,
    'Mentorship': <Handshake className="w-6 h-6 sm:w-8 sm:h-8" />,
    'Competition': <Award className="w-6 h-6 sm:w-8 sm:h-8" />,
    'default': <Gift className="w-6 h-6 sm:w-8 sm:h-8" />
};

function getOfferIcon(category: string) {
    return offerIcons[category as keyof typeof offerIcons] || offerIcons['default'];
}


export function ResultsDisplay() {
    const { careerSuggestions, formData, isLoading } = useAssessment();

    if (isLoading) {
        return <ResultsSkeleton />;
    }

    if (!careerSuggestions || !formData) {
        return (
            <div className="container mx-auto text-center py-16 sm:py-24 px-4">
                <h2 className="text-2xl sm:text-3xl font-bold">Your Career Report Awaits</h2>
                <p className="mt-4 text-base sm:text-lg text-muted-foreground">
                    Complete the assessment to unlock your personalized AI-driven career insights.
                </p>
                <Button asChild size="lg" className="mt-8 bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg w-full sm:w-auto">
                    <Link href="/get-started">Get Started</Link>
                </Button>
            </div>
        );
    }

    const mainstreamCareers = careerSuggestions.topCareerPathways.filter(c => !c.isUnconventional);
    const unconventionalCareers = careerSuggestions.topCareerPathways.filter(c => c.isUnconventional);
    
    return (
        <div className="container mx-auto max-w-7xl px-4 py-8 sm:py-12">
            <div className="mb-8 sm:mb-12">
                <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">Your Personalized Career Report</h1>
                <p className="mt-4 max-w-3xl text-base sm:text-lg text-muted-foreground">
                    Powered by AI, here are career insights tailored to your unique profile and aspirations.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                 <div className="lg:col-span-2 space-y-8">
                    <SectionCard icon={<User className="w-6 h-6 sm:w-8 sm:h-8"/>} title="Your Profile Summary">
                         <p className="text-muted-foreground whitespace-pre-wrap text-sm sm:text-base">{careerSuggestions.summaryProfile}</p>
                    </SectionCard>

                    <SectionCard icon={<Briefcase className="w-6 h-6 sm:w-8 sm:h-8"/>} title="Recommended Career Pathways">
                        <CareerPathwayAccordion pathways={mainstreamCareers} />
                    </SectionCard>

                     <SectionCard icon={<Lightbulb className="w-6 h-6 sm:w-8 sm:h-8"/>} title="Unconventional Career Options">
                        <p className="text-muted-foreground mb-4 text-sm sm:text-base">Thinking outside the box, here are some unique paths that might suit you:</p>
                        <CareerPathwayAccordion pathways={unconventionalCareers} />
                    </SectionCard>
                    
                     <SectionCard icon={<CalendarDays className="w-6 h-6 sm:w-8 sm:h-8"/>} title="5-Year Career Roadmap">
                        <p className="text-muted-foreground whitespace-pre-wrap text-sm sm:text-base">{careerSuggestions.careerRoadmap}</p>
                    </SectionCard>
                    
                    <SectionCard icon={<Gift className="w-6 h-6 sm:w-8 sm:h-8"/>} title="Special Student Offers">
                        <ul className="space-y-4 text-muted-foreground text-sm sm:text-base">
                            {careerSuggestions.specialStudentOffers.map((offer, index) => (
                                <li key={index} className="flex items-start gap-4">
                                    <div className="p-2 bg-primary/10 rounded-full text-primary mt-1">
                                      {getOfferIcon(offer.category)}
                                    </div>
                                    <div>
                                        <a href={offer.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-foreground hover:text-primary hover:underline transition-colors">
                                            {offer.title}
                                        </a>
                                        <p className="text-sm">{offer.description}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </SectionCard>

                     <SectionCard icon={<Sparkles className="w-6 h-6 sm:w-8 sm:h-8"/>} title="IKIGAI Alignment">
                        <p className="text-muted-foreground whitespace-pre-wrap text-sm sm:text-base">{careerSuggestions.ikigaiAlignment}</p>
                    </SectionCard>
                     <Card className="shadow-lg bg-gradient-to-r from-primary to-accent text-primary-foreground p-6 sm:p-8">
                        <CardHeader className="p-0">
                           <CardTitle className="text-xl sm:text-2xl">A Note From Your AI Mentor</CardTitle>
                        </CardHeader>
                        <CardContent className="p-0 mt-4 text-base sm:text-lg">
                           <p className="whitespace-pre-wrap">{careerSuggestions.motivationalClosingNote}</p>
                        </CardContent>
                    </Card>

                </div>
                
                <div className="lg:col-span-1 space-y-8 lg:sticky top-24">
                   <IkigaiVisualization />

                    <SectionCard icon={<BookOpen className="w-6 h-6 sm:w-8 sm:h-8"/>} title="Relevant Courses">
                         <ul className="space-y-3 text-muted-foreground text-sm sm:text-base">
                            {careerSuggestions.relevantCourses.map((course, index) => (
                                <li key={index} className="flex items-start gap-3">
                                    <LinkIcon className="w-4 h-4 mt-1 text-primary flex-shrink-0" />
                                    <div>
                                        <a href={course.url} target="_blank" rel="noopener noreferrer" className="hover:text-primary hover:underline transition-colors">
                                            {course.name}
                                        </a>
                                        {course.details && <p className="text-xs text-muted-foreground">{course.details}</p>}
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </SectionCard>

                    <SectionCard icon={<Award className="w-6 h-6 sm:w-8 sm:h-8"/>} title="Scholarship & Aid">
                        <ul className="space-y-3 text-muted-foreground text-sm sm:text-base">
                            {careerSuggestions.scholarshipSuggestions.map((scholarship, index) => (
                                <li key={index} className="flex flex-col">
                                    <span className="font-semibold text-foreground">{scholarship.name}</span>
                                    <p className="text-sm">{scholarship.details}</p>
                                </li>
                            ))}
                        </ul>
                    </SectionCard>
                </div>
            </div>
        </div>
    );
}
