import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function ReviewsPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Reviews & Feedback</h2>
      </div>
      <Card>
        <CardHeader>
            <CardTitle>Manage Testimonials</CardTitle>
            <CardDescription>Manage customer reviews and feedback.</CardDescription>
        </CardHeader>
        <CardContent>
            <p>Reviews management interface will be displayed here.</p>
        </CardContent>
       </Card>
    </div>
  );
}
