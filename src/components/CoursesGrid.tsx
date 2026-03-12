'use client';

import { useState } from 'react';
import { CourseCard } from './CourseCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import type { Course } from '@/lib/data';
import { cn } from '@/lib/utils';

interface CoursesGridProps {
  courses: Course[];
  categories: string[];
}

type SortOption = 'recent' | 'progress' | 'a-z';

export function CoursesGrid({ courses, categories }: CoursesGridProps) {
  const [selectedCategory, setSelectedCategory] = useState('All courses');
  const [sortBy, setSortBy] = useState<SortOption>('recent');
  const [showSortMenu, setShowSortMenu] = useState(false);

  const filteredCourses = selectedCategory === 'All courses'
    ? courses
    : courses.filter(course => course.category === selectedCategory);

  const sortedCourses = [...filteredCourses].sort((a, b) => {
    if (sortBy === 'progress') {
      return b.progress - a.progress;
    }
    if (sortBy === 'a-z') {
      return a.title.localeCompare(b.title);
    }
    return 0;
  });

  const sortOptions: { value: SortOption; label: string }[] = [
    { value: 'recent', label: 'Most recent' },
    { value: 'progress', label: 'Progress' },
    { value: 'a-z', label: 'A–Z' }
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-[#404541]">Courses</h2>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Button
              variant="outline"
              onClick={() => setShowSortMenu(!showSortMenu)}
              className="gap-2 border-[#e5e8e8] text-[#404541] hover:bg-[#f8fbfb]"
            >
              <ArrowUpDown size={16} />
              Sort
            </Button>
            {showSortMenu && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-[#e5e8e8] rounded-lg shadow-lg z-10">
                {sortOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => {
                      setSortBy(option.value);
                      setShowSortMenu(false);
                    }}
                    className={cn(
                      'w-full px-4 py-2 text-left text-sm hover:bg-[#f8fbfb] first:rounded-t-lg last:rounded-b-lg',
                      sortBy === option.value && 'bg-[rgba(166,184,54,0.1)] text-[#a6b836] font-medium'
                    )}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <Button variant="outline" className="gap-2 border-[#e5e8e8] text-[#404541] hover:bg-[#f8fbfb]">
            <SlidersHorizontal size={16} />
            Filter
          </Button>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map((category) => (
          <Badge
            key={category}
            variant={selectedCategory === category ? 'default' : 'outline'}
            className={cn(
              'cursor-pointer px-4 py-2 text-sm transition-colors',
              selectedCategory === category
                ? 'bg-[#53b7aa] text-white hover:bg-[#53b7aa]/90'
                : 'border-[#e5e8e8] text-[#404541] hover:bg-[#f8fbfb]'
            )}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </Badge>
        ))}
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {sortedCourses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>

      {sortedCourses.length === 0 && (
        <div className="text-center py-12">
          <p className="text-[#9a9da0]">No courses found in this category.</p>
        </div>
      )}
    </div>
  );
}
