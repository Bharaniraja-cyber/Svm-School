"use client";
import React, { useState, useMemo } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { courses, type Course } from '@/lib/data';

export default function CoursesPage() {
  const [filter, setFilter] = useState('all');

  const departments = useMemo(() => ['all', ...Array.from(new Set(courses.map(c => c.department)))], []);

  const filteredCourses = useMemo(() => {
    if (filter === 'all') {
      return courses;
    }
    return courses.filter(course => course.department === filter);
  }, [filter]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Course Listings</CardTitle>
        <CardDescription>
          Browse the course catalog. Filter by department to find what you&apos;re looking for.
        </CardDescription>
        <div className="pt-4">
            <Select onValueChange={setFilter} defaultValue="all">
              <SelectTrigger className="w-[280px]">
                <SelectValue placeholder="Filter by department..." />
              </SelectTrigger>
              <SelectContent>
                {departments.map(dept => (
                    <SelectItem key={dept} value={dept}>{dept === 'all' ? 'All Departments' : dept}</SelectItem>
                ))}
              </SelectContent>
            </Select>
        </div>
      </CardHeader>
      <CardContent>
        {filteredCourses.length > 0 ? (
          <Accordion type="single" collapsible className="w-full">
            {filteredCourses.map((course: Course) => (
              <AccordionItem value={course.id} key={course.id}>
                <AccordionTrigger>
                  <div className="text-left">
                    <p className="font-semibold">{course.code}: {course.title}</p>
                    <p className="text-sm text-muted-foreground">{course.department}</p>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2 px-2">
                    <p>{course.description}</p>
                    <p className="text-sm">
                      <span className="font-semibold">Instructor:</span> {course.instructor}
                    </p>
                    <p className="text-sm">
                      <span className="font-semibold">Schedule:</span> {course.schedule}
                    </p>
                    <p className="text-sm">
                      <span className="font-semibold">Credits:</span> {course.credits}
                    </p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        ) : (
          <p className="text-muted-foreground text-center py-8">No courses match the selected filter.</p>
        )}
      </CardContent>
    </Card>
  );
}
