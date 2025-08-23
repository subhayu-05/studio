
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Check, ClipboardList, GraduationCap, Lightbulb, MessageSquare, School, User, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useAssessment } from '@/context/assessment-context';
import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { Progress } from '@/components/ui/progress';
import { DailyTipWidget } from '@/components/dashboard/daily-tip-widget';
import { getUpcomingSession } from '@/services/user-service';

const QuickLink = ({ href, icon: Icon, label }: { href: string; icon: React.ElementType; label: string }) => (
    <Link href={href} className="flex flex-col items-center justify-center gap-2 p-4 bg-muted/50 hover:bg-muted rounded-lg transition-colors">
        <Icon className="w-8 h-8 text-primary" />
        <span className="text-sm font-medium text-center">{label}</span>
    </Link>
);


function DashboardContent() {
  const { formData, careerSuggestions } = useAssessment();
  const { user, profile } = useAuth();
  const [greeting, setGreeting] = useState('');
  const [progress, setProgress] = useState(0);
  const [upcomingSession, setUpcomingSession] = useState<any>(null);

  useEffect(() => {
    const hours = new Date().getHours();
    const displayName = profile?.fullName?.split(' ')[0] || 'User';

    if (hours < 12) {
      setGreeting(`Good morning, ${displayName}!`);
    } else if (hours < 18) {
      setGreeting(`Good afternoon, ${displayName}!`);
    } else {
      setGreeting(`Good evening, ${displayName}.`);
    }
  }, [profile]);

  useEffect(() => {
    let completed = 0;
    const total = 3;
    if (profile?.fullName) completed++;
    if (formData && Object.values(formData).every(v => v)) completed++;
    if (careerSuggestions) completed++;
    setProgress((completed / total) * 100);

    if (user) {
        getUpcomingSession(user.uid).then(setUpcomingSession);
    }

  }, [formData, careerSuggestions, profile, user]);

  const assessmentCompleted = progress >= 66;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 xl:col-span-3 space-y-6">
          {/* Welcome Card */}
          <Card className="bg-card/60 backdrop-blur-sm">
            <CardHeader className="flex flex-row justify-between items-center">
              <div>
                <CardTitle className="text-2xl">{greeting}</CardTitle>
                <CardDescription>Ready to shape your future?</CardDescription>
              </div>
               <Button asChild>
                    <Link href="/assessments">Update Profile</Link>
                </Button>
            </CardHeader>
          </Card>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Progress Tracker */}
            <Card className="bg-card/60 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Your Progress</CardTitle>
                <CardDescription>Follow these steps to unlock your potential.</CardDescription>
              </CardHeader>
              <CardContent>
                <Progress value={progress} className="mb-4" />
                <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2"><Check className={`w-4 h-4 rounded-full p-0.5 ${progress > 0 ? 'bg-green-500 text-white' : 'bg-muted'}`} /> Complete Your Profile</li>
                    <li className="flex items-center gap-2"><Check className={`w-4 h-4 rounded-full p-0.5 ${progress >= 66 ? 'bg-green-500 text-white' : 'bg-muted'}`} /> Take The Assessment</li>
                    <li className="flex items-center gap-2"><Check className={`w-4 h-4 rounded-full p-0.5 ${progress === 100 ? 'bg-green-500 text-white' : 'bg-muted'}`} /> View Your Career Pathway</li>
                </ul>
              </CardContent>
            </Card>

             {/* Career Suggestions Snapshot */}
             {careerSuggestions ? (
                <Card className="bg-card/60 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle>Top Career Suggestions</CardTitle>
                        <CardDescription>Here are a few paths that match your profile.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-3">
                            {careerSuggestions.topCareerPathways.slice(0, 3).map(career => (
                                <li key={career.careerTitle} className="flex items-center justify-between">
                                    <span className="font-medium">{career.careerTitle}</span>
                                    <Badge variant="secondary">{career.demandOutlook}</Badge>
                                </li>
                            ))}
                        </ul>
                         <Button asChild className="w-full mt-4">
                            <Link href="/careers">See Full Pathway <ArrowRight className="ml-2" /></Link>
                        </Button>
                    </CardContent>
                </Card>
            ) : (
                <Card className="bg-card/60 backdrop-blur-sm flex flex-col justify-center items-center text-center p-6">
                    <GraduationCap className="w-12 h-12 text-muted-foreground mb-4" />
                    <CardTitle>Career Suggestions</CardTitle>
                    <CardDescription className="mb-4">Complete your assessment to see your personalized career suggestions.</CardDescription>
                     {!assessmentCompleted && (
                        <Button asChild>
                            <Link href="/assessments">Take Assessment</Link>
                        </Button>
                    )}
                </Card>
            )}

            {/* Assessment Reminder */}
            {!assessmentCompleted && (
                <Card className="md:col-span-2 bg-gradient-to-r from-primary/80 to-accent/80 text-primary-foreground p-6 flex flex-col md:flex-row items-center justify-between gap-4">
                    <div>
                        <h3 className="text-xl font-semibold">One Step Away!</h3>
                        <p className="opacity-90">Your personalized career report is waiting. Complete your assessment to unlock it.</p>
                    </div>
                    <Button asChild variant="secondary" className="flex-shrink-0">
                        <Link href="/assessments">Take Assessment Now</Link>
                    </Button>
                </Card>
            )}
          </div>
        </div>

        {/* Side Column */}
        <div className="lg:col-span-1 xl:col-span-1 space-y-6">
           <DailyTipWidget />

            <Card className="bg-card/60 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle>Mentor Session</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                {upcomingSession ? (
                    <div>
                        <p className="text-muted-foreground">Your next session is on:</p>
                        <p className="text-lg font-semibold">{new Date(upcomingSession.dateTime.seconds * 1000).toLocaleString()}</p>
                    </div>
                ) : (
                    <>
                    <p className="text-muted-foreground mb-4">Book a one-on-one chat with a career expert.</p>
                    <Button className="w-full">Book a Session</Button>
                    </>
                )}
                </CardContent>
            </Card>

            <Card className="bg-card/60 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle>Featured Scholarship</CardTitle>
                </CardHeader>
                <CardContent>
                     <div className="p-4 border rounded-lg bg-muted/40">
                        <h4 className="font-semibold">Future Leaders Grant</h4>
                        <p className="text-sm text-muted-foreground mt-1">For students showing exceptional leadership potential. Covers 50% of tuition fees.</p>
                    </div>
                    <Button variant="outline" className="w-full mt-4">View All</Button>
                </CardContent>
            </Card>
        </div>

        {/* Quick Links on bottom of main content for wider screens, or full width at bottom */}
        <div className="lg:col-span-3 xl:col-span-4">
             <Card className="bg-card/60 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle>Quick Links</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                    <QuickLink href="/assessments" icon={User} label="My Profile" />
                    <QuickLink href="/assessments" icon={ClipboardList} label="Assessments" />
                    <QuickLink href="/careers" icon={GraduationCap} label="Career Path" />
                    <QuickLink href="/scholarships" icon={School} label="Scholarships" />
                    <QuickLink href="/chatbot" icon={MessageSquare} label="Mentor Chat" />
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}

// Dummy badge component for snapshot
const Badge = ({ children, variant }: {children: React.ReactNode, variant: string}) => (
    <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${variant === 'secondary' ? 'bg-secondary text-secondary-foreground' : 'bg-primary text-primary-foreground'}`}>
        {children}
    </span>
);

export default function DashboardPage() {
    return (
        <DashboardContent />
    )
}
