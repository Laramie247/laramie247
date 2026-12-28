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
}

interface GoogleEvent {
    id?: string;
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

    return (data.items ?? [])
        .map((item) => ({
            id: item.id ?? '',
            title: item.summary?.trim() || 'Untitled event',
            description: toPlainText(item.description ?? ''),
            location: item.location?.trim() ?? '',
            allDay: Boolean(item.start?.date && !item.start?.dateTime),
            start: parseWhen(item.start),
            end: parseWhen(item.end),
            link: item.htmlLink ?? '',
        }))
        .filter((event) => !Number.isNaN(event.start.getTime()));
}
