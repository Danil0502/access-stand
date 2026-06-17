import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/components/card';
import { Button } from '@/shared/ui/components/button';
import { Check, Copy } from 'lucide-react';

interface JsonCardProps {
  value: unknown;
}

const INDENT = 16;

function JsonNode({
  value,
  level = 0,
  collapsed = true,
}: {
  value: unknown;
  level?: number;
  collapsed?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(!collapsed);
  const paddingLeft = { paddingLeft: level * INDENT } as React.CSSProperties;

  if (value && typeof value === 'object') {
    if (Array.isArray(value)) {
      return (
        <div style={paddingLeft} className="break-words">
          <button
            type="button"
            aria-expanded={isOpen}
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700"
          >
            <span aria-hidden>{isOpen ? '▼' : '▶'}</span>
            <span className="text-xs">Array[{value.length}]</span>
          </button>

          {isOpen && (
            <div className="mt-1">
              {(value as unknown[]).map((item, idx) => (
                <div key={idx} className="pl-3">
                  <JsonNode value={item} level={level + 1} collapsed={true} />
                  {idx < (value as unknown[]).length - 1 ? ',' : ''}
                </div>
              ))}
            </div>
          )}
        </div>
      );
    }

    const entries = Object.entries(value as Record<string, unknown>);

    return (
      <div style={paddingLeft} className="break-words">
        <button
          type="button"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700"
        >
          <span aria-hidden>{isOpen ? '▼' : '▶'}</span>
          <span className="text-xs">Object {`{${entries.length}}`}</span>
        </button>

        {isOpen && (
          <div className="mt-1">
            {entries.map(([key, val], idx) => (
              <div key={key} className="flex gap-2 items-start pl-3 break-words">
                <span className="text-blue-600">{`"${key}"`}</span>
                <span className="text-gray-500">:</span>
                <div className="flex-1">
                  <JsonNode value={val} level={level + 1} collapsed={true} />
                  {idx < entries.length - 1 ? ',' : ''}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (typeof value === 'string') {
    return <span className="text-green-600">{`"${value}"`}</span>;
  }

  if (typeof value === 'number') {
    return <span className="text-yellow-600">{value}</span>;
  }

  if (typeof value === 'boolean') {
    return <span className="text-purple-600">{String(value)}</span>;
  }

  if (value === null) {
    return <span className="italic text-gray-400">null</span>;
  }

  return null;
}

export function JsonCard({ value }: JsonCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(value, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (e) {
      // просто тупо игнорим
    }
  };

  return (
    <Card className="gap-2 w-full max-w-full rounded-2xl overflow-hidden py-2">
      <CardHeader className="flex items-center justify-between">
        <CardTitle className="font-medium">Json.Data</CardTitle>
        <div className="flex items-center gap-2">
          <span className="text-xs bg-muted px-2 py-1 rounded-md text-gray-600">JSON</span>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={handleCopy}
            aria-label="Copy JSON"
          >
            {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
          </Button>
          {copied && <span className="text-xs text-gray-500">Copied</span>}
        </div>
      </CardHeader>

      <CardContent>
        <div className="font-mono whitespace-pre-wrap break-words max-h-[60vh] overflow-auto">
          <JsonNode value={value} level={0} collapsed={false} />
        </div>
      </CardContent>
    </Card>
  );
}
