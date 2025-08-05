import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function ReportsPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Reports & Analytics</h2>
      </div>
       <Card>
        <CardHeader>
            <CardTitle>Performance Insights</CardTitle>
            <CardDescription>Review reports and analytics.</CardDescription>
        </CardHeader>
        <CardContent>
            <p>Reports and analytics dashboards will be displayed here.</p>
        </CardContent>
       </Card>
    </div>
  );
}
