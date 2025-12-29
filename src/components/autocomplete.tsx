'use client';

import { useEffect, useState, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { useFirebase } from '@/firebase';
import {
  collection,
  query,
  where,
  getDocs,
  limit,
  DocumentData,
} from 'firebase/firestore';
import { Search } from 'lucide-react';
import Link from 'next/link';

interface Suggestion {
  id: string;
  title: string;
  type: 'movie' | 'hotel' | 'service';
  url: string;
}

export function Autocomplete() {
  const { firestore } = useFirebase();
  const [searchTerm, setSearchTerm] = useState('');
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const collectionsToSearch = useMemo(
    () => ['movies', 'hotels', 'services'],
    []
  );
  const titleFields = useMemo(
    () => ({
      movies: 'title',
      hotels: 'name',
      services: 'name',
    }),
    []
  );

  useEffect(() => {
    if (searchTerm.length < 2) {
      setSuggestions([]);
      setIsOpen(false);
      return;
    }

    const fetchSuggestions = async () => {
      if (!firestore) return;

      const allSuggestions: Suggestion[] = [];

      for (const collectionName of collectionsToSearch) {
        const titleField = titleFields[collectionName as keyof typeof titleFields];
        const q = query(
          collection(firestore, collectionName),
          where(titleField, '>=', searchTerm),
          where(titleField, '<=', searchTerm + '\uf8ff'),
          limit(5)
        );

        try {
          const querySnapshot = await getDocs(q);
          querySnapshot.forEach((doc: DocumentData) => {
            const data = doc.data();
            allSuggestions.push({
              id: doc.id,
              title: data[titleField],
              type: collectionName.slice(0, -1) as Suggestion['type'],
              url: `/${collectionName}`,
            });
          });
        } catch (error) {
          console.error(`Error fetching from ${collectionName}:`, error);
        }
      }

      setSuggestions(allSuggestions);
      setIsOpen(allSuggestions.length > 0);
    };

    const debounce = setTimeout(fetchSuggestions, 300);
    return () => clearTimeout(debounce);
  }, [searchTerm, firestore, collectionsToSearch, titleFields]);

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search movies, places..."
            className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </PopoverTrigger>
      <PopoverContent className="w-[320px] p-0" align="start">
        <div className="p-2">
          {suggestions.length > 0 ? (
            suggestions.map((suggestion) => (
              <Link href={suggestion.url} key={suggestion.id}>
                <div
                  className="cursor-pointer rounded-md p-2 hover:bg-accent"
                  onClick={() => {
                    setSearchTerm(suggestion.title);
                    setIsOpen(false);
                  }}
                >
                  <p className="font-medium">{suggestion.title}</p>
                  <p className="text-sm text-muted-foreground">
                    In {suggestion.type}
                  </p>
                </div>
              </Link>
            ))
          ) : (
            <p className="p-2 text-center text-sm text-muted-foreground">
              No results found.
            </p>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
