
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function MyReviewsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>My Reviews</CardTitle>
        <CardDescription>Manage your submitted reviews.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>This is where you'll see your past reviews and be able to add new ones.</p>
        <Button className="mt-4">Add New Review</Button>
      </CardContent>
    </Card>
  );
}
