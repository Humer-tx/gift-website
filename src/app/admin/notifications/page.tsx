import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function NotificationsPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Notifications Center</h2>
      </div>
       <Card>
        <CardHeader>
            <CardTitle>Recent Notifications</CardTitle>
            <CardDescription>Stay updated in real-time.</CardDescription>
        </CardHeader>
        <CardContent>
            <p>Notifications list will be displayed here.</p>
        </CardContent>
       </Card>
    </div>
  );
}
