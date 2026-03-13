import Image from "next/image"
import { cn } from "@/lib/utils"

interface AvatarProps {
  name: string
  picture: string
  size?: "sm" | "md"
}

export function Avatar({ name, picture, size = "md" }: AvatarProps) {
  return (
    <div className="flex items-center gap-3">
      <Image
        src={picture || "/placeholder.svg"}
        alt={name}
        width={size === "sm" ? 32 : 48}
        height={size === "sm" ? 32 : 48}
        className={cn(
          "rounded-full object-cover",
          size === "sm" ? "w-8 h-8" : "w-12 h-12"
        )}
      />
      <span className={cn(
        "font-medium",
        size === "sm" ? "text-sm" : "text-base"
      )}>
        {name}
      </span>
    </div>
  )
}
