
'use client';

import { analyzeUserProfile } from "@/ai/flows/analyze-user-profile";
import { type AnalyzeUserProfileOutput } from "@/lib/profile-types";
import { useAuth } from "@/hooks/use-auth";
import { getUserData } from "@/services/user-service";
import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "../ui/button";
import Link from "next/link";
import { CheckCircle, AlertTriangle, Lightbulb, Target, BookOpen, ExternalLink, User, Milestone, Trophy } from "lucide-react";
import { Skeleton } from "../ui/skeleton";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";

function SectionCard({ icon, title, children, className }: { icon: React.ReactNode, title: string, children: React.ReactNode, className?: string }) {
    return (
        <Card className={`shadow-lg bg-card/50 backdrop-blur-lg border-border/20 ${className}`}>
            <CardHeader className="flex flex-row items-center gap-4 space-y-0 p-4 sm:p-6">
                <div className="p-3 bg-accent/10 rounded-full text-accent">{icon}</div>
                <CardTitle className="text-xl sm:text-2xl">{title}</CardTitle>
            </CardHeader>
            <CardContent className="p-4 sm:p-6 text-muted-foreground">
                {children}
            </CardContent>
        </Card>
    );
}

function ProfileSkeleton() {
    return (
        <div className="space-y-8 animate-pulse">
            <div className="text-center">
                <Skeleton className="h-10 w-3/4 mx-auto" />
                <Skeleton className="h-6 w-1/2 mx-auto mt-4" />
            </div>
            <Card>
                <CardHeader><Skeleton className="h-6 w-48" /></CardHeader>
                <CardContent className="space-y-4">
                    <Skeleton className="h-5 w-full" />
                    <Skeleton className="h-5 w-5/6" />
                    <Skeleton className="h-5 w-full" />
                </CardContent>
            </Card>
             <Card>
                <CardHeader><Skeleton className="h-6 w-48" /></CardHeader>
                <CardContent className="space-y-4">
                    <Skeleton className="h-5 w-full" />
                    <Skeleton className="h-5 w-5/6" />
                </CardContent>
            </Card>
        </div>
    )
}

