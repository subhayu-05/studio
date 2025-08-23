
import { Header } from "@/components/common/header";
import { Footer } from "@/components/common/footer";
import { AssessmentForm } from "@/components/get-started/assessment-form";

function AssessmentsContent() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">Your Journey Starts Here</h1>
        <p className="mt-2 max-w-2xl mx-auto text-lg text-muted-foreground">
          Provide your details so our AI can craft personalized career guidance just for you.
        </p>
      </div>
      <AssessmentForm />
    </div>
  );
}

export default function AssessmentsPage() {
    return (
        <div className="flex flex-col md:flex-row min-h-screen bg-background">
            <Header />
            <div className="flex-1 flex flex-col">
                <main className="flex-grow p-4 md:p-8 overflow-y-auto">
                    <AssessmentsContent />
                </main>
                <Footer />
            </div>
        </div>
    )
}
