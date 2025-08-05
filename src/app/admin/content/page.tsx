import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function ContentPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Content Management</h2>
      </div>
       <Card>
        <CardHeader>
            <CardTitle>Website Content</CardTitle>
            <CardDescription>Update website content from the admin panel.</CardDescription>
        </CardHeader>
        <CardContent>
            <p>Content management system interface will be displayed here.</p>
        </CardContent>
       </Card>
    </div>
  );
}
