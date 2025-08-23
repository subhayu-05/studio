
import { Header } from "@/components/common/header";
import { Footer } from "@/components/common/footer";
import { ChatInterface } from "@/components/chatbot/chat-interface";

function ChatbotContent() {
    return (
        <div className="container mx-auto max-w-3xl px-4 py-12 h-full flex flex-col">
            <div className="text-center mb-8">
                <h1 className="text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">AI Career Counselor</h1>
                <p className="mt-2 max-w-2xl mx-auto text-lg text-muted-foreground">
                    Ask me anything about careers, courses, or interview preparation!
                </p>
            </div>
            <ChatInterface />
        </div>
    );
}

export default function ChatbotPage({ params }: { params: {} }) {
    return (
        <div className="flex flex-col md:flex-row min-h-screen bg-background">
            <Header />
            <div className="flex-1 flex flex-col h-screen md:h-auto">
                <main className="flex-grow p-4 md:p-8 overflow-y-auto h-[calc(100vh-theme(spacing.32))]">
                    <ChatbotContent />
                </main>
                <Footer />
            </div>
        </div>
    )
}
