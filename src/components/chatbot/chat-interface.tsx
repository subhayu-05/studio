
'use client';

import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Bot, Loader2, Send, User } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { answerCareerQuestion } from "@/ai/flows/answer-career-questions";
import { useAuth } from "@/hooks/use-auth";

interface Message {
    role: 'user' | 'assistant' | 'loading';
    content: string;
}

export function ChatInterface() {
    const { profile } = useAuth();
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const scrollAreaRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Set initial message only once when the component mounts and profile is loaded
        if (profile && messages.length === 0) {
             const userName = profile.fullName ? profile.fullName.split(' ')[0] : 'there';
             setMessages([
                {
                    role: 'assistant',
                    content: `Hi ${userName}! I'm your AI Career Counselor. How can I help you today? Whether you have questions about specific career paths, need advice on courses, or want to practice for an interview, I'm here to assist.`
                }
            ]);
        }
    }, [profile, messages.length]);


    useEffect(() => {
        if (scrollAreaRef.current) {
            scrollAreaRef.current.scrollTo({
                top: scrollAreaRef.current.scrollHeight,
                behavior: 'smooth'
            });
        }
    }, [messages]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage: Message = { role: 'user', content: input };
        setMessages(prev => [...prev, userMessage, { role: 'loading', content: '' }]);
        setInput('');
        setIsLoading(true);

        try {
            const result = await answerCareerQuestion({ question: input });
            const assistantMessage: Message = { role: 'assistant', content: result.answer };
            setMessages(prev => [...prev.filter(m => m.role !== 'loading'), assistantMessage]);
        } catch (error) {
            const errorMessage: Message = { role: 'assistant', content: "Sorry, I encountered an error. Please try again." };
            setMessages(prev => [...prev.filter(m => m.role !== 'loading'), errorMessage]);
            console.error("Chatbot error:", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Card className="flex-grow flex flex-col shadow-lg bg-card/50 backdrop-blur-lg border-border/20">
            <CardContent className="flex-grow p-4">
                <ScrollArea className="h-full" ref={scrollAreaRef}>
                    <div className="space-y-6 pr-4">
                        {messages.map((message, index) => (
                            <div key={index} className={cn("flex items-start gap-3", message.role === 'user' ? "justify-end" : "justify-start")}>
                                {message.role !== 'user' && (
                                    <Avatar className="w-8 h-8 bg-accent/20 text-accent">
                                        <AvatarFallback><Bot className="w-5 h-5"/></AvatarFallback>
                                    </Avatar>
                                )}
                                <div className={cn("p-3 rounded-2xl max-w-sm md:max-w-md shadow-md", message.role === 'user' ? "bg-gradient-to-br from-primary to-accent text-primary-foreground rounded-br-none" : "bg-muted rounded-bl-none")}>
                                   {message.role === 'loading' ? <Loader2 className="w-5 h-5 animate-spin" /> : <p className="text-sm whitespace-pre-wrap">{message.content}</p>}
                                </div>
                                {message.role === 'user' && (
                                    <Avatar className="w-8 h-8">
                                        <AvatarFallback><User className="w-5 h-5" /></AvatarFallback>
                                    </Avatar>
                                )}
                            </div>
                        ))}
                    </div>
                </ScrollArea>
            </CardContent>
            <CardFooter className="p-4 border-t">
                <form onSubmit={handleSubmit} className="w-full flex items-center gap-2">
                    <Input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Type your message..."
                        disabled={isLoading}
                        className="flex-grow"
                    />
                    <Button type="submit" disabled={isLoading || !input.trim()} size="icon" className="bg-gradient-to-r from-primary to-accent text-primary-foreground">
                        <Send className="w-5 h-5" />
                        <span className="sr-only">Send</span>
                    </Button>
                </form>
            </CardFooter>
        </Card>
    );
}
