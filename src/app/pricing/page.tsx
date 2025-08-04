import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";

const plans = [
  {
    name: "Basic",
    price: "$99+",
    id: "auto",
    description: "For regular upkeep of your car or home.",
    features: ["Exterior Car Wash", "Interior Vacuum", "Standard House Clean (2hr)"],
    faq: { q: "Who is this for?", a: "Perfect for those who need a regular touch-up to keep things looking great." },
    popular: false,
  },
  {
    name: "Premium",
    price: "$199+",
    id: "house",
    description: "Our most popular choice for a deep, restorative clean.",
    features: ["Premium Auto Detail", "Deep House Clean (4hr)", "Windows & Baseboards", "Faithful & Friendly Service"],
    faq: { q: "What's included?", a: "This package includes a full interior and exterior detail for one vehicle and a comprehensive deep clean for your home." },
    popular: true,
  },
  {
    name: "Combo",
    price: "20% Off",
    id: "combo",
    description: "The ultimate package for a full refresh.",
    features: ["Premium Auto Detail", "Deep House Clean", "Save on both services!", "Priority Scheduling"],
    faq: { q: "How does the discount work?", a: "The 20% discount is applied to the total cost when you book both a premium auto and deep house clean together." },
    popular: false,
  }
];

export default function PricingPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold">Pricing &amp; Plans</h1>
        <p className="mt-4 text-lg text-muted-foreground">Transparent pricing for a priceless clean.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        {plans.map(plan => (
          <Card key={plan.name} className={`flex flex-col rounded-xl shadow-lg transform hover:-translate-y-1 transition-transform duration-300 ease-in-out hover:shadow-xl ${plan.popular ? 'border-primary border-2' : ''}`}>
            {plan.popular && <div className="text-center py-1 bg-primary text-primary-foreground font-semibold rounded-t-lg">Most Popular</div>}
            <CardHeader>
              <CardTitle className="text-3xl">{plan.name}</CardTitle>
              <p className="text-4xl font-bold">{plan.price}</p>
              <CardDescription>{plan.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <ul className="space-y-3">
                {plan.features.map(feature => (
                  <li key={feature} className="flex items-start">
                    <Check className="h-5 w-5 text-green-500 mr-2 mt-1 shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter className="flex-col items-stretch gap-4">
              <Button asChild className="w-full rounded-full" size="lg">
                <Link href={`/booking?service=${plan.id}`}>Choose Plan</Link>
              </Button>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>FAQ</AccordionTrigger>
                  <AccordionContent>
                    <p className="font-semibold">{plan.faq.q}</p>
                    <p className="text-muted-foreground">{plan.faq.a}</p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardFooter>
          </Card>
        ))}
      </div>
      
      <Card className="mt-16 max-w-2xl mx-auto text-center p-8 rounded-xl shadow-lg">
        <CardTitle className="text-2xl">Have a coupon?</CardTitle>
        <CardDescription className="mt-2 mb-4">Enter your code below to apply a discount.</CardDescription>
        <div className="flex w-full items-center space-x-2">
          <Input type="text" placeholder="Coupon Code" />
          <Button type="submit" className="rounded-r-md">Apply</Button>
        </div>
      </Card>
    </div>
  );
}
