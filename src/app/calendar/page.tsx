'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sidebar } from '@/components/Sidebar';
import { MobileNav } from '@/components/MobileNav';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Monitor,
  MapPin,
  Clock,
  User,
  BookOpen,
  ExternalLink,
  X,
  Video,
  Building2,
  Users,
  FileText,
  Copy,
  CheckCircle,
  AlertCircle,
  Download,
  Bell,
  BellOff,
  PlayCircle,
  Repeat,
  UserPlus,
  UserMinus,
  CalendarPlus
} from 'lucide-react';
import {
  mockCalendarEvents,
  mockRegistrations,
  CalendarEvent,
  EventRegistration,
  getEventsByMonth,
  formatEventTime,
  getEventDuration,
  getPlatformIcon,
  getRecurrenceLabel,
  generateICalEvent,
  generateGoogleCalendarUrl,
  isEventFull,
  getAvailableSpots,
  isRegistrationOpen
} from '@/lib/calendarData';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export default function CalendarPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentDate, setCurrentDate] = useState(new Date(2026, 0, 12)); // Jan 12, 2026
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [viewMode, setViewMode] = useState<'month' | 'list'>('month');
  const [linkCopied, setLinkCopied] = useState(false);
  const [registrations, setRegistrations] = useState<EventRegistration[]>(mockRegistrations);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [notifications, setNotifications] = useState<{[key: string]: boolean}>({});
  const [showRegistrationSuccess, setShowRegistrationSuccess] = useState(false);
  const [registrationMessage, setRegistrationMessage] = useState('');

  useEffect(() => {
    const authStatus = localStorage.getItem('isAuthenticated');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
      // Load saved notifications preferences
      const savedNotifications = localStorage.getItem('eventNotifications');
      if (savedNotifications) {
        setNotifications(JSON.parse(savedNotifications));
      }
      // Load saved registrations
      const savedRegistrations = localStorage.getItem('eventRegistrations');
      if (savedRegistrations) {
        setRegistrations(JSON.parse(savedRegistrations));
      }
    } else {
      router.push('/login');
    }
  }, [router]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8fbfb]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#a6b836] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[#9a9da0]">Loading...</p>
        </div>
      </div>
    );
  }

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date().toISOString().split('T')[0];

  const monthEvents = getEventsByMonth(mockCalendarEvents, year, month + 1);

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(newDate.getMonth() - 1);
      } else {
        newDate.setMonth(newDate.getMonth() + 1);
      }
      return newDate;
    });
  };

  const getEventsForDay = (day: number) => {
    const dateStr = `${year}-${(month + 1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
    return monthEvents.filter(e => e.date === dateStr);
  };

  const copyLink = (link: string) => {
    navigator.clipboard.writeText(link);
    setLinkCopied(true);
    setTimeout(() => setLinkCopied(false), 2000);
  };

  const downloadICalFile = (event: CalendarEvent) => {
    const icalContent = generateICalEvent(event);
    const blob = new Blob([icalContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${event.title.replace(/\s+/g, '_')}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setShowExportMenu(false);
  };

  const openGoogleCalendar = (event: CalendarEvent) => {
    window.open(generateGoogleCalendarUrl(event), '_blank');
    setShowExportMenu(false);
  };

  const getRegistrationStatus = (eventId: string): EventRegistration | undefined => {
    return registrations.find(r => r.eventId === eventId && r.learnerEmail === 'thabang.jase@institution.co.za');
  };

  const handleRegister = (event: CalendarEvent) => {
    const existingReg = getRegistrationStatus(event.id);
    if (existingReg) {
      // Unregister
      const updated = registrations.filter(r => r.id !== existingReg.id);
      setRegistrations(updated);
      localStorage.setItem('eventRegistrations', JSON.stringify(updated));
      setRegistrationMessage('You have been unregistered from this session.');
    } else {
      // Register
      const isFull = isEventFull(event);
      const newReg: EventRegistration = {
        id: `reg-${Date.now()}`,
        eventId: event.id,
        visitorId: 'learner-1',
        learnerName: 'Thabang Jase',
        learnerEmail: 'thabang.jase@institution.co.za',
        status: isFull ? 'waitlisted' : 'registered',
        registeredAt: new Date().toISOString(),
        waitlistPosition: isFull ? (event.waitlistCount || 0) + 1 : undefined
      };
      const updated = [...registrations, newReg];
      setRegistrations(updated);
      localStorage.setItem('eventRegistrations', JSON.stringify(updated));
      setRegistrationMessage(isFull
        ? `You have been added to the waitlist (Position ${newReg.waitlistPosition}).`
        : 'You have successfully registered for this session!');
    }
    setShowRegistrationSuccess(true);
    setTimeout(() => setShowRegistrationSuccess(false), 3000);
  };

  const toggleNotification = (eventId: string) => {
    const updated = { ...notifications, [eventId]: !notifications[eventId] };
    setNotifications(updated);
    localStorage.setItem('eventNotifications', JSON.stringify(updated));
  };

  const upcomingEvents = mockCalendarEvents
    .filter(e => e.status === 'scheduled')
    .sort((a, b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime))
    .slice(0, 5);

  // Generate calendar grid
  const calendarDays = [];
  for (let i = 0; i < firstDayOfMonth; i++) {
    calendarDays.push(null);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  return (
    <div className="flex min-h-screen bg-[#f8fbfb]">
      <MobileNav />
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <header className="bg-white border-b border-[#e5e8e8] sticky top-0 z-10">
          <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6 md:pl-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 ml-14 md:ml-0">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#404541]">Class Timetable</h1>
                <p className="text-[#9a9da0] mt-1">View your scheduled classes and sessions</p>
              </div>
              <div className="flex gap-2">
                <Button
                  variant={viewMode === 'month' ? 'default' : 'outline'}
                  onClick={() => setViewMode('month')}
                  className={viewMode === 'month'
                    ? 'bg-[#a6b836] hover:bg-[#8fa02e] text-white'
                    : 'border-[#e5e8e8] text-[#404541]'
                  }
                  size="sm"
                >
                  <CalendarIcon size={16} className="mr-2" />
                  Month
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'outline'}
                  onClick={() => setViewMode('list')}
                  className={viewMode === 'list'
                    ? 'bg-[#a6b836] hover:bg-[#8fa02e] text-white'
                    : 'border-[#e5e8e8] text-[#404541]'
                  }
                  size="sm"
                >
                  <FileText size={16} className="mr-2" />
                  List
                </Button>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6">
          {/* Success Toast */}
          {showRegistrationSuccess && (
            <div className="fixed top-20 right-4 z-50 bg-green-600 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-in slide-in-from-right">
              <CheckCircle size={20} />
              <span>{registrationMessage}</span>
            </div>
          )}

          {/* Legend */}
          <div className="bg-white rounded-lg border border-[#e5e8e8] p-4 mb-6">
            <div className="flex flex-wrap items-center gap-6">
              <span className="text-sm font-medium text-[#404541]">Session Types:</span>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <span className="text-sm text-[#5a5d5b]">Online Class</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                <span className="text-sm text-[#5a5d5b]">In-Person Class</span>
              </div>
              <div className="flex items-center gap-2">
                <Repeat size={14} className="text-[#53b7aa]" />
                <span className="text-sm text-[#5a5d5b]">Recurring</span>
              </div>
              <div className="flex items-center gap-2 ml-auto">
                <Badge className="bg-green-100 text-green-700 text-xs">Completed</Badge>
                <Badge className="bg-blue-100 text-blue-700 text-xs">Scheduled</Badge>
                <Badge className="bg-red-100 text-red-700 text-xs">Cancelled</Badge>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Calendar View */}
            <div className="lg:col-span-3">
              {viewMode === 'month' ? (
                <div className="bg-white rounded-xl border border-[#e5e8e8] overflow-hidden">
                  {/* Month Navigation */}
                  <div className="flex items-center justify-between p-4 border-b border-[#e5e8e8]">
                    <Button
                      variant="ghost"
                      onClick={() => navigateMonth('prev')}
                      className="text-[#404541] hover:bg-[#f8fbfb]"
                    >
                      <ChevronLeft size={20} />
                    </Button>
                    <h2 className="text-xl font-semibold text-[#404541]">
                      {MONTHS[month]} {year}
                    </h2>
                    <Button
                      variant="ghost"
                      onClick={() => navigateMonth('next')}
                      className="text-[#404541] hover:bg-[#f8fbfb]"
                    >
                      <ChevronRight size={20} />
                    </Button>
                  </div>

                  {/* Day Headers */}
                  <div className="grid grid-cols-7 border-b border-[#e5e8e8]">
                    {DAYS.map(day => (
                      <div key={day} className="p-3 text-center text-sm font-medium text-[#9a9da0]">
                        {day}
                      </div>
                    ))}
                  </div>

                  {/* Calendar Grid */}
                  <div className="grid grid-cols-7">
                    {calendarDays.map((day, index) => {
                      const events = day ? getEventsForDay(day) : [];
                      const dateStr = day ? `${year}-${(month + 1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}` : '';
                      const isToday = dateStr === today;

                      return (
                        <div
                          key={index}
                          className={`min-h-[100px] p-2 border-b border-r border-[#e5e8e8] ${
                            day ? 'hover:bg-[#f8fbfb]' : 'bg-gray-50'
                          }`}
                        >
                          {day && (
                            <>
                              <div className={`text-sm font-medium mb-1 ${
                                isToday
                                  ? 'w-7 h-7 bg-[#a6b836] text-white rounded-full flex items-center justify-center'
                                  : 'text-[#404541]'
                              }`}>
                                {day}
                              </div>
                              <div className="space-y-1">
                                {events.slice(0, 2).map(event => (
                                  <button
                                    key={event.id}
                                    onClick={() => setSelectedEvent(event)}
                                    className={`w-full text-left text-xs p-1.5 rounded truncate transition-colors ${
                                      event.sessionType === 'online'
                                        ? 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                                        : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                                    } ${event.status === 'cancelled' ? 'opacity-50 line-through' : ''}`}
                                  >
                                    <span className="flex items-center gap-1">
                                      {event.sessionType === 'online' ? (
                                        <Monitor size={10} />
                                      ) : (
                                        <MapPin size={10} />
                                      )}
                                      {event.recurrence !== 'none' && <Repeat size={8} className="text-current" />}
                                      {event.startTime} {event.title.slice(0, 12)}...
                                    </span>
                                  </button>
                                ))}
                                {events.length > 2 && (
                                  <p className="text-xs text-[#9a9da0] px-1">
                                    +{events.length - 2} more
                                  </p>
                                )}
                              </div>
                            </>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                /* List View */
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-[#404541]">
                      {MONTHS[month]} {year}
                    </h2>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        onClick={() => navigateMonth('prev')}
                        className="border-[#e5e8e8] text-[#404541]"
                        size="sm"
                      >
                        <ChevronLeft size={16} className="mr-1" />
                        Previous
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => navigateMonth('next')}
                        className="border-[#e5e8e8] text-[#404541]"
                        size="sm"
                      >
                        Next
                        <ChevronRight size={16} className="ml-1" />
                      </Button>
                    </div>
                  </div>

                  {monthEvents.length === 0 ? (
                    <div className="bg-white rounded-xl border border-[#e5e8e8] p-12 text-center">
                      <CalendarIcon className="mx-auto text-[#9a9da0] mb-4" size={48} />
                      <h3 className="text-lg font-semibold text-[#404541] mb-2">No classes scheduled</h3>
                      <p className="text-[#9a9da0]">There are no classes scheduled for this month.</p>
                    </div>
                  ) : (
                    monthEvents
                      .sort((a, b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime))
                      .map(event => {
                        const registration = getRegistrationStatus(event.id);
                        const availableSpots = getAvailableSpots(event);

                        return (
                          <div
                            key={event.id}
                            onClick={() => setSelectedEvent(event)}
                            className={`bg-white rounded-xl border p-5 cursor-pointer hover:shadow-md transition-all ${
                              event.sessionType === 'online'
                                ? 'border-l-4 border-l-blue-500 border-[#e5e8e8]'
                                : 'border-l-4 border-l-purple-500 border-[#e5e8e8]'
                            } ${event.status === 'cancelled' ? 'opacity-60' : ''}`}
                          >
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                              <div className="flex items-start gap-4">
                                <div className={`w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 ${
                                  event.sessionType === 'online' ? 'bg-blue-100' : 'bg-purple-100'
                                }`}>
                                  {event.sessionType === 'online' ? (
                                    <Video className="text-blue-600" size={24} />
                                  ) : (
                                    <Building2 className="text-purple-600" size={24} />
                                  )}
                                </div>
                                <div>
                                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                                    <h3 className="font-semibold text-[#404541]">{event.title}</h3>
                                    <Badge className={
                                      event.sessionType === 'online'
                                        ? 'bg-blue-100 text-blue-700'
                                        : 'bg-purple-100 text-purple-700'
                                    }>
                                      {event.sessionType === 'online' ? 'Online' : 'In-Person'}
                                    </Badge>
                                    {event.recurrence !== 'none' && (
                                      <Badge className="bg-[#53b7aa]/10 text-[#53b7aa]">
                                        <Repeat size={10} className="mr-1" />
                                        {getRecurrenceLabel(event.recurrence)}
                                      </Badge>
                                    )}
                                    {event.status === 'completed' && event.recordingLink && (
                                      <Badge className="bg-orange-100 text-orange-700">
                                        <PlayCircle size={10} className="mr-1" />
                                        Recording Available
                                      </Badge>
                                    )}
                                    {registration && (
                                      <Badge className={registration.status === 'registered' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}>
                                        {registration.status === 'registered' ? 'Registered' : `Waitlist #${registration.waitlistPosition}`}
                                      </Badge>
                                    )}
                                    <Badge className={
                                      event.status === 'completed' ? 'bg-green-100 text-green-700' :
                                      event.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                                      'bg-blue-100 text-blue-700'
                                    }>
                                      {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                                    </Badge>
                                  </div>
                                  <p className="text-sm text-[#53b7aa] mb-2">
                                    Module {event.moduleNumber}: {event.moduleName}
                                  </p>
                                  <div className="flex flex-wrap items-center gap-4 text-sm text-[#9a9da0]">
                                    <span className="flex items-center gap-1">
                                      <CalendarIcon size={14} />
                                      {new Date(event.date).toLocaleDateString('en-ZA', { weekday: 'short', day: 'numeric', month: 'short' })}
                                    </span>
                                    <span className="flex items-center gap-1">
                                      <Clock size={14} />
                                      {formatEventTime(event.startTime, event.endTime)}
                                    </span>
                                    <span className="flex items-center gap-1">
                                      <User size={14} />
                                      {event.facilitator}
                                    </span>
                                    {event.registrationRequired && event.maxAttendees && (
                                      <span className={`flex items-center gap-1 ${availableSpots === 0 ? 'text-red-600' : ''}`}>
                                        <Users size={14} />
                                        {availableSpots === 0 ? 'Full' : `${availableSpots} spots left`}
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>
                              <ChevronRight className="text-[#9a9da0] hidden md:block" size={20} />
                            </div>
                          </div>
                        );
                      })
                  )}
                </div>
              )}
            </div>

            {/* Upcoming Events Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl border border-[#e5e8e8] p-5 sticky top-24">
                <h3 className="font-semibold text-[#404541] mb-4 flex items-center gap-2">
                  <CalendarIcon size={18} className="text-[#a6b836]" />
                  Upcoming Classes
                </h3>
                <div className="space-y-3">
                  {upcomingEvents.map(event => {
                    const registration = getRegistrationStatus(event.id);
                    return (
                      <button
                        key={event.id}
                        onClick={() => setSelectedEvent(event)}
                        className="w-full text-left p-3 rounded-lg border border-[#e5e8e8] hover:border-[#a6b836] hover:shadow-sm transition-all"
                      >
                        <div className="flex items-start gap-3">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                            event.sessionType === 'online' ? 'bg-blue-100' : 'bg-purple-100'
                          }`}>
                            {event.sessionType === 'online' ? (
                              <Monitor className="text-blue-600" size={14} />
                            ) : (
                              <MapPin className="text-purple-600" size={14} />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-[#404541] truncate">{event.title}</p>
                            <p className="text-xs text-[#9a9da0] mt-1">
                              {new Date(event.date).toLocaleDateString('en-ZA', { day: 'numeric', month: 'short' })} • {event.startTime}
                            </p>
                            {registration && (
                              <Badge className={`mt-1 text-xs ${registration.status === 'registered' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                                {registration.status === 'registered' ? 'Registered' : 'Waitlisted'}
                              </Badge>
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* My Registrations Quick View */}
                <div className="mt-6 pt-4 border-t border-[#e5e8e8]">
                  <h4 className="text-sm font-medium text-[#404541] mb-3">My Registrations</h4>
                  <div className="text-sm text-[#5a5d5b]">
                    <p>{registrations.filter(r => r.status === 'registered').length} sessions registered</p>
                    <p>{registrations.filter(r => r.status === 'waitlisted').length} on waitlist</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Event Detail Modal */}
      {selectedEvent && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => { setSelectedEvent(null); setShowExportMenu(false); }}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-auto"
            onClick={e => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className={`p-6 ${
              selectedEvent.sessionType === 'online'
                ? 'bg-gradient-to-r from-blue-500 to-blue-600'
                : 'bg-gradient-to-r from-purple-500 to-purple-600'
            } text-white rounded-t-2xl`}>
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <Badge className="bg-white/20 text-white">
                      {selectedEvent.sessionType === 'online' ? 'Online Class' : 'In-Person Class'}
                    </Badge>
                    {selectedEvent.recurrence !== 'none' && (
                      <Badge className="bg-white/20 text-white">
                        <Repeat size={10} className="mr-1" />
                        {getRecurrenceLabel(selectedEvent.recurrence)}
                      </Badge>
                    )}
                    <Badge className={
                      selectedEvent.status === 'completed' ? 'bg-green-500 text-white' :
                      selectedEvent.status === 'cancelled' ? 'bg-red-500 text-white' :
                      'bg-white/20 text-white'
                    }>
                      {selectedEvent.status.charAt(0).toUpperCase() + selectedEvent.status.slice(1)}
                    </Badge>
                  </div>
                  <h2 className="text-xl font-bold">{selectedEvent.title}</h2>
                  <p className="text-white/80 text-sm mt-1">
                    Module {selectedEvent.moduleNumber}: {selectedEvent.moduleName}
                  </p>
                </div>
                <button
                  onClick={() => { setSelectedEvent(null); setShowExportMenu(false); }}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-5">
              {/* Date & Time */}
              <div className="flex items-center gap-4 p-4 bg-[#f8fbfb] rounded-lg">
                <div className="w-12 h-12 bg-[#a6b836]/10 rounded-lg flex items-center justify-center">
                  <CalendarIcon className="text-[#a6b836]" size={24} />
                </div>
                <div>
                  <p className="font-semibold text-[#404541]">
                    {new Date(selectedEvent.date).toLocaleDateString('en-ZA', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                  <p className="text-sm text-[#9a9da0]">
                    {formatEventTime(selectedEvent.startTime, selectedEvent.endTime)} ({getEventDuration(selectedEvent.startTime, selectedEvent.endTime)})
                  </p>
                </div>
              </div>

              {/* Registration Status & Actions */}
              {selectedEvent.registrationRequired && selectedEvent.status === 'scheduled' && (
                <div className="border border-[#e5e8e8] rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium text-[#404541]">Registration</h4>
                    {selectedEvent.registrationDeadline && (
                      <span className="text-xs text-[#9a9da0]">
                        Deadline: {new Date(selectedEvent.registrationDeadline).toLocaleDateString('en-ZA')}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Users size={16} className="text-[#9a9da0]" />
                      <span className="text-sm text-[#5a5d5b]">
                        {selectedEvent.registeredAttendees || 0} / {selectedEvent.maxAttendees} registered
                      </span>
                      {(selectedEvent.waitlistCount || 0) > 0 && (
                        <Badge className="bg-orange-100 text-orange-700 text-xs">
                          {selectedEvent.waitlistCount} on waitlist
                        </Badge>
                      )}
                    </div>
                  </div>
                  {(() => {
                    const registration = getRegistrationStatus(selectedEvent.id);
                    const canRegister = isRegistrationOpen(selectedEvent);

                    if (registration) {
                      return (
                        <div className="space-y-2">
                          <div className={`p-3 rounded-lg ${registration.status === 'registered' ? 'bg-green-50' : 'bg-orange-50'}`}>
                            <p className={`text-sm font-medium ${registration.status === 'registered' ? 'text-green-700' : 'text-orange-700'}`}>
                              {registration.status === 'registered'
                                ? 'You are registered for this session'
                                : `You are on the waitlist (Position ${registration.waitlistPosition})`}
                            </p>
                          </div>
                          <Button
                            onClick={() => handleRegister(selectedEvent)}
                            variant="outline"
                            className="w-full border-red-200 text-red-600 hover:bg-red-50"
                          >
                            <UserMinus size={16} className="mr-2" />
                            Cancel Registration
                          </Button>
                        </div>
                      );
                    } else if (canRegister) {
                      return (
                        <Button
                          onClick={() => handleRegister(selectedEvent)}
                          className="w-full bg-[#a6b836] hover:bg-[#8fa02e] text-white"
                        >
                          <UserPlus size={16} className="mr-2" />
                          {isEventFull(selectedEvent) ? 'Join Waitlist' : 'Register for Session'}
                        </Button>
                      );
                    } else {
                      return (
                        <p className="text-sm text-red-600">Registration deadline has passed.</p>
                      );
                    }
                  })()}
                </div>
              )}

              {/* Location/Link */}
              {selectedEvent.sessionType === 'online' ? (
                <div className="border border-blue-200 rounded-lg p-4 bg-blue-50">
                  <div className="flex items-center gap-2 mb-3">
                    <Video className="text-blue-600" size={20} />
                    <span className="font-medium text-[#404541]">Online Session</span>
                    {selectedEvent.onlinePlatform && (
                      <Badge className="bg-blue-100 text-blue-700">
                        {getPlatformIcon(selectedEvent.onlinePlatform)}
                      </Badge>
                    )}
                  </div>
                  {selectedEvent.onlineLink && selectedEvent.status !== 'completed' && (
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={selectedEvent.onlineLink}
                        readOnly
                        className="flex-1 p-2 text-sm bg-white border border-blue-200 rounded-lg text-[#5a5d5b]"
                      />
                      <Button
                        onClick={() => copyLink(selectedEvent.onlineLink!)}
                        variant="outline"
                        size="sm"
                        className="border-blue-200 text-blue-600"
                      >
                        {linkCopied ? <CheckCircle size={16} /> : <Copy size={16} />}
                      </Button>
                      <Button
                        onClick={() => window.open(selectedEvent.onlineLink, '_blank')}
                        className="bg-blue-600 hover:bg-blue-700 text-white"
                        size="sm"
                      >
                        <ExternalLink size={16} className="mr-1" />
                        Join
                      </Button>
                    </div>
                  )}
                  {selectedEvent.status === 'completed' && !selectedEvent.recordingLink && (
                    <p className="text-sm text-blue-600">This session has ended.</p>
                  )}
                </div>
              ) : (
                <div className="border border-purple-200 rounded-lg p-4 bg-purple-50">
                  <div className="flex items-center gap-2 mb-3">
                    <Building2 className="text-purple-600" size={20} />
                    <span className="font-medium text-[#404541]">In-Person Session</span>
                  </div>
                  <div className="space-y-2 text-sm">
                    <p className="text-[#404541]">
                      <strong>{selectedEvent.venue}</strong>
                      {selectedEvent.roomNumber && ` - ${selectedEvent.roomNumber}`}
                    </p>
                    {selectedEvent.buildingName && (
                      <p className="text-[#5a5d5b]">{selectedEvent.buildingName}</p>
                    )}
                    {selectedEvent.address && (
                      <p className="text-[#9a9da0]">{selectedEvent.address}</p>
                    )}
                  </div>
                </div>
              )}

              {/* Recording Link for Completed Sessions */}
              {selectedEvent.status === 'completed' && selectedEvent.recordingLink && (
                <div className="border border-orange-200 rounded-lg p-4 bg-orange-50">
                  <div className="flex items-center gap-2 mb-3">
                    <PlayCircle className="text-orange-600" size={20} />
                    <span className="font-medium text-[#404541]">Session Recording</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      onClick={() => window.open(selectedEvent.recordingLink, '_blank')}
                      className="flex-1 bg-orange-600 hover:bg-orange-700 text-white"
                    >
                      <PlayCircle size={16} className="mr-2" />
                      Watch Recording
                    </Button>
                  </div>
                  {selectedEvent.recordingPassword && (
                    <p className="text-xs text-orange-700 mt-2">
                      Password: <code className="bg-orange-100 px-1 rounded">{selectedEvent.recordingPassword}</code>
                    </p>
                  )}
                </div>
              )}

              {/* Facilitator */}
              <div className="flex items-center gap-4 p-4 bg-[#f8fbfb] rounded-lg">
                <div className="w-12 h-12 bg-[#53b7aa]/10 rounded-lg flex items-center justify-center">
                  <User className="text-[#53b7aa]" size={24} />
                </div>
                <div>
                  <p className="font-semibold text-[#404541]">{selectedEvent.facilitator}</p>
                  <p className="text-sm text-[#9a9da0]">{selectedEvent.facilitatorEmail}</p>
                </div>
              </div>

              {/* Description */}
              <div>
                <h4 className="font-medium text-[#404541] mb-2">Description</h4>
                <p className="text-sm text-[#5a5d5b]">{selectedEvent.description}</p>
              </div>

              {/* Notes */}
              {selectedEvent.notes && (
                <div className="flex items-start gap-3 p-3 bg-orange-50 rounded-lg border border-orange-200">
                  <AlertCircle size={18} className="text-orange-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-orange-700">{selectedEvent.notes}</p>
                </div>
              )}

              {/* Materials */}
              {selectedEvent.materials && selectedEvent.materials.length > 0 && (
                <div>
                  <h4 className="font-medium text-[#404541] mb-2">Materials</h4>
                  <div className="space-y-2">
                    {selectedEvent.materials.map((material, index) => (
                      <div key={index} className="flex items-center gap-2 p-2 bg-[#f8fbfb] rounded-lg">
                        <FileText size={16} className="text-[#9a9da0]" />
                        <span className="text-sm text-[#5a5d5b]">{material}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Notification Toggle */}
              {selectedEvent.status === 'scheduled' && (
                <div className="flex items-center justify-between p-3 bg-[#f8fbfb] rounded-lg">
                  <div className="flex items-center gap-2">
                    {notifications[selectedEvent.id] ? (
                      <Bell size={18} className="text-[#a6b836]" />
                    ) : (
                      <BellOff size={18} className="text-[#9a9da0]" />
                    )}
                    <span className="text-sm text-[#5a5d5b]">Email reminder</span>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => toggleNotification(selectedEvent.id)}
                    className={notifications[selectedEvent.id] ? 'border-[#a6b836] text-[#a6b836]' : 'border-[#e5e8e8] text-[#9a9da0]'}
                  >
                    {notifications[selectedEvent.id] ? 'On' : 'Off'}
                  </Button>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-[#e5e8e8] flex flex-wrap items-center justify-between gap-3">
              <div className="relative">
                <Button
                  variant="outline"
                  onClick={() => setShowExportMenu(!showExportMenu)}
                  className="border-[#e5e8e8] text-[#404541]"
                >
                  <CalendarPlus size={16} className="mr-2" />
                  Add to Calendar
                </Button>
                {showExportMenu && (
                  <div className="absolute bottom-full left-0 mb-2 bg-white border border-[#e5e8e8] rounded-lg shadow-lg p-2 min-w-[180px]">
                    <button
                      onClick={() => downloadICalFile(selectedEvent)}
                      className="w-full text-left px-3 py-2 text-sm text-[#404541] hover:bg-[#f8fbfb] rounded-lg flex items-center gap-2"
                    >
                      <Download size={14} />
                      Download .ics file
                    </button>
                    <button
                      onClick={() => openGoogleCalendar(selectedEvent)}
                      className="w-full text-left px-3 py-2 text-sm text-[#404541] hover:bg-[#f8fbfb] rounded-lg flex items-center gap-2"
                    >
                      <ExternalLink size={14} />
                      Google Calendar
                    </button>
                  </div>
                )}
              </div>
              <Button
                variant="outline"
                onClick={() => { setSelectedEvent(null); setShowExportMenu(false); }}
                className="border-[#e5e8e8]"
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
