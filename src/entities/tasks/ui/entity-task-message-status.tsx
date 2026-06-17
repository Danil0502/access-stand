import { Badge } from '@/shared/ui/components/badge';
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/ui/components/popover';
import { useState } from 'react';
import { HelpCircle } from 'lucide-react';

export const EntityTaskMessageStatus = ({ message }: { message: string }) => {
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Badge variant="outline" className="bg-red-100 text-red-800 cursor-pointer">
          <HelpCircle className="w-4 h-4" />
        </Badge>
      </PopoverTrigger>
      <PopoverContent
        side="left"
        className="bg-red-100 border-none text-red-800 font-semibold px-3 py-1"
      >
        {message}
      </PopoverContent>
    </Popover>
  );
};
