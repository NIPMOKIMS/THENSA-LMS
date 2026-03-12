'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import type { Course } from '@/lib/data';

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  const router = useRouter();

  const handleClick = () => {
    router.push(`/course/${course.id}`);
  };

  return (
    <div
      className="bg-white border border-[#e5e8e8] rounded-lg overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all cursor-pointer"
      onClick={handleClick}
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
        <Badge className={`absolute top-3 right-3 font-semibold ${
          course.deliveryMethod === 'Video' ? 'bg-purple-500 text-white' :
          course.deliveryMethod === 'Text' ? 'bg-[#a6b836] text-white' :
          'bg-orange-500 text-white'
        }`}>
          {course.deliveryMethod}
        </Badge>
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-[#404541] mb-2 line-clamp-2">
          {course.title}
        </h3>
        <p className="text-sm text-[#9a9da0] mb-4 line-clamp-1">
          {course.description}
        </p>

        {course.status === 'in-progress' ? (
          <div className="space-y-3">
            <div>
              <div className="flex items-center justify-between text-sm mb-1">
                <span className="text-[#9a9da0]">Progress</span>
                <span className="font-medium text-[#404541]">{course.progress}%</span>
              </div>
              <Progress value={course.progress} className="h-2" />
            </div>
            <Button className="w-full bg-[#a6b836] hover:bg-[#8fa02e] text-white">
              Continue
            </Button>
          </div>
        ) : (
          <Button variant="outline" className="w-full border-[#53b7aa] text-[#53b7aa] hover:bg-[#53b7aa] hover:text-white">
            Start
          </Button>
        )}
      </div>
    </div>
  );
}
