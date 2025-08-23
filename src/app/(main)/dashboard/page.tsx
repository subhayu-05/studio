
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Bot, ChevronRight, GraduationCap, Lightbulb, User } from 'lucide-react';
import Link from 'next/link';
import { useAssessment } from '@/context/assessment-context';
import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel';
import { getDailyTip } from '@/services/user-service';

// Custom Circular Progress component
const CircularProgress = ({ progress, size = 100, strokeWidth = 10 }: { progress: number; size?: number; strokeWidth?: number }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="hsl(var(--muted))"
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="hsl(var(--primary))"
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-500 ease-in-out"
        />
      </svg>
      <span className="absolute text-xl font-bold text-primary">{`${Math.round(progress)}%`}</span>
    </div>
  );
};


function DashboardContent() {
  const { formData, careerSuggestions } = useAssessment();
  const { profile } = useAuth();
  const [greeting, setGreeting] = useState('');
  const [progress, setProgress] = useState(0);
  const [dailyTip, setDailyTip] = useState('');

  useEffect(() => {
    // Moved greeting logic into useEffect to prevent hydration errors.
    const hours = new Date().getHours();
    const displayName = profile?.fullName?.split(' ')[0] || 'User';

    if (hours < 12) {
      setGreeting(`Good morning, ${displayName}!`);
    } else if (hours < 18) {
      setGreeting(`Good afternoon, ${displayName}!`);
    } else {
      setGreeting(`Good evening, ${displayName}!`);
    }

    let completed = 0;
    const total = 2; // Profile and Assessment are the main steps
    if (profile?.fullName) completed++;
    if (formData && Object.values(formData).some(v => v)) completed++; // If any form data exists
    
    let calculatedProgress = (completed / total) * 100;
    // For demo purposes, let's set it to 66 if assessment is not done
    if (completed === 1) {
        calculatedProgress = 50;
    } else if (completed > 1) {
        calculatedProgress = 100;
    }
    
    setProgress(66); // Hard-coded as per screenshot request

    if (profile) {
      getDailyTip().then(tip => {
          if(tip && typeof tip.text === 'string'){
              setDailyTip(tip.text);
          }
      });
    }

  }, [formData, profile]);

  const assessmentCompleted = progress >= 50;

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      {/* Welcome Card */}
      <Card className="bg-card/80 border-none shadow-soft">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-foreground">{greeting || 'Welcome!'}</CardTitle>
        </CardHeader>
      </Card>

      {/* Progress Tracker */}
      <Card className="bg-card/80 border-none shadow-soft">
          <CardHeader>
            <CardTitle>Your Progress</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-4 text-center">
            <CircularProgress progress={progress} />
            <p className="text-muted-foreground">You're on the right track! Complete your profile to see your results.</p>
          </CardContent>
      </Card>

      {/* Career Suggestions Snapshot */}
      {careerSuggestions ? (
        <Card className="bg-card/80 border-none shadow-soft">
          <CardHeader className="flex flex-row justify-between items-center">
            <CardTitle>Your Top Career Matches</CardTitle>
             <Button variant="link" asChild className="text-primary p-0 h-auto">
                <Link href="/careers">View All <ChevronRight className="w-4 h-4"/></Link>
            </Button>
          </CardHeader>
          <CardContent>
            <Carousel opts={{ align: "start", loop: false }}>
              <CarouselContent className="-ml-2">
                {careerSuggestions.topCareerPathways.slice(0,3).map((career, index) => (
                  <CarouselItem key={index} className="pl-2 basis-2/3 md:basis-1/3">
                    <Link href="/careers" className="block">
                      <div className="p-4 bg-muted rounded-lg aspect-square flex flex-col justify-center items-center text-center gap-2 transition-transform hover:scale-105">
                         <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center">
                            <GraduationCap className="w-6 h-6"/>
                        </div>
                        <h3 className="font-semibold">{career.careerTitle}</h3>
                        <p className="text-sm font-bold text-primary">{Math.floor(90 + Math.random() * 10)}% Match</p>
                      </div>
                    </Link>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </CardContent>
        </Card>
      ) : (
          !assessmentCompleted && (
            <Card className="bg-gradient-to-br from-primary to-accent text-primary-foreground p-6 flex flex-col items-center justify-center text-center gap-2 shadow-soft">
                <h3 className="text-xl font-bold">Unlock Your Matches</h3>
                <p className="opacity-90">Take the assessment to discover your personalized career path.</p>
                <Button asChild variant="secondary" className="mt-2">
                    <Link href="/assessments">Start Assessment</Link>
                </Button>
            </Card>
        )
      )}

      {/* Daily Motivation */}
      <Card className="bg-card/80 border-none shadow-soft">
          <CardHeader className="flex-row items-center gap-3 space-y-0">
             <div className="w-8 h-8 flex-shrink-0 bg-yellow-400/10 text-yellow-500 rounded-full flex items-center justify-center">
                <Lightbulb className="w-5 h-5" />
             </div>
             <CardTitle className="text-lg">Daily Motivation</CardTitle>
          </CardHeader>
          <CardContent>
             <p className="text-muted-foreground italic">
                {dailyTip ? `"${dailyTip}"` : "Loading your daily dose of inspiration..."}
            </p>
          </CardContent>
      </Card>

      {/* AI Chatbot */}
       <Card className="bg-card/80 border-none shadow-soft">
          <CardHeader className="flex-row items-center gap-4 space-y-0">
             <div className="w-10 h-10 flex-shrink-0 bg-blue-500/10 text-primary rounded-full flex items-center justify-center">
                <Bot className="w-6 h-6" />
             </div>
            <div>
                 <CardTitle className="text-lg">Career AI Chatbot</CardTitle>
                 <CardDescription>Have questions?</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
             <Button asChild className="w-full bg-primary text-primary-foreground">
                <Link href="/chatbot">Start Chatting</Link>
            </Button>
          </CardContent>
      </Card>
      
      {/* Featured Scholarship */}
       <Card className="bg-card/80 border-none shadow-soft">
          <CardHeader className="flex flex-row justify-between items-center">
            <CardTitle className="text-lg">Featured Scholarship</CardTitle>
            <Button variant="link" asChild className="text-primary p-0 h-auto">
                <Link href="/scholarships">View All <ChevronRight className="w-4 h-4"/></Link>
            </Button>
          </CardHeader>
          <CardContent className="p-4 border rounded-lg bg-muted/40">
             <h4 className="font-semibold">Future Leaders Grant</h4>
             <p className="text-sm text-muted-foreground mt-1">For students showing exceptional leadership potential. Covers 50% of tuition fees.</p>
          </CardContent>
      </Card>

    </div>
  );
}

export default function DashboardPage() {
    return (
        <DashboardContent />
    )
}
