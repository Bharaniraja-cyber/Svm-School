"use client";

import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { events, type Event } from "@/lib/data";
import { Badge } from "@/components/ui/badge";

export default function CalendarPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  const selectedDay = date || new Date();
  const selectedEvents = events.filter((event) => {
    const eventDate = new Date(event.date);
    return (
      eventDate.getDate() === selectedDay.getDate() &&
      eventDate.getMonth() === selectedDay.getMonth() &&
      eventDate.getFullYear() === selectedDay.getFullYear()
    );
  });

  const eventDates = events.map(event => new Date(event.date));

  const getBadgeVariant = (type: Event["type"]) => {
    switch (type) {
      case 'event': return 'default';
      case 'deadline': return 'destructive';
      case 'holiday': return 'secondary';
      default: return 'outline';
    }
  }

  return (
    <div className="grid flex-1 items-start gap-4 md:gap-8 lg:grid-cols-3">
      <div className="grid auto-rows-max items-start gap-4 lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Interactive Calendar</CardTitle>
            <CardDescription>
              Click on a date to see events, deadlines, and holidays. Dates with events are highlighted.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center p-2 sm:p-4">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="rounded-md border"
              modifiers={{
                events: eventDates
              }}
              modifiersStyles={{
                events: {
                  color: 'hsl(var(--primary-foreground))',
                  backgroundColor: 'hsl(var(--primary))'
                }
              }}
            />
          </CardContent>
        </Card>
      </div>
      <div>
        <Card>
          <CardHeader>
            <CardTitle>
              Events for {selectedDay.toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric"
              })}
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            {selectedEvents.length > 0 ? (
              selectedEvents.map((event) => (
                <div
                  key={event.id}
                  className="rounded-lg border p-4"
                >
                  <div className="flex justify-between items-start">
                    <h3 className="font-semibold">{event.title}</h3>
                    <Badge variant={getBadgeVariant(event.type)} className="capitalize">{event.type}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {event.description}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">
                No events scheduled for this day.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
