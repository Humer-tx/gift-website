import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function ServicesPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Services & Pricing</h2>
      </div>
      <Card>
        <CardHeader>
            <CardTitle>Manage Services</CardTitle>
            <CardDescription>Manage your offerings.</CardDescription>
        </CardHeader>
        <CardContent>
            <p>Services list, pricing editor, and promotions will be displayed here.</p>
        </CardContent>
       </Card>
    </div>
  );
}
