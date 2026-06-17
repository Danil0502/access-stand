'use client';

import * as React from 'react';
import { useTheme } from 'next-themes';
import { SunDim, MoonStar, Monitor } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@/shared/ui/components/dropdown-menu';
import { Button } from '@/shared/ui/components/button';
import { cn } from '@/shared/ui/utils';

export function FeatureHeaderModeToggle() {
  const [mounted, setMounted] = React.useState(false);
  const { setTheme, resolvedTheme } = useTheme();

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const isActive = (theme: string) => resolvedTheme === theme;

  if (!mounted) {
    return (
      <Button
        variant="ghost"
        size="sm"
        className="h-8 w-8 rounded-full border border-input bg-background p-0"
        aria-label="Загрузка темы..."
      />
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="cursor-pointer h-8 w-8 rounded-full border border-input bg-accent"
          title="Toggle theme"
        >
          {resolvedTheme === 'light' && <SunDim className="h-6 w-6" />}
          {resolvedTheme === 'dark' && <MoonStar className="h-4 w-4" />}
          {resolvedTheme === 'system' && <Monitor className="h-4 w-4" />}
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-[140px]">
        <DropdownMenuItem onClick={() => setTheme('light')}>
          <SunDim className={cn('mr-2 h-4 w-4', isActive('light') && 'text-yellow-500')} />
          Светлая
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme('dark')}>
          <MoonStar className={cn('mr-2 h-4 w-4', isActive('dark') && 'text-indigo-400')} />
          Тёмная
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme('system')}>
          <Monitor className={cn('mr-2 h-4 w-4', isActive('system') && 'text-gray-500')} />
          Системная
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

// import * as React from "react"
// import { useTheme } from "next-themes"
// import { SunDim, MoonStar } from "lucide-react"
// import { cn } from "@/shared/ui/utils"

// export function ModeToggle() {
//   const { resolvedTheme, setTheme } = useTheme()
//   const nextTheme = resolvedTheme === "light" ? "dark" : "light"

//   return (
//     <button
//       onClick={() => setTheme(nextTheme)}
//       aria-label="Сменить тему"
//       className={cn(
//         "relative w-12 h-12 rounded-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-black overflow-hidden flex items-center justify-center transition-all duration-300 hover:scale-105"
//       )}
//     >
//       <div
//         className={cn(
//           "absolute inset-0 z-0 transition-colors duration-500",
//           resolvedTheme === "light"
//           ? "bg-black/25"
//           : "bg-white/25"

//         )}
//         style={{
//           clipPath: "polygon(0 0, 100% 0, 0 100%)",
//           transform: "rotate(0deg)",
//         }}
//       />

//       <div
//         className={cn(
//           "absolute w-14 h-[1px] rotate-[135deg] z-10 transition-colors duration-300",
//           resolvedTheme === "light" ? "bg-black" : "bg-gray-500"
//         )}
//       />

//       <div className="relative z-20 w-full h-full">
//         <SunDim
//           className={cn(
//             "absolute left-1 top-1 w-5 h-5 text-black dark:text-white transition-opacity duration-300",
//             resolvedTheme === "light" ? "opacity-100" : "opacity-60"
//           )}
//         />
//         <MoonStar
//           className={cn(
//             "absolute right-1 bottom-1 w-5 h-5 text-black dark:text-white transition-opacity duration-300",
//             resolvedTheme === "dark" ? "opacity-100" : "opacity-60"
//           )}
//         />
//       </div>
//     </button>
//   )
// }
