
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { useAssessment } from '@/context/assessment-context';
import { generateCareerSuggestions } from '@/ai/flows/generate-career-suggestions';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/hooks/use-auth';
import { useEffect, useState } from 'react';
import { getUserData, saveUserData } from '@/services/user-service';
import { Skeleton } from '../ui/skeleton';

const formSchema = z.object({
  academicPerformance: z.string().min(1, 'Academic performance is required.'),
  mbtiType: z.string().min(4, 'A valid MBTI type is required (e.g., INFP).').max(5),
  physicalAbility: z.string().min(1, 'Please describe your physical abilities.'),
  hostelPreference: z.string().min(1, 'Hostel preference is required.'),
  financialCapacity: z.string().min(1, 'Financial capacity is required.'),
  interests: z.string().min(1, 'Please list your interests.'),
  values: z.string().min(1, 'Please list your core values.'),
  passions: z.string().min(1, 'Please describe your passions.'),
  skills: z.string().min(1, 'Please list your skills.'),
});

const defaultFormValues: z.infer<typeof formSchema> = {
    academicPerformance: '',
    mbtiType: '',
    physicalAbility: '',
    hostelPreference: '',
    financialCapacity: '',
    interests: '',
    values: '',
    passions: '',
    skills: '',
};

function FormSkeleton() {
    return (
        <Card className="shadow-lg bg-card/50 backdrop-blur-lg border-border/20">
            <CardContent className="p-8 space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-2"><Skeleton className="h-5 w-32" /><Skeleton className="h-10 w-full" /></div>
                    <div className="space-y-2"><Skeleton className="h-5 w-32" /><Skeleton className="h-10 w-full" /></div>
                    <div className="space-y-2"><Skeleton className="h-5 w-32" /><Skeleton className="h-10 w-full" /></div>
                    <div className="space-y-2"><Skeleton className="h-5 w-32" /><Skeleton className="h-10 w-full" /></div>
                </div>
                <div className="space-y-2"><Skeleton className="h-5 w-48" /><Skeleton className="h-20 w-full" /></div>
                <div className="grid md:grid-cols-2 gap-8">
                     <div className="space-y-2"><Skeleton className="h-5 w-32" /><Skeleton className="h-20 w-full" /></div>
                     <div className="space-y-2"><Skeleton className="h-5 w-32" /><Skeleton className="h-20 w-full" /></div>
                </div>
                 <div className="flex justify-end pt-8">
                    <Skeleton className="h-12 w-64" />
                </div>
            </CardContent>
        </Card>
    );
}

export function AssessmentForm() {
  const router = useRouter();
  const { toast } = useToast();
  const { setFormData, setCareerSuggestions, setIsLoading: setGlobalIsLoading, isLoading: isGlobalLoading } = useAssessment();
  const { user } = useAuth();
  const [isFormLoading, setIsFormLoading] = useState(true);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: defaultFormValues,
  });

  useEffect(() => {
    if (user) {
      getUserData(user.uid).then(data => {
        if (data) {
          const initialData = { ...defaultFormValues };
          for (const key in defaultFormValues) {
            if (data[key]) {
              (initialData as any)[key] = data[key];
            }
          }
          form.reset(initialData);
          setFormData(initialData);
        } else {
          form.reset(defaultFormValues);
          setFormData(defaultFormValues);
        }
        setIsFormLoading(false);
      });
    } else if (user === null) {
      // Handle the case where the user is logged out
      setIsFormLoading(false);
    }
  }, [user, form, setFormData]);


  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!user) {
      toast({
        variant: "destructive",
        title: "Not authenticated",
        description: "You must be logged in to save your assessment.",
      });
      return;
    }

    setGlobalIsLoading(true);
    setFormData(values);

    try {
      await saveUserData(user.uid, { ...values });
      const results = await generateCareerSuggestions(values);
      setCareerSuggestions(results);
      
      toast({
        title: "Success!",
        description: "Your personalized career report is ready.",
      });
      router.push('/careers');
    } catch (error) {
      console.error('Failed to get career suggestions:', error);
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: "Failed to generate suggestions. Please try again.",
      });
    } finally {
      setGlobalIsLoading(false);
    }
  }

  if (isFormLoading) {
    return <FormSkeleton />;
  }

  return (
    <Card className="shadow-lg bg-card/50 backdrop-blur-lg border-border/20">
      <CardContent className="p-8">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <FormField
                control={form.control}
                name="academicPerformance"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Academic Performance</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger><SelectValue placeholder="Select your academic level" /></SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Excellent (Top 10%)">Excellent (Top 10%)</SelectItem>
                        <SelectItem value="Good (Top 25%)">Good (Top 25%)</SelectItem>
                        <SelectItem value="Average (Top 50%)">Average (Top 50%)</SelectItem>
                        <SelectItem value="Below Average">Below Average</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="mbtiType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>MBTI Personality Type</FormLabel>
                    <FormControl><Input placeholder="e.g., INFP" {...field} /></FormControl>
                    <FormDescription>
                      Not sure? Take the test at <Link href="https://www.16personalities.com/" target="_blank" className="text-primary underline">16Personalities</Link>.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="hostelPreference"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Hostel Preference</FormLabel>
                     <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger><SelectValue placeholder="Do you prefer to stay in a hostel?" /></SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Yes, I prefer staying in a hostel">Yes</SelectItem>
                        <SelectItem value="No, I prefer not to stay in a hostel">No</SelectItem>
                        <SelectItem value="I have no preference">No preference</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="financialCapacity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Financial Capacity for Education</FormLabel>
                     <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger><SelectValue placeholder="Select your financial capacity" /></SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="High (Can afford premium institutions)">High</SelectItem>
                        <SelectItem value="Medium (Can afford mid-tier institutions)">Medium</SelectItem>
                        <SelectItem value="Low (Reliant on scholarships/aid)">Low</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
             <FormField
                control={form.control}
                name="physicalAbility"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Physical Abilities & Limitations</FormLabel>
                    <FormControl><Textarea placeholder="e.g., Excellent stamina, enjoy outdoor activities, require a desk job due to a specific condition..." {...field} /></FormControl>
                    <FormDescription>Describe any physical strengths or constraints that might influence your career choice.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

            <div className="space-y-4 pt-4 border-t">
                <h3 className="text-lg font-semibold">About You (Your IKIGAI)</h3>
                <p className="text-sm text-muted-foreground">Help us understand what drives you. This is key to finding your IKIGAI.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
               <FormField
                control={form.control}
                name="passions"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>What you LOVE (Passions)</FormLabel>
                    <FormControl><Textarea placeholder="What are you truly passionate about in life? e.g., environmental conservation, technology innovation..." {...field} /></FormControl>
                     <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="skills"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>What you're GOOD AT (Skills)</FormLabel>
                    <FormControl><Textarea placeholder="e.g., Public speaking, problem-solving, programming in Python, video editing..." {...field} /></FormControl>
                     <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="interests"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Interests</FormLabel>
                    <FormControl><Textarea placeholder="e.g., Reading, coding, playing guitar, hiking..." {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="values"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Core Values</FormLabel>
                    <FormControl><Textarea placeholder="e.g., Helping others, financial security, creativity, work-life balance..." {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex justify-end pt-8">
              <Button type="submit" size="lg" disabled={isGlobalLoading} className="font-semibold text-lg bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg hover:shadow-xl transition-shadow duration-300">
                {isGlobalLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Generating Your Future...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-5 w-5" />
                    Generate My Career Path
                  </>
                )}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

    