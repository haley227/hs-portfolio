import { Fragment } from 'react';

export const isTodo = (value?: string) => !!value && value.trimStart().startsWith('TODO');

/** Renders a content string, highlighting unfilled "TODO" placeholders. */
export function T({ children }: { children: string }) {
  return isTodo(children) ? <span className="todo">{children}</span> : <>{children}</>;
}

/** Like <T>, but `*wrapped*` phrases are set in italic accent type. */
export function Emphasis({ children }: { children: string }) {
  if (isTodo(children)) return <T>{children}</T>;
  return (
    <>
      {children.split('*').map((part, i) =>
        i % 2 ?
          <em key={i} className="italic text-accent">
            {part}
          </em>
        : <Fragment key={i}>{part}</Fragment>,
      )}
    </>
  );
}