export function ProfileDisplay() {
    const { user } = useAuth();
    const [analysis, setAnalysis] = useState<AnalyzeUserProfileOutput | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (user) {
            setIsLoading(true);
            getUserData(user.uid).then(userData => {
                if (userData && Object.keys(userData).length > 3) { // Check if profile has more than just metadata
                    analyzeUserProfile({ profileData: userData }).then(result => {
                        setAnalysis(result);
                        setIsLoading(false);
                    }).catch(err => {
                        console.error("Error analyzing profile:", err);
                        setAnalysis(null);
                        setIsLoading(false);
                    })
                } else {
                    // User exists but has no assessment data
                    setAnalysis(null);
                    setIsLoading(false);
                }
            }).catch(err => {
                console.error("Error fetching user data:", err);
                setAnalysis(null);
                setIsLoading(false);
            });
        } else if (user === null) {
            // User is logged out
            setIsLoading(false);
        }
    }, [user]);

    if (isLoading) {
        return <ProfileSkeleton />;
    }
    
    if (!analysis) {
        return (
             <div className="container mx-auto text-center py-16 sm:py-24 px-4">
                <h2 className="text-2xl sm:text-3xl font-bold">Your Profile Analysis Awaits</h2>
                <p className="mt-4 text-base sm:text-lg text-muted-foreground">
                    Complete your assessment to unlock personalized insights and recommendations.
                </p>
                <Button asChild size="lg" className="mt-8 bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg w-full sm:w-auto">
                    <Link href="/assessments">Start Assessment</Link>
                </Button>
            </div>
        )
    }

    return (
        <div className="space-y-8">
            <div className="mb-8 sm:mb-12">
                <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">Your Profile Hub</h1>
                <p className="mt-4 max-w-3xl text-base sm:text-lg text-muted-foreground">
                   Here's a complete overview of your profile, readiness for your goals, and actionable steps to improve.
                </p>
            </div>

            {analysis.issuesToFix && analysis.issuesToFix.length > 0 && (
                 <Alert variant="destructive">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertTitle>Issues to Fix</AlertTitle>
                    <AlertDescription>
                        <ul className="list-disc list-inside">
                           {analysis.issuesToFix.map((issue: string, index: number) => <li key={index}>{issue}</li>)}
                        </ul>
                         <Button asChild variant="link" className="p-0 h-auto mt-2">
                           <Link href="/assessments">Update Your Profile</Link>
                        </Button>
                    </AlertDescription>
                </Alert>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                 <div className="lg:col-span-2 space-y-8">
                    <SectionCard icon={<User className="w-6 h-6 sm:w-8 sm:h-8"/>} title="Profile Summary">
                        <div className="space-y-4">
                            {analysis.summary.map((section: {section: string, details: string[]}, index: number) => (
                                <div key={index}>
                                    <h4 className="font-semibold text-foreground">{section.section}</h4>
                                    <ul className="list-disc list-inside ml-4 text-sm">
                                        {section.details.map((detail, i) => <li key={i}>{detail}</li>)}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </SectionCard>
                    <SectionCard icon={<Milestone className="w-6 h-6 sm:w-8 sm:h-8"/>} title="Readiness & Gaps">
                        <div className="space-y-6">
                            {analysis.readiness.map((item: {role: string, score: number, gaps: string[]}, index: number) => (
                                <div key={index}>
                                    <div className="flex justify-between items-center mb-2">
                                        <h4 className="font-semibold text-foreground text-lg">{item.role}</h4>
                                        <Badge variant="default" className="text-lg">{item.score}/100</Badge>
                                    </div>
                                    <Progress value={item.score} className="h-3"/>
                                    <div className="mt-4 space-y-2">
                                        <p className="font-semibold">Top 3 Gaps to Address:</p>
                                        <ul className="list-decimal list-inside ml-4 space-y-1 text-sm">
                                            {item.gaps.map((gap: string, i: number) => <li key={i}>{gap}</li>)}
                                        </ul>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </SectionCard>
                     <SectionCard icon={<Trophy className="w-6 h-6 sm:w-8 sm:h-8"/>} title="Personalized Offers">
                         <ul className="space-y-4 text-sm sm:text-base">
                            {analysis.offers.map((offer: {title: string, why: string, effort: string, action: {label: string, url: string}}, index: number) => (
                                <li key={index} className="flex items-start gap-4 p-4 rounded-lg bg-muted/50">
                                    <div className="p-2 bg-primary/10 rounded-full text-primary mt-1">
                                      <BookOpen className="w-6 h-6"/>
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-semibold text-foreground">{offer.title}</h4>
                                        <p className="text-sm mt-1">{offer.why}</p>
                                        <p className="text-xs mt-2 font-medium text-primary">Effort: {offer.effort}</p>
                                    </div>
                                     <Button asChild size="sm" variant="outline">
                                        <a href={offer.action.url} target="_blank" rel="noopener noreferrer">{offer.action.label} <ExternalLink className="ml-2 w-3 h-3" /></a>
                                    </Button>
                                </li>
                            ))}
                        </ul>
                    </SectionCard>
                </div>
                 <div className="lg:col-span-1 space-y-8 lg:sticky top-24">
                     <SectionCard icon={<Lightbulb className="w-6 h-6 sm:w-8 sm:h-8"/>} title="Your IKIGAI">
                        <div className="space-y-3">
                           <div>
                                <h4 className="font-bold text-foreground">You Love:</h4>
                                <p className="text-sm">{analysis.ikigai.love}</p>
                           </div>
                            <div>
                                <h4 className="font-bold text-foreground">You're Good At:</h4>
                                <p className="text-sm">{analysis.ikigai.goodAt}</p>
                           </div>
                           <div>
                                <h4 className="font-bold text-foreground">The World Needs:</h4>
                                <p className="text-sm">{analysis.ikigai.needs}</p>
                           </div>
                           <div>
                                <h4 className="font-bold text-foreground">You Can Be Paid For:</h4>
                                <p className="text-sm">{analysis.ikigai.paidFor}</p>
                           </div>
                           <div className="pt-4 border-t">
                                <h4 className="font-bold text-foreground">Aligned Role Themes:</h4>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {analysis.ikigai.themes.map((theme: string, i: number) => (
                                        <Badge key={i} variant="secondary">{theme}</Badge>
                                    ))}
                                </div>
                           </div>
                        </div>
                    </SectionCard>
                    
                    {analysis.questions && analysis.questions.length > 0 && (
                         <SectionCard icon={<Target className="w-6 h-6 sm:w-8 sm:h-8"/>} title="Questions for You">
                            <p className="text-sm mb-4">Answering these will improve your recommendations:</p>
                             <ul className="list-disc list-inside space-y-2">
                                {analysis.questions.map((q: string, index: number) => <li key={index}>{q}</li>)}
                            </ul>
                            <Button asChild className="w-full mt-6">
                                <Link href="/assessments">Answer Now</Link>
                            </Button>
                        </SectionCard>
                    )}
                </div>

            </div>

        </div>
    );
}
