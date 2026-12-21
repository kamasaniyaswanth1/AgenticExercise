import type { ReactNode } from 'react';

type IconName = 'activity' | 'team' | 'trophy' | 'bolt' | 'arrow' | 'octopus' | 'clock' | 'sparkle';

const paths: Record<IconName, ReactNode> = {
  activity: <><path d="M3 12h4l3-8 4 16 3-8h4" /></>,
  team: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
  trophy: <><path d="M8 21h8m-4-4v4M7 4h10v5a5 5 0 0 1-10 0V4Z" /><path d="M7 7H4v2a4 4 0 0 0 4 4m9-6h3v2a4 4 0 0 1-4 4" /></>,
  bolt: <><path d="m13 2-3 9h7L9 22l2-9H4l9-11Z" /></>,
  arrow: <><path d="M5 12h14m-6-6 6 6-6 6" /></>,
  octopus: <><path d="M12 12a5 5 0 1 0-5-5v5" /><path d="M7 12c0 3-3 3-3 6 0 2 3 2 3 0m0-4c0 3 3 3 3 6 0 2-3 2-3 0m5-8v10c0 2 3 2 3 0m-3-9c0 3 4 3 4 6 0 2-3 2-3 0" /><circle cx="10" cy="7" r=".5" fill="currentColor" stroke="none" /><circle cx="14" cy="7" r=".5" fill="currentColor" stroke="none" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  sparkle: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" /><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" /></>,
};

type Props = { name: IconName; className?: string };

export function Icon({ name, className }: Props) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      {paths[name]}
    </svg>
  );
}
