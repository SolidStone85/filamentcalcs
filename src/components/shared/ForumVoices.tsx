export type ForumVoice = {
  quote: string;
  who: string;
  where: string;
  when: string;
  url: string;
};

type Props = {
  title?: string;
  voices: ForumVoice[];
};

// Short, attributed quotes from public threads. They show the problem in the
// words of people who hit it; each links to its thread.
export function ForumVoices({ title = "What people run into", voices }: Props) {
  return (
    <aside className="not-prose rounded-xl border border-border bg-card p-5">
      <p className="text-xs font-semibold uppercase tracking-wider text-primary">{title}</p>
      <ul className="mt-4 space-y-4">
        {voices.map((voice) => (
          <li key={voice.quote} className="border-l-2 border-primary/50 pl-4">
            <blockquote className="text-sm leading-6 text-foreground">“{voice.quote}”</blockquote>
            <p className="mt-1 text-xs text-muted-foreground">
              {voice.who},{" "}
              <a href={voice.url} className="underline underline-offset-4 hover:text-primary" rel="noopener noreferrer" target="_blank">
                {voice.where}
              </a>
              , {voice.when}
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs leading-5 text-muted-foreground">
        Individual user reports, quoted for context. Not verified by this site.
      </p>
    </aside>
  );
}
