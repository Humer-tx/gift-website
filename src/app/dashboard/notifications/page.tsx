
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export default function NotificationsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>Your recent account activity.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>You have no new notifications.</p>
      </CardContent>
    </Card>
  );
}
