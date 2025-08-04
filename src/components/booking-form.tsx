
"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from 'next/navigation'
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { Calendar as CalendarIcon, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const bookingSchema = z.object({
  serviceType: z.string({ required_error: "Please select a service." }),
  bookingDate: z.date({ required_error: "A date is required." }),
  bookingTime: z.string({ required_error: "A time is required." }),
  name: z.string().min(2, "Name is too short."),
  email: z.string().email(),
  phone: z.string().min(10, "Please enter a valid phone number."),
  address: z.string().min(5, "Please enter a valid address."),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

const timeSlots = ["08:00 AM", "10:00 AM", "12:00 PM", "02:00 PM", "04:00 PM"];

export function BookingForm() {
  const [step, setStep] = useState(1);
  const { toast } = useToast();
  const searchParams = useSearchParams()
  const service = searchParams.get('service');

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
        serviceType: service || "",
        name: "",
        email: "",
        phone: "",
        address: "",
        bookingTime: "",
    }
  });

  const { formState, trigger, getValues, setValue } = form;

  useEffect(() => {
    if (service) {
      setValue("serviceType", service);
    }
  }, [service, setValue]);


  const nextStep = async () => {
    let fieldsToValidate: (keyof BookingFormValues)[] = [];
    if (step === 1) {
      fieldsToValidate = ["serviceType", "bookingDate", "bookingTime"];
    } else if (step === 2) {
      fieldsToValidate = ["name", "email", "phone", "address"];
    }

    const isValid = await trigger(fieldsToValidate);
    if (isValid) {
      setStep(step + 1);
    }
  };

  const prevStep = () => setStep(step - 1);

  function onSubmit(data: BookingFormValues) {
    console.log("Booking submitted:", data);
    nextStep();
  }

  return (
    <Card className="rounded-xl shadow-xl">
      <CardHeader>
        <CardTitle className="text-2xl md:text-3xl">
          {step === 1 && "1. Select Service & Time"}
          {step === 2 && "2. Your Details"}
          {step === 3 && "3. Confirm Booking"}
          {step === 4 && "Booking Confirmed!"}
        </CardTitle>
        <CardDescription>
          {step === 4 ? "We've sent a confirmation to your email." : "Follow the steps to complete your booking."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            {step === 1 && (
              <div className="space-y-4 animate-fade-in">
                <FormField
                  control={form.control}
                  name="serviceType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Service Type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select a service" /></SelectTrigger></FormControl>
                        <SelectContent>
                          <SelectItem value="auto">Auto Detailing</SelectItem>
                          <SelectItem value="house">House Cleaning</SelectItem>
                          <SelectItem value="combo">Combined Package</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="bookingDate"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel>Date</FormLabel>
                        <Popover>
                          <PopoverTrigger asChild>
                            <FormControl>
                              <Button variant="outline" className={cn("pl-3 text-left font-normal", !field.value && "text-muted-foreground")}>
                                {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                                <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                              </Button>
                            </FormControl>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar mode="single" selected={field.value} onSelect={field.onChange} disabled={(date) => date < new Date() || date < new Date("1900-01-01")} initialFocus />
                          </PopoverContent>
                        </Popover>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="bookingTime"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Available Time Slots</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl><SelectTrigger><SelectValue placeholder="Select a time" /></SelectTrigger></FormControl>
                          <SelectContent>
                            {timeSlots.map(time => <SelectItem key={time} value={time}>{time}</SelectItem>)}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4 animate-fade-in">
                <FormField name="name" control={form.control} render={({ field }) => (
                  <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input placeholder="John Doe" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField name="email" control={form.control} render={({ field }) => (
                  <FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" placeholder="you@example.com" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField name="phone" control={form.control} render={({ field }) => (
                  <FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input type="tel" placeholder="(555) 555-5555" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField name="address" control={form.control} render={({ field }) => (
                  <FormItem><FormLabel>Service Address</FormLabel><FormControl><Input placeholder="123 Main St, Portland, OR" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4 animate-fade-in">
                <h3 className="text-lg font-semibold">Booking Summary</h3>
                <div className="p-4 border rounded-md bg-muted/50 space-y-2">
                  <p><strong>Service:</strong> {getValues("serviceType")}</p>
                  <p><strong>Date:</strong> {getValues("bookingDate") ? format(getValues("bookingDate"), "PPP") : 'N/A'} at {getValues("bookingTime")}</p>
                  <p><strong>Name:</strong> {getValues("name")}</p>
                  <p><strong>Email:</strong> {getValues("email")}</p>
                  <p><strong>Address:</strong> {getValues("address")}</p>
                </div>
                <p className="text-sm text-muted-foreground">Payment details will be confirmed after booking. By clicking "Confirm Booking", you agree to our terms of service.</p>
              </div>
            )}
            
            {step === 4 && (
                <div className="text-center py-8 animate-fade-in">
                    <CheckCircle className="h-24 w-24 text-green-500 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold">Thank You!</h3>
                    <p className="text-muted-foreground mt-2">Your booking is complete. We look forward to serving you!</p>
                    <Button asChild className="mt-6 rounded-full" onClick={() => setStep(1)}>
                        <a href="/">Back to Home</a>
                    </Button>
                </div>
            )}

            <div className="flex justify-between items-center pt-4">
              {step > 1 && step < 4 && <Button type="button" variant="outline" onClick={prevStep} className="rounded-full">Go Back</Button>}
              <div />
              {step < 3 && <Button type="button" onClick={nextStep} className="rounded-full">Next Step</Button>}
              {step === 3 && <Button type="submit" className="rounded-full">Confirm Booking</Button>}
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
