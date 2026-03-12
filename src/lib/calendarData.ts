// Calendar/Timetable Data Types and Mock Data

export type SessionType = 'online' | 'in-person';
export type EventStatus = 'scheduled' | 'live' | 'completed' | 'cancelled';
export type RecurrencePattern = 'none' | 'daily' | 'weekly' | 'biweekly' | 'monthly';
export type RegistrationStatus = 'registered' | 'waitlisted' | 'not-registered';

export interface CalendarEvent {
  id: string;
  title: string;
  description: string;
  moduleId: string;
  moduleName: string;
  moduleNumber: number;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:MM
  endTime: string; // HH:MM
  sessionType: SessionType;
  status: EventStatus;
  // Online session details
  onlineLink?: string;
  onlinePlatform?: 'zoom' | 'teams' | 'google-meet' | 'other';
  recordingLink?: string; // For completed sessions
  recordingPassword?: string;
  // In-person session details
  venue?: string;
  roomNumber?: string;
  buildingName?: string;
  address?: string;
  // Common details
  facilitator: string;
  facilitatorEmail: string;
  maxAttendees?: number;
  registeredAttendees?: number;
  waitlistCount?: number;
  materials?: string[];
  notes?: string;
  // Recurrence
  recurrence: RecurrencePattern;
  recurrenceEndDate?: string;
  parentEventId?: string; // For recurring event instances
  // Registration
  registrationRequired: boolean;
  registrationDeadline?: string;
  // Notifications
  notificationsSent?: boolean;
  reminderSent?: boolean;
  // Metadata
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface EventRegistration {
  id: string;
  eventId: string;
visitorId: string;
  learnerName: string;
  learnerEmail: string;
  status: RegistrationStatus;
  registeredAt: string;
  waitlistPosition?: number;
}

export interface Tutor {
  id: string;
  name: string;
  email: string;
  modules: string[];
  avatarInitials: string;
}

export interface NotificationPreference {
  learnerId: string;
  emailReminders: boolean;
  reminderDaysBefore: number;
  reminderHoursBefore: number;
}

// Mock Tutors
export const mockTutors: Tutor[] = [
  {
    id: 'tutor-1',
    name: 'Dr. Mokoena',
    email: 'mokoena@nipmo.org.za',
    modules: ['module-1', 'module-2'],
    avatarInitials: 'DM'
  },
  {
    id: 'tutor-2',
    name: 'Prof. Ndlovu',
    email: 'ndlovu@thensa.org.za',
    modules: ['module-1', 'module-3'],
    avatarInitials: 'PN'
  },
  {
    id: 'tutor-3',
    name: 'Ms. Van Wyk',
    email: 'vanwyk@nipmo.org.za',
    modules: ['module-2', 'module-4'],
    avatarInitials: 'VW'
  },
  {
    id: 'tutor-4',
    name: 'Mr. Govender',
    email: 'govender@thensa.org.za',
    modules: ['module-3', 'module-5'],
    avatarInitials: 'MG'
  },
  {
    id: 'tutor-5',
    name: 'Dr. Pillay',
    email: 'pillay@nipmo.org.za',
    modules: ['module-4', 'module-6'],
    avatarInitials: 'DP'
  }
];

// Mock Calendar Events
export const mockCalendarEvents: CalendarEvent[] = [
  // Completed events with recordings
  {
    id: 'event-1',
    title: 'Stakeholder Mapping Workshop',
    description: 'Interactive workshop on identifying and mapping key stakeholders in the technology transfer ecosystem.',
    moduleId: 'module-1',
    moduleName: 'Stakeholder Engagement in the TT Environment',
    moduleNumber: 1,
    date: '2026-01-08',
    startTime: '09:00',
    endTime: '12:00',
    sessionType: 'online',
    status: 'completed',
    onlineLink: 'https://zoom.us/j/123456789',
    onlinePlatform: 'zoom',
    recordingLink: 'https://zoom.us/rec/share/stakeholder-mapping-workshop-2026',
    recordingPassword: 'TT2026!',
    facilitator: 'Dr. Mokoena',
    facilitatorEmail: 'mokoena@nipmo.org.za',
    maxAttendees: 30,
    registeredAttendees: 25,
    materials: ['Stakeholder Mapping Template.pdf', 'Workshop Slides.pptx'],
    notes: 'Please complete the pre-workshop reading before attending.',
    recurrence: 'none',
    registrationRequired: true,
    notificationsSent: true,
    reminderSent: true,
    createdBy: 'tutor-1',
    createdAt: '2026-01-01',
    updatedAt: '2026-01-09'
  },
  {
    id: 'event-2',
    title: 'Engagement Strategies Practical Session',
    description: 'Hands-on session practicing stakeholder engagement techniques with role-play scenarios.',
    moduleId: 'module-1',
    moduleName: 'Stakeholder Engagement in the TT Environment',
    moduleNumber: 1,
    date: '2026-01-10',
    startTime: '14:00',
    endTime: '17:00',
    sessionType: 'in-person',
    status: 'completed',
    venue: 'NIPMO Training Centre',
    roomNumber: 'Room 201',
    buildingName: 'Innovation Hub',
    address: '77 Meintjies Street, Sunnyside, Pretoria',
    facilitator: 'Prof. Ndlovu',
    facilitatorEmail: 'ndlovu@thensa.org.za',
    maxAttendees: 25,
    registeredAttendees: 22,
    materials: ['Role-play Scenarios.pdf', 'Engagement Checklist.docx'],
    recurrence: 'none',
    registrationRequired: true,
    notificationsSent: true,
    reminderSent: true,
    createdBy: 'tutor-2',
    createdAt: '2026-01-03',
    updatedAt: '2026-01-11'
  },
  // Upcoming events
  {
    id: 'event-5',
    title: 'Industry Landscape Overview',
    description: 'Understanding the South African industry landscape and identifying partnership opportunities.',
    moduleId: 'module-3',
    moduleName: 'Industry Engagement and Matchmaking',
    moduleNumber: 3,
    date: '2026-01-14',
    startTime: '14:00',
    endTime: '16:00',
    sessionType: 'online',
    status: 'scheduled',
    onlineLink: 'https://zoom.us/j/987654321',
    onlinePlatform: 'zoom',
    facilitator: 'Mr. Govender',
    facilitatorEmail: 'govender@thensa.org.za',
    maxAttendees: 40,
    registeredAttendees: 32,
    waitlistCount: 3,
    materials: ['Industry Sectors Guide.pdf'],
    recurrence: 'none',
    registrationRequired: true,
    registrationDeadline: '2026-01-13',
    notificationsSent: true,
    reminderSent: false,
    createdBy: 'tutor-4',
    createdAt: '2026-01-05',
    updatedAt: '2026-01-12'
  },
  {
    id: 'event-6',
    title: 'Matchmaking Techniques Workshop',
    description: 'Practical workshop on technology-industry matchmaking methodologies.',
    moduleId: 'module-3',
    moduleName: 'Industry Engagement and Matchmaking',
    moduleNumber: 3,
    date: '2026-01-16',
    startTime: '09:00',
    endTime: '13:00',
    sessionType: 'in-person',
    status: 'scheduled',
    venue: 'Innovation Hub Pretoria',
    roomNumber: 'Workshop Room A',
    buildingName: 'The Innovation Hub',
    address: 'Mark Shuttleworth Street, Pretoria',
    facilitator: 'Mr. Govender',
    facilitatorEmail: 'govender@thensa.org.za',
    maxAttendees: 20,
    registeredAttendees: 18,
    waitlistCount: 2,
    notes: 'Bring case studies from your institution.',
    recurrence: 'none',
    registrationRequired: true,
    registrationDeadline: '2026-01-15',
    createdBy: 'tutor-4',
    createdAt: '2026-01-06',
    updatedAt: '2026-01-13'
  },
  {
    id: 'event-7',
    title: 'Industry Partner Pitch Session',
    description: 'Practice pitching technologies to potential industry partners with feedback.',
    moduleId: 'module-3',
    moduleName: 'Industry Engagement and Matchmaking',
    moduleNumber: 3,
    date: '2026-01-21',
    startTime: '10:00',
    endTime: '14:00',
    sessionType: 'online',
    status: 'scheduled',
    onlineLink: 'https://meet.google.com/xyz-abc-def',
    onlinePlatform: 'google-meet',
    facilitator: 'Prof. Ndlovu',
    facilitatorEmail: 'ndlovu@thensa.org.za',
    maxAttendees: 25,
    registeredAttendees: 20,
    recurrence: 'none',
    registrationRequired: true,
    registrationDeadline: '2026-01-20',
    createdBy: 'tutor-2',
    createdAt: '2026-01-10',
    updatedAt: '2026-01-15'
  },
  {
    id: 'event-8',
    title: 'Legal Frameworks Introduction',
    description: 'Overview of legal frameworks governing technology transfer and IP licensing.',
    moduleId: 'module-4',
    moduleName: 'Business Law, Negotiations, and Deal Structuring',
    moduleNumber: 4,
    date: '2026-01-28',
    startTime: '09:00',
    endTime: '11:00',
    sessionType: 'online',
    status: 'scheduled',
    onlineLink: 'https://teams.microsoft.com/meet/legal101',
    onlinePlatform: 'teams',
    facilitator: 'Dr. Pillay',
    facilitatorEmail: 'pillay@nipmo.org.za',
    maxAttendees: 50,
    registeredAttendees: 35,
    recurrence: 'none',
    registrationRequired: false,
    createdBy: 'tutor-5',
    createdAt: '2026-01-15',
    updatedAt: '2026-01-20'
  },
  // Recurring weekly session
  {
    id: 'event-weekly-1',
    title: 'Weekly Q&A Session',
    description: 'Open Q&A session for all programme participants. Bring your questions about any module.',
    moduleId: 'module-1',
    moduleName: 'General Programme Support',
    moduleNumber: 0,
    date: '2026-01-17',
    startTime: '15:00',
    endTime: '16:00',
    sessionType: 'online',
    status: 'scheduled',
    onlineLink: 'https://teams.microsoft.com/meet/weekly-qa',
    onlinePlatform: 'teams',
    facilitator: 'Dr. Mokoena',
    facilitatorEmail: 'mokoena@nipmo.org.za',
    maxAttendees: 100,
    registeredAttendees: 45,
    recurrence: 'weekly',
    recurrenceEndDate: '2026-03-28',
    registrationRequired: false,
    createdBy: 'tutor-1',
    createdAt: '2026-01-10',
    updatedAt: '2026-01-12'
  },
  {
    id: 'event-9',
    title: 'Negotiation Skills Workshop',
    description: 'Interactive workshop on negotiation strategies for licensing deals.',
    moduleId: 'module-4',
    moduleName: 'Business Law, Negotiations, and Deal Structuring',
    moduleNumber: 4,
    date: '2026-02-04',
    startTime: '09:00',
    endTime: '16:00',
    sessionType: 'in-person',
    status: 'scheduled',
    venue: 'NIPMO Head Office',
    roomNumber: 'Boardroom 1',
    buildingName: 'DSTI Building',
    address: 'CSIR Campus, Meiring Naude Road, Pretoria',
    facilitator: 'Dr. Pillay',
    facilitatorEmail: 'pillay@nipmo.org.za',
    maxAttendees: 20,
    registeredAttendees: 15,
    notes: 'Full-day session. Refreshments provided.',
    recurrence: 'none',
    registrationRequired: true,
    registrationDeadline: '2026-02-02',
    createdBy: 'tutor-5',
    createdAt: '2026-01-18',
    updatedAt: '2026-01-25'
  },
  {
    id: 'event-10',
    title: 'Funding Landscape Webinar',
    description: 'Comprehensive overview of funding sources for technology commercialization in SA.',
    moduleId: 'module-5',
    moduleName: 'Funding Sources and Investor Requirements',
    moduleNumber: 5,
    date: '2026-02-18',
    startTime: '14:00',
    endTime: '16:00',
    sessionType: 'online',
    status: 'scheduled',
    onlineLink: 'https://zoom.us/j/funding2026',
    onlinePlatform: 'zoom',
    facilitator: 'Mr. Govender',
    facilitatorEmail: 'govender@thensa.org.za',
    maxAttendees: 60,
    registeredAttendees: 42,
    recurrence: 'none',
    registrationRequired: true,
    registrationDeadline: '2026-02-16',
    createdBy: 'tutor-4',
    createdAt: '2026-02-01',
    updatedAt: '2026-02-10'
  }
];

// Mock Registrations
export const mockRegistrations: EventRegistration[] = [
  {
    id: 'reg-1',
    eventId: 'event-5',
    visitorId: 'learner-1',
    learnerName: 'Thabang Jase',
    learnerEmail: 'thabang.jase@institution.co.za',
    status: 'registered',
    registeredAt: '2026-01-10T09:00:00'
  },
  {
    id: 'reg-2',
    eventId: 'event-6',
    visitorId: 'learner-1',
    learnerName: 'Thabang Jase',
    learnerEmail: 'thabang.jase@institution.co.za',
    status: 'registered',
    registeredAt: '2026-01-10T09:15:00'
  },
  {
    id: 'reg-3',
    eventId: 'event-7',
    visitorId: 'learner-1',
    learnerName: 'Thabang Jase',
    learnerEmail: 'thabang.jase@institution.co.za',
    status: 'waitlisted',
    registeredAt: '2026-01-12T14:00:00',
    waitlistPosition: 1
  }
];

// Helper functions
export function getEventsByDate(events: CalendarEvent[], date: string): CalendarEvent[] {
  return events.filter(e => e.date === date);
}

export function getEventsByMonth(events: CalendarEvent[], year: number, month: number): CalendarEvent[] {
  const monthStr = month.toString().padStart(2, '0');
  return events.filter(e => e.date.startsWith(`${year}-${monthStr}`));
}

export function getUpcomingEvents(events: CalendarEvent[], limit?: number): CalendarEvent[] {
  const today = new Date().toISOString().split('T')[0];
  const upcoming = events
    .filter(e => e.date >= today && e.status !== 'cancelled')
    .sort((a, b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime));
  return limit ? upcoming.slice(0, limit) : upcoming;
}

export function getEventsByModule(events: CalendarEvent[], moduleId: string): CalendarEvent[] {
  return events.filter(e => e.moduleId === moduleId);
}

export function formatEventTime(startTime: string, endTime: string): string {
  return `${startTime} - ${endTime}`;
}

export function getEventDuration(startTime: string, endTime: string): string {
  const [startH, startM] = startTime.split(':').map(Number);
  const [endH, endM] = endTime.split(':').map(Number);
  const totalMinutes = (endH * 60 + endM) - (startH * 60 + startM);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (minutes === 0) return `${hours}h`;
  return `${hours}h ${minutes}m`;
}

export function getPlatformIcon(platform?: string): string {
  switch (platform) {
    case 'zoom': return 'Zoom';
    case 'teams': return 'Microsoft Teams';
    case 'google-meet': return 'Google Meet';
    default: return 'Online';
  }
}

export function getRecurrenceLabel(pattern: RecurrencePattern): string {
  switch (pattern) {
    case 'daily': return 'Daily';
    case 'weekly': return 'Weekly';
    case 'biweekly': return 'Every 2 weeks';
    case 'monthly': return 'Monthly';
    default: return 'One-time';
  }
}

// Generate iCal file content
export function generateICalEvent(event: CalendarEvent): string {
  const formatDate = (date: string, time: string) => {
    const d = new Date(`${date}T${time}:00`);
    return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  };

  const startDate = formatDate(event.date, event.startTime);
  const endDate = formatDate(event.date, event.endTime);

  let location = '';
  if (event.sessionType === 'online' && event.onlineLink) {
    location = event.onlineLink;
  } else if (event.sessionType === 'in-person') {
    location = [event.venue, event.roomNumber, event.buildingName, event.address]
      .filter(Boolean)
      .join(', ');
  }

  const ical = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//NIPMO Learning//Calendar//EN
BEGIN:VEVENT
UID:${event.id}@nipmo-learning.co.za
DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')}
DTSTART:${startDate}
DTEND:${endDate}
SUMMARY:${event.title}
DESCRIPTION:${event.description.replace(/\n/g, '\\n')}${event.onlineLink ? '\\n\\nJoin Link: ' + event.onlineLink : ''}
LOCATION:${location}
ORGANIZER;CN=${event.facilitator}:mailto:${event.facilitatorEmail}
STATUS:${event.status === 'cancelled' ? 'CANCELLED' : 'CONFIRMED'}
END:VEVENT
END:VCALENDAR`;

  return ical;
}

// Generate Google Calendar URL
export function generateGoogleCalendarUrl(event: CalendarEvent): string {
  const formatGoogleDate = (date: string, time: string) => {
    return `${date.replace(/-/g, '')}T${time.replace(/:/g, '')}00`;
  };

  const startDate = formatGoogleDate(event.date, event.startTime);
  const endDate = formatGoogleDate(event.date, event.endTime);

  let location = '';
  if (event.sessionType === 'online' && event.onlineLink) {
    location = event.onlineLink;
  } else if (event.sessionType === 'in-person') {
    location = [event.venue, event.roomNumber, event.buildingName, event.address]
      .filter(Boolean)
      .join(', ');
  }

  const details = event.description + (event.onlineLink ? `\n\nJoin Link: ${event.onlineLink}` : '');

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    dates: `${startDate}/${endDate}`,
    details: details,
    location: location,
    ctz: 'Africa/Johannesburg'
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

// Check if event is full
export function isEventFull(event: CalendarEvent): boolean {
  if (!event.maxAttendees) return false;
  return (event.registeredAttendees || 0) >= event.maxAttendees;
}

// Get available spots
export function getAvailableSpots(event: CalendarEvent): number {
  if (!event.maxAttendees) return -1; // Unlimited
  return Math.max(0, event.maxAttendees - (event.registeredAttendees || 0));
}

// Check registration deadline
export function isRegistrationOpen(event: CalendarEvent): boolean {
  if (!event.registrationRequired) return true;
  if (!event.registrationDeadline) return true;
  const today = new Date().toISOString().split('T')[0];
  return event.registrationDeadline >= today;
}

// Generate recurring event instances
export function generateRecurringInstances(event: CalendarEvent, untilDate: string): CalendarEvent[] {
  if (event.recurrence === 'none') return [event];

  const instances: CalendarEvent[] = [];
  const currentDate = new Date(event.date);
  const endDate = new Date(event.recurrenceEndDate || untilDate);
  let instanceCount = 0;

  while (currentDate <= endDate && instanceCount < 52) { // Max 52 instances (1 year of weekly)
    const dateStr = currentDate.toISOString().split('T')[0];

    instances.push({
      ...event,
      id: instanceCount === 0 ? event.id : `${event.id}-${instanceCount}`,
      date: dateStr,
      parentEventId: instanceCount === 0 ? undefined : event.id
    });

    // Increment date based on recurrence pattern
    switch (event.recurrence) {
      case 'daily':
        currentDate.setDate(currentDate.getDate() + 1);
        break;
      case 'weekly':
        currentDate.setDate(currentDate.getDate() + 7);
        break;
      case 'biweekly':
        currentDate.setDate(currentDate.getDate() + 14);
        break;
      case 'monthly':
        currentDate.setMonth(currentDate.getMonth() + 1);
        break;
    }

    instanceCount++;
  }

  return instances;
}
