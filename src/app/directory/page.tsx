"use client";

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { staff, type Staff } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Mail, Phone, Search } from 'lucide-react';

export default function DirectoryPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredStaff = useMemo(() => {
    if (!searchTerm) {
      return staff;
    }
    const lowercasedTerm = searchTerm.toLowerCase();
    return staff.filter(person => 
      person.name.toLowerCase().includes(lowercasedTerm) ||
      person.title.toLowerCase().includes(lowercasedTerm) ||
      person.department.toLowerCase().includes(lowercasedTerm)
    );
  }, [searchTerm]);

  const getImage = (avatarId: string) => {
    return PlaceHolderImages.find(img => img.id === avatarId);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Staff & Faculty Directory</CardTitle>
        <CardDescription>
          Search for faculty and staff members by name, title, or department.
        </CardDescription>
        <div className="relative pt-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input 
            placeholder="Search directory..." 
            className="pl-10 w-full md:w-1/3"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredStaff.map((person: Staff) => {
            const image = getImage(person.avatar);
            return (
              <Card key={person.id}>
                <CardHeader className="flex flex-row items-center gap-4">
                  {image && (
                    <Image
                      src={image.imageUrl}
                      alt={`Portrait of ${person.name}`}
                      width={80}
                      height={80}
                      className="rounded-full border"
                      data-ai-hint={image.imageHint}
                    />
                  )}
                  <div className="flex-1">
                    <CardTitle className="text-xl">{person.name}</CardTitle>
                    <CardDescription>{person.title}</CardDescription>
                    <p className="text-sm text-primary">{person.department}</p>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <a href={`mailto:${person.email}`} className="flex items-center gap-2 hover:underline">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span>{person.email}</span>
                    </a>
                    <a href={`tel:${person.phone}`} className="flex items-center gap-2 hover:underline">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <span>{person.phone}</span>
                    </a>
                  </div>
                </CardContent>
              </Card>
            );
          })}
           {filteredStaff.length === 0 && (
            <div className="col-span-full text-center py-10">
                <p className="text-muted-foreground">No staff members found matching your search.</p>
            </div>
           )}
        </div>
      </CardContent>
    </Card>
  );
}
