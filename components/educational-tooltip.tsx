"use client"

import { HelpCircle } from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Button } from "@/components/ui/button"

interface EducationalTooltipProps {
  title: string
  content: string
  learnMore?: string
}

export default function EducationalTooltip({ title, content, learnMore }: EducationalTooltipProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="h-5 w-5 rounded-full">
          <HelpCircle className="h-4 w-4 text-muted-foreground hover:text-foreground transition-colors" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-4" side="top">
        <div className="space-y-2">
          <h4 className="font-semibold text-sm">{title}</h4>
          <p className="text-sm text-muted-foreground leading-relaxed">{content}</p>
          {learnMore && (
            <div className="pt-2 border-t">
              <p className="text-xs text-muted-foreground italic">{learnMore}</p>
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  )
}
