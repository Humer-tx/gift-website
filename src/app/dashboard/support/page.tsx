
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function SupportPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Help & Support</CardTitle>
        <CardDescription>Get help with your account or services.</CardDescription>
      </CardHeader>
      <CardContent>
        <Button>Contact Support</Button>
      </CardContent>
    </Card>
  );
}
