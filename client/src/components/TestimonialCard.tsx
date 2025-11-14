import { memo } from "react";
import { Star } from "lucide-react";
import type { TestimonialCardProps } from "@/types";

function TestimonialCard({
  name,
  role,
  text,
  rating,
}: TestimonialCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      {/* Rating */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
        ))}
      </div>

      {/* Testimonial Text */}
      <p className="text-gray-700 mb-4 italic leading-relaxed">"{text}"</p>

      {/* Author */}
      <div>
        <p className="font-semibold text-gray-900">{name}</p>
        <p className="text-sm text-gray-600">{role}</p>
      </div>
    </div>
  );
}

export default memo(TestimonialCard);
