'use client';

import { useEffect, useState } from 'react';
import {
    CALENDAR_TIME_ZONE,
    DAYS_AHEAD,
    GOOGLE_CALENDAR_SUBSCRIBE_URL,
    ICAL_SUBSCRIBE_URL,
    fetchCommunityEvents,
    type CommunityEvent,
} from '@/lib/communityCalendar';

type Status = 'loading' | 'ready' | 'error';

const dayKey = new Intl.DateTimeFormat('en-CA', { timeZone: CALENDAR_TIME_ZONE, year: 'numeric', month: '2-digit', day: '2-digit' });
const dayHeading = new Intl.DateTimeFormat('en-US', { timeZone: CALENDAR_TIME_ZONE, weekday: 'long', month: 'long', day: 'numeric' });
const monthShort = new Intl.DateTimeFormat('en-US', { timeZone: CALENDAR_TIME_ZONE, month: 'short' });
const dayNumber = new Intl.DateTimeFormat('en-US', { timeZone: CALENDAR_TIME_ZONE, day: 'numeric' });
const shortDate = new Intl.DateTimeFormat('en-US', { timeZone: CALENDAR_TIME_ZONE, month: 'short', day: 'numeric' });
const timeOfDay = new Intl.DateTimeFormat('en-US', { timeZone: CALENDAR_TIME_ZONE, hour: 'numeric', minute: '2-digit' });

function whenText(event: CommunityEvent): string {
    if (event.allDay) return 'All day';
    const start = timeOfDay.format(event.start);
    const sameDay = dayKey.format(event.start) === dayKey.format(event.end);
    // Google Calendar needs an end time, so an event with no known end is saved as
    // 1 minute long. Show only its start time.
    const noSetEnd = event.end.getTime() - event.start.getTime() <= 60 * 1000;
    if (Number.isNaN(event.end.getTime()) || !sameDay || noSetEnd) return start;
    return `${start} – ${timeOfDay.format(event.end)}`;
}

function mapsLink(location: string): string {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`;
}

function groupByDay(events: CommunityEvent[]): { key: string; date: Date; events: CommunityEvent[] }[] {
    const groups = new Map<string, { key: string; date: Date; events: CommunityEvent[] }>();
    for (const event of events) {
        const key = dayKey.format(event.start);
        if (!groups.has(key)) groups.set(key, { key, date: event.start, events: [] });
        groups.get(key)!.events.push(event);
    }
    return [...groups.values()];
}

export default function CommunityCalendar() {
    const [status, setStatus] = useState<Status>('loading');
    const [events, setEvents] = useState<CommunityEvent[]>([]);

    useEffect(() => {
        const controller = new AbortController();
        fetchCommunityEvents(controller.signal)
            .then((items) => {
                setEvents(items);
                setStatus('ready');
            })
            .catch((error) => {
                if (controller.signal.aborted) return;
                console.error('Community calendar:', error);
                setStatus('error');
            });
        return () => controller.abort();
    }, []);

    const days = groupByDay(events);

    return (
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
            <div className="bg-primary-dark p-6 text-white flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold">Community Calendar</h2>
                    <p className="text-gray-300 mt-1">Upcoming events in Laramie for the next {DAYS_AHEAD} days</p>
                </div>
                <div className="flex flex-wrap gap-2 text-sm">
                    <a
                        href={GOOGLE_CALENDAR_SUBSCRIBE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border border-white/60 rounded-full px-4 py-2 hover:bg-white/10 transition-colors"
                    >
                        Add to Google Calendar
                    </a>
                    <a
                        href={ICAL_SUBSCRIBE_URL}
                        className="border border-white/60 rounded-full px-4 py-2 hover:bg-white/10 transition-colors"
                    >
                        Add to Apple or Outlook
                    </a>
                </div>
            </div>

            <div className="p-4 md:p-6" aria-live="polite">
                {status === 'loading' && (
                    <p className="text-center py-12 text-gray-500">Loading events…</p>
                )}

                {status === 'error' && (
                    <div className="text-center py-12 text-gray-600">
                        <p>We couldn&apos;t load the calendar right now.</p>
                        <p className="text-sm mt-2">
                            Please try again later, or{' '}
                            <a href={GOOGLE_CALENDAR_SUBSCRIBE_URL} target="_blank" rel="noopener noreferrer" className="underline">
                                open it in Google Calendar
                            </a>.
                        </p>
                    </div>
                )}

                {status === 'ready' && days.length === 0 && (
                    <div className="text-center py-12 text-gray-500">
                        <p>No events are listed yet for the coming weeks.</p>
                        <p className="text-sm mt-2">Check back soon!</p>
                    </div>
                )}

                {status === 'ready' && days.map((day) => (
                    <section key={day.key} className="mb-6 last:mb-0">
                        <h3 className="text-sm font-bold uppercase tracking-wide text-gray-500 border-b border-gray-200 pb-2 mb-2">
                            {dayHeading.format(day.date)}
                        </h3>
                        <ul className="divide-y divide-gray-100">
                            {day.events.map((event) => (
                                <li key={event.id} className="py-4 flex items-start gap-4">
                                    <div className="flex-shrink-0 w-14 text-center pt-1" aria-hidden="true">
                                        <div className="text-xs font-bold text-gray-500 uppercase tracking-wide">{monthShort.format(event.start)}</div>
                                        <div className="text-2xl font-bold text-gray-800">{dayNumber.format(event.start)}</div>
                                    </div>
                                    <div className="flex-grow min-w-0">
                                        <h4 className="font-bold text-gray-900 text-lg leading-snug">{event.title}</h4>
                                        <div className="flex flex-wrap text-sm text-gray-600 mt-1 gap-x-4 gap-y-1">
                                            <span>🕑 {whenText(event)}</span>
                                            {event.repeatText && <span>🔁 {event.repeatText}</span>}
                                            {!event.repeatText && event.moreDates > 0 && event.lastDate && (
                                                <span>
                                                    🔁 Also on {event.moreDates} more {event.moreDates === 1 ? 'date' : 'dates'} through {shortDate.format(event.lastDate)}
                                                </span>
                                            )}
                                            {event.location && (
                                                <a
                                                    href={mapsLink(event.location)}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="underline hover:text-gray-900 break-words"
                                                >
                                                    📍 {event.location}
                                                </a>
                                            )}
                                        </div>
                                        {event.description && (
                                            <p className="text-gray-700 text-sm mt-2 whitespace-pre-line line-clamp-3">
                                                {event.description}
                                            </p>
                                        )}
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </section>
                ))}
            </div>
        </div>
    );
}
