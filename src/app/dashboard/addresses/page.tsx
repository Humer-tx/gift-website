
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function SavedAddressesPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Saved Addresses</CardTitle>
        <CardDescription>Manage your service locations.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>This is where you'll add, edit, and remove your saved addresses.</p>
        <Button className="mt-4">Add New Address</Button>
      </CardContent>
    </Card>
  );
}
