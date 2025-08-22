'use client';

import { useAssessment } from "@/context/assessment-context";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Heart, Lightbulb, Sparkles, Star } from "lucide-react";

const Circle = ({ className, title, icon, content }: { className: string, title: string, icon: React.ReactNode, content: string | undefined }) => (
    <div className={`aspect-square rounded-full flex flex-col justify-center items-center text-center p-4 md:p-6 transition-all duration-500 text-white ${className}`}>
        <div className="flex flex-col items-center">
            {icon}
            <h3 className="text-sm md:text-lg font-bold mt-2">{title}</h3>
        </div>
        <p className="hidden md:block text-xs mt-2 opacity-80 leading-tight">{content}</p>
    </div>
);

export function IkigaiVisualization() {
    const { formData } = useAssessment();

    if (!formData) return null;

    return (
        <Card className="shadow-lg bg-card/80 backdrop-blur-sm border-border/20 overflow-hidden">
            <CardHeader>
                <CardTitle className="text-center text-2xl md:text-3xl font-bold">Your IKIGAI Profile</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="relative w-full max-w-lg mx-auto aspect-square">
                    <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-0">
                        <Circle 
                            className="bg-blue-400/80 -translate-x-4 -translate-y-4" 
                            title="You Love"
                            icon={<Heart />}
                            content={formData.passions} 
                        />
                        <Circle 
                            className="bg-purple-400/80 translate-x-4 -translate-y-4" 
                            title="You're Good At"
                            icon={<Star />}
                            content={formData.skills} 
                        />
                        <Circle 
                            className="bg-green-400/80 -translate-x-4 translate-y-4" 
                            title="World Needs"
                            icon={<Lightbulb />}
                            content="Based on market demand & social needs." 
                        />
                        <Circle 
                            className="bg-yellow-400/80 translate-x-4 translate-y-4" 
                            title="You're Paid For"
                            icon={<Sparkles />}
                            content="Based on demand forecasts & financial viability."
                        />
                    </div>
                    <div className="absolute inset-0 flex justify-center items-center">
                        <div className="w-24 h-24 md:w-32 md:h-32 bg-white/90 rounded-full flex flex-col justify-center items-center text-center shadow-2xl backdrop-blur-sm">
                            <h2 className="text-xl md:text-2xl font-extrabold text-primary">IKIGAI</h2>
                            <p className="text-xs text-muted-foreground mt-1">Your Sweet Spot</p>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
