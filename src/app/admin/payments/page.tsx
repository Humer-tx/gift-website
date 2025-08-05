import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function PaymentsPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Payments & Invoices</h2>
      </div>
      <Card>
        <CardHeader>
            <CardTitle>All Transactions</CardTitle>
            <CardDescription>Track revenue & transactions.</CardDescription>
        </CardHeader>
        <CardContent>
            <p>Transactions list and invoice generator will be displayed here.</p>
        </CardContent>
       </Card>
    </div>
  );
}
