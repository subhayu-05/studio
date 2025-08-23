
import { AssessmentForm } from "@/components/get-started/assessment-form";

function AssessmentsContent() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">My Assessments</h1>
        <p className="mt-2 max-w-2xl mx-auto text-lg text-muted-foreground">
          Your answers here shape your entire career pathway. Keep them updated for the most accurate guidance.
        </p>
      </div>
      <AssessmentForm />
    </div>
  );
}

export default function AssessmentsPage({ params }: { params: {} }) {
    return (
        <AssessmentsContent />
    )
}
