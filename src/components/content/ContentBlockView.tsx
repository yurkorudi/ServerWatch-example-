import { Info } from 'lucide-react';
import type { ContentBlock } from '../../content/content.types';

function assertNever(value: never): never {
  throw new Error(`Unknown content block: ${JSON.stringify(value)}`);
}

export function ContentBlockView({ block }: { readonly block: ContentBlock }) {
  switch (block.kind) {
    case 'paragraph':
      return <p className="text-sm leading-relaxed text-muted">{block.text}</p>;

    case 'list': {
      const ListTag = block.ordered ? 'ol' : 'ul';
      return (
        <ListTag
          className={`space-y-2 pl-5 text-sm leading-relaxed text-muted marker:text-accent ${
            block.ordered ? 'list-decimal' : 'list-disc'
          }`}
        >
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ListTag>
      );
    }

    case 'code':
      return (
        <pre className="overflow-x-auto rounded-xl border border-line bg-surface p-4 font-mono text-xs leading-relaxed text-accent">
          <code>{block.code}</code>
        </pre>
      );

    case 'note':
      return (
        <div className="flex gap-3 rounded-xl border border-accent/30 bg-accent/5 p-4 text-xs leading-relaxed text-ink">
          <Info className="w-4 h-4 shrink-0 text-accent" />
          <p>{block.text}</p>
        </div>
      );

    default:
      // Compile-time guard: adding a new block kind without rendering it fails the build.
      return assertNever(block);
  }
}
