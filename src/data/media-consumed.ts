import { format } from "date-fns";

export interface MediaLink {
    label: string;
    href: string;
}

export interface MediaWeek {
    weekOf: string;
    links: MediaLink[];
}

export function formatMediaWeekLabel(weekOf: string): string {
    return format(new Date(weekOf), "LLLL, 'W'II RRRR");
}

export function getMediaWeekPath(weekOf: string): string {
    return `/media-i-consumed/${weekOf}`;
}

// Keep the newest week first so the page order stays predictable without extra sorting logic.
export const mediaConsumedByWeek: MediaWeek[] = [
    {
        weekOf: "2026-04-13",
        links: [
            {
                label: "Everything is a win when the goal is to experience",
                href: "https://yearlyblues.substack.com/p/everything-is-a-win-when-the-goal?r=lyyyh&utm_medium=ios&triedRedirect=true",
            },
            {
                label: "Treat your to-read pile like a river",
                href: "https://www.oliverburkeman.com/river",
            },
            {
                label: "If You Don't Design Your Career, Someone Else Will",
                href: "https://gregmckeown.com/if-you-dont-design-your-career-someone-else-will/",
            },
            {
                label: "You Should Be Building Your Own Thing for the First 2 Hours of Every Day ",
                href: "https://x.com/tim_denning/status/2015003038088573403?s=12",
            },
        ],
    },
];
