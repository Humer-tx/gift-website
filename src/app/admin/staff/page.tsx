import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function StaffPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Staff Management</h2>
      </div>
      <Card>
        <CardHeader>
            <CardTitle>All Staff</CardTitle>
            <CardDescription>Manage employees & schedules.</CardDescription>
        </CardHeader>
        <CardContent>
            <p>Staff list, profiles, and scheduler will be displayed here.</p>
        </CardContent>
       </Card>
    </div>
  );
}
