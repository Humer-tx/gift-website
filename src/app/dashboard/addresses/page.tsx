
"use client";

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Home, Building, Trash2, Edit, PlusCircle } from "lucide-react";

const savedAddresses = [
  {
    id: 1,
    tag: "Home",
    address: "123 Clean St, Portland, OR 97201",
    isDefault: true,
  },
  {
    id: 2,
    tag: "Office",
    address: "456 Sparkle Ave, Beaverton, OR 97005",
    isDefault: false,
  },
  {
    id: 3,
    tag: "Mom's Place",
    address: "789 Shine Rd, Gresham, OR 97030",
    isDefault: false,
  },
];

const getIconForTag = (tag: string) => {
  switch (tag.toLowerCase()) {
    case "home":
      return <Home className="h-5 w-5" />;
    case "office":
      return <Building className="h-5 w-5" />;
    default:
      return <Home className="h-5 w-5" />;
  }
}

export default function SavedAddressesPage() {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Saved Addresses</h1>
        <Button>
            <PlusCircle className="mr-2 h-4 w-4"/>
            Add New Address
        </Button>
      </div>
      <div className="space-y-4">
        {savedAddresses.map((item) => (
            <Card key={item.id}>
                <CardContent className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-muted rounded-full text-primary">
                            {getIconForTag(item.tag)}
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <p className="font-semibold">{item.tag}</p>
                                {item.isDefault && <Badge>Default</Badge>}
                            </div>
                            <p className="text-sm text-muted-foreground">{item.address}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 self-end sm:self-center">
                        <Button variant="ghost" size="icon"><Edit className="h-4 w-4"/></Button>
                        <Button variant="ghost" size="icon" className="text-destructive"><Trash2 className="h-4 w-4"/></Button>
                    </div>
                </CardContent>
            </Card>
        ))}
      </div>
    </div>
  );
}
