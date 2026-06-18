"use client";

import Image from "next/image";
import { useState } from "react";
import type { Project } from "@/types/project";

interface ProjectImageProps {
  project: Pick<Project, "name" | "image" | "emoji" | "bgColor">;
  featured?: boolean;
  priority?: boolean;
  className?: string;
}

export function ProjectImage({
  project,
  featured = false,
  priority = false,
  className = "",
}: ProjectImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`absolute inset-0 flex items-center justify-center ${project.bgColor}`}
      >
        <span
          className={`select-none opacity-30 ${featured ? "text-[120px]" : "text-[72px]"}`}
        >
          {project.emoji}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={project.image}
      alt={project.name}
      fill
      priority={priority}
      sizes={
        featured
          ? "(max-width: 768px) 100vw, 100vw"
          : "(max-width: 768px) 100vw, 50vw"
      }
      className={`object-cover transition-transform duration-500 group-hover:scale-105 ${className}`}
      onError={() => setHasError(true)}
    />
  );
}
