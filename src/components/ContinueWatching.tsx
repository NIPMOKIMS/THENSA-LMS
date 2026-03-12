'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Course } from '@/lib/data';

interface ContinueWatchingProps {
  courses: Course[];
}

export function ContinueWatching({ courses }: ContinueWatchingProps) {
  const router = useRouter();
  const [scrollPosition, setScrollPosition] = useState(0);

  const scroll = (direction: 'left' | 'right') => {
    const container = document.getElementById('continue-watching-scroll');
    if (!container) return;

    const scrollAmount = 400;
    const newPosition = direction === 'left'
      ? Math.max(0, scrollPosition - scrollAmount)
      : Math.min(container.scrollWidth - container.clientWidth, scrollPosition + scrollAmount);

    container.scrollTo({ left: newPosition, behavior: 'smooth' });
    setScrollPosition(newPosition);
  };

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-[#404541]">Continue watching</h2>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => scroll('left')}
            disabled={scrollPosition === 0}
            className="border-[#e5e8e8] text-[#404541] hover:bg-[#f8fbfb]"
          >
            <ChevronLeft size={20} />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => scroll('right')}
            className="border-[#e5e8e8] text-[#404541] hover:bg-[#f8fbfb]"
          >
            <ChevronRight size={20} />
          </Button>
        </div>
      </div>

      <div
        id="continue-watching-scroll"
        className="flex gap-4 overflow-x-auto scroll-smooth"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {courses.map((course) => (
          <div
            key={course.id}
            className="flex-shrink-0 w-96 bg-white border border-[#e5e8e8] rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
          >
            <div className="relative h-48">
              <img
                src={course.thumbnail}
                alt={course.title}
                className="w-full h-full object-cover"
              />
              <Badge className="absolute top-3 left-3 bg-[#53b7aa] text-white">
                {course.category}
              </Badge>
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-[#404541] mb-2">{course.title}</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-[#9a9da0]">Progress</span>
                    <span className="font-medium text-[#404541]">{course.progress}%</span>
                  </div>
                  <Progress value={course.progress} className="h-2" />
                </div>
                <Button
                  className="w-full bg-[#a6b836] hover:bg-[#8fa02e] text-white"
                  onClick={(e) => {
                    e.stopPropagation();
                    router.push(`/course/${course.id}`);
                  }}
                >
                  Continue
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
