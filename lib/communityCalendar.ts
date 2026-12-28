// Laramie Community Events: the public Google Calendar that the weekly
// community event calendar process fills in after the event list is approved.
//
// The API key is meant to be public. In Google Cloud (project "Laramie ScriptRoom",
// key "Website calendar (read only)") it is limited to the Google Calendar API
// and to requests from https://laramie247.com/* and https://www.laramie247.com/*.
export const COMMUNITY_CALENDAR_ID =
    'c_e830ad92168c130f66d23b809e70e7b5f60eac8df6e2933358a1719d15e44076@group.calendar.google.com';
export const GOOGLE_CALENDAR_API_KEY = 'AIzaSyAFwbWBv1BeduakYqnTEfz48l6BwhuHNrU';

// Times are always shown in Laramie time, wherever the visitor is.
export const CALENDAR_TIME_ZONE = 'America/Denver';

// How far ahead the Event Board looks.
export const DAYS_AHEAD = 30;

// Links for visitors who want the calendar on their own phone or computer.
// (The cid value is the calendar ID in base64, as Google's own share link gives it.)
export const GOOGLE_CALENDAR_SUBSCRIBE_URL =
    'https://calendar.google.com/calendar/u/0?cid=Y19lODMwYWQ5MjE2OGMxMzBmNjZkMjNiODA5ZTcwZTdiNWY2MGVhYzhkZjZlMjkzMzM1OGExNzE5ZDE1ZTQ0MDc2QGdyb3VwLmNhbGVuZGFyLmdvb2dsZS5jb20';
export const ICAL_SUBSCRIBE_URL =
    `webcal://calendar.google.com/calendar/ical/${encodeURIComponent(COMMUNITY_CALENDAR_ID)}/public/basic.ics`;

export interface CommunityEvent {
    id: string;
    title: string;
    description: string;
    location: string;
    allDay: boolean;
    start: Date;
    end: Date;
    link: string;
    // Set for repeating events (for example a festival every night). The Event
    // Board shows the next date once, with how many more dates follow.
    seriesId: string;
    moreDates: number;
    lastDate: Date | null;
    // From the repeating event's own rule, for example "Every day through Jan 31".
    repeatText: string;
}

interface GoogleEvent {
    id?: string;
    recurringEventId?: string;
    summary?: string;
    description?: string;
    location?: string;
    htmlLink?: string;
    start?: { date?: string; dateTime?: string };
    end?: { date?: string; dateTime?: string };
}

// Event descriptions from Google Calendar can contain simple HTML. Show them as plain text.
function toPlainText(html: string): string {
    return html
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<\/p>/gi, '\n')
        .replace(/<[^>]+>/g, '')
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .trim();
}

// All-day events come as a plain date (YYYY-MM-DD). Pin them to noon UTC so they
// land on the right day in Laramie time.
function parseWhen(when?: { date?: string; dateTime?: string }): Date {
    if (when?.dateTime) return new Date(when.dateTime);
    if (when?.date) return new Date(`${when.date}T12:00:00Z`);
    return new Date(NaN);
}

export async function fetchCommunityEvents(signal?: AbortSignal): Promise<CommunityEvent[]> {
    const now = new Date();
    const until = new Date(now.getTime() + DAYS_AHEAD * 24 * 60 * 60 * 1000);
    const params = new URLSearchParams({
        key: GOOGLE_CALENDAR_API_KEY,
        singleEvents: 'true',
        orderBy: 'startTime',
        timeMin: now.toISOString(),
        timeMax: until.toISOString(),
        maxResults: '250',
        timeZone: CALENDAR_TIME_ZONE,
    });
    const url = `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(COMMUNITY_CALENDAR_ID)}/events?${params}`;

    const response = await fetch(url, { signal });
    if (!response.ok) {
        throw new Error(`Google Calendar returned ${response.status}`);
    }
    const data: { items?: GoogleEvent[] } = await response.json();

    const events = (data.items ?? [])
        .map((item) => ({
            id: item.id ?? '',
            title: item.summary?.trim() || 'Untitled event',
            description: toPlainText(item.description ?? ''),
            location: item.location?.trim() ?? '',
            allDay: Boolean(item.start?.date && !item.start?.dateTime),
            start: parseWhen(item.start),
            end: parseWhen(item.end),
            link: item.htmlLink ?? '',
            seriesId: item.recurringEventId ?? '',
            moreDates: 0,
            lastDate: null as Date | null,
            repeatText: '',
        }))
        .filter((event) => !Number.isNaN(event.start.getTime()));

    // Keep only the next date of each repeating event.
    const firstOfSeries = new Map<string, CommunityEvent>();
    const result: CommunityEvent[] = [];
    for (const event of events) {
        if (!event.seriesId) {
            result.push(event);
            continue;
        }
        const first = firstOfSeries.get(event.seriesId);
        if (!first) {
            firstOfSeries.set(event.seriesId, event);
            result.push(event);
        } else {
            first.moreDates += 1;
            first.lastDate = event.start;
        }
    }

    // Look up each repeating event's rule once, so the page can say how long it really runs
    // (the list above only reaches DAYS_AHEAD days).
    await Promise.all(
        [...firstOfSeries.values()].map(async (event) => {
            try {
                event.repeatText = await fetchRepeatText(event.seriesId, signal);
            } catch {
                // Fall back to the "also on N more dates" line.
            }
        }),
    );
    return result;
}

const FREQUENCY_TEXT: Record<string, string> = {
    DAILY: 'Every day',
    WEEKLY: 'Every week',
    MONTHLY: 'Every month',
    YEARLY: 'Every year',
};

async function fetchRepeatText(seriesId: string, signal?: AbortSignal): Promise<string> {
    const params = new URLSearchParams({ key: GOOGLE_CALENDAR_API_KEY, timeZone: CALENDAR_TIME_ZONE });
    const url = `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(COMMUNITY_CALENDAR_ID)}/events/${encodeURIComponent(seriesId)}?${params}`;
    const response = await fetch(url, { signal });
    if (!response.ok) return '';
    const data: { recurrence?: string[] } = await response.json();
    const rule = (data.recurrence ?? []).find((line) => line.startsWith('RRULE:'));
    if (!rule) return '';

    const parts = Object.fromEntries(
        rule.slice('RRULE:'.length).split(';').map((part) => part.split('=') as [string, string]),
    );
    const interval = Number(parts.INTERVAL ?? '1');
    const frequency = interval === 1 ? FREQUENCY_TEXT[parts.FREQ] : '';
    if (!frequency) return '';

    // UNTIL is either YYYYMMDD or YYYYMMDDTHHMMSSZ.
    const until = parts.UNTIL?.match(/^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})Z)?$/);
    if (!until) return frequency;
    const [, y, m, d, hh = '12', mm = '00', ss = '00'] = until;
    const untilDate = new Date(`${y}-${m}-${d}T${hh}:${mm}:${ss}Z`);
    const untilText = new Intl.DateTimeFormat('en-US', { timeZone: CALENDAR_TIME_ZONE, month: 'short', day: 'numeric' }).format(untilDate);
    return `${frequency} through ${untilText}`;
}
