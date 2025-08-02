import { SentimentAnalyzer } from "@/components/sentiment-analyzer";

export default function AdminPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold">Admin Portal</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Tools and insights for Gift Auto.
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <SentimentAnalyzer />
      </div>
    </div>
  );
}
