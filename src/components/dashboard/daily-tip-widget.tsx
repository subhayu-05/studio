
'use client';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getDailyTip } from "@/services/user-service";
import { Lightbulb } from "lucide-react";
import { useEffect, useState } from "react";

export function DailyTipWidget() {
    const [tip, setTip] = useState<{ text: string } | null>(null);

    useEffect(() => {
        getDailyTip().then(data => {
            if (data) {
                setTip(data as { text: string });
            }
        });
    }, []);

    return (
        <Card className="bg-card/60 backdrop-blur-sm">
            <CardHeader className="flex-row items-center gap-3 space-y-0">
                <Lightbulb className="w-6 h-6 text-yellow-400" />
                <CardTitle>Daily Motivation</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground italic">
                    {tip ? `"${tip.text}"` : "Loading your daily dose of inspiration..."}
                </p>
            </CardContent>
        </Card>
    );
}
