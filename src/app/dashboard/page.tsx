
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CheckCircle2, Circle, FileText, LucideIcon, PenSquare } from 'lucide-react';
import Link from 'next/link';
import { useAssessment } from '@/context/assessment-context';
import { IkigaiVisualization } from '@/components/careers/ikigai-visualization';
import { useEffect, useState } from 'react';
import { Header } from '@/components/common/header';
import { Footer } from '@/components/common/footer';

const AssessmentCard = ({ title, status, href, icon: Icon }: { title: string, status: 'Completed' | 'Pending', href: string, icon: LucideIcon }) => (
  <Link href={href}>
    <Card className="h-full group hover:border-primary transition-colors duration-300 transform hover:-translate-y-1 hover:shadow-xl bg-card/60 backdrop-blur-sm">
      <CardContent className="p-4 sm:p-6 flex flex-col items-center text-center">
        <div className="flex items-center justify-center mb-4">
          <Icon className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors" />
        </div>
        <h3 className="font-semibold text-base sm:text-lg mb-2">{title}</h3>
        <div className="flex items-center gap-2 text-sm">
          {status === 'Completed' ? <CheckCircle2 className="w-5 h-5 text-green-500" /> : <Circle className="w-5 h-5 text-yellow-500" />}
          <span className={status === 'Completed' ? 'text-green-500' : 'text-yellow-500'}>{status}</span>
        </div>
      </CardContent>
    </Card>
  </Link>
);

function DashboardContent() {
  const { formData } = useAssessment();
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const hours = new Date().getHours();
    const displayName = 'User';

    if (hours < 12) {
      setGreeting(`Good morning, ${displayName}!`);
    } else if (hours < 18) {
      setGreeting(`Good afternoon, ${displayName}!`);
    } else {
      setGreeting(`Good evening, ${displayName}.`);
    }
  }, []);

  const hasCompletedAcademics = !!formData?.academicPerformance;
  const hasCompletedPsychological = !!formData?.mbtiType;
  const hasCompletedPhysical = !!formData?.physicalAbility;
  const hasCompletedFinancial = !!formData?.financialCapacity;


  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8 sm:mb-12">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">
          {greeting}
        </h1>
        <p className="mt-2 text-base sm:text-lg text-muted-foreground">
          You've taken the first step by setting up your academic profile. Let's continue building your path.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-8">
          <Card className="bg-card/60 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-xl sm:text-2xl">Your Next Step</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="mb-4 text-sm sm:text-base">
                Understanding your personality is crucial for finding a fulfilling career. The MBTI assessment will help us tailor suggestions to your unique traits.
              </CardDescription>
              <Button asChild size="lg" className="bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg hover:shadow-xl transition-shadow w-full sm:w-auto">
                <Link href="/assessments">Take the MBTI Test</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-card/60 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-xl sm:text-2xl">My Assessments Overview</CardTitle>
              <CardDescription className="text-sm sm:text-base">Complete all assessments to unlock your full career pathway.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-2 gap-4 sm:gap-6">
                <AssessmentCard title="Academics" status={hasCompletedAcademics ? "Completed" : "Pending"} href="/assessments" icon={FileText} />
                <AssessmentCard title="Psychological (MBTI)" status={hasCompletedPsychological ? "Completed" : "Pending"} href="/assessments" icon={PenSquare} />
                <AssessmentCard title="Physical & Lifestyle" status={hasCompletedPhysical ? "Completed" : "Pending"} href="/assessments" icon={PenSquare} />
                <AssessmentCard title="Financial" status={hasCompletedFinancial ? "Completed" : "Pending"} href="/assessments" icon={PenSquare} />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column (Ikigai) */}
        <div className="lg:col-span-1">
          <IkigaiVisualization />
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
    return (
        <div className="flex flex-col md:flex-row min-h-screen bg-background">
            <Header />
            <div className="flex-1 flex flex-col">
                <main className="flex-grow p-4 md:p-8 overflow-y-auto">
                    <DashboardContent />
                </main>
                <Footer />
            </div>
        </div>
    )
}
