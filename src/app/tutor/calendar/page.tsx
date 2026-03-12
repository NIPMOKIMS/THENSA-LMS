'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  ArrowLeft,
  Plus,
  Calendar,
  Clock,
  Monitor,
  MapPin,
  User,
  BookOpen,
  Edit2,
  Trash2,
  X,
  Save,
  Video,
  Building2,
  Users,
  ExternalLink,
  CheckCircle,
  Repeat,
  UserPlus,
  PlayCircle
} from 'lucide-react';
import {
  mockCalendarEvents,
  mockTutors,
  CalendarEvent,
  SessionType,
  EventStatus,
  RecurrencePattern,
  getRecurrenceLabel
} from '@/lib/calendarData';
import { mockModules } from '@/lib/learnerData';

export default function TutorCalendarPage() {
  const router = useRouter();
  const [events, setEvents] = useState<CalendarEvent[]>(mockCalendarEvents);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);
  const [filter, setFilter] = useState<'all' | 'online' | 'in-person'>('all');
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    moduleId: '',
    date: '',
    startTime: '',
    endTime: '',
    sessionType: 'online' as SessionType,
    status: 'scheduled' as EventStatus,
    onlineLink: '',
    onlinePlatform: 'zoom' as 'zoom' | 'teams' | 'google-meet' | 'other',
    venue: '',
    roomNumber: '',
    buildingName: '',
    address: '',
    facilitator: '',
    facilitatorEmail: '',
    maxAttendees: 30,
    notes: '',
    recurrence: 'none' as RecurrencePattern,
    recurrenceEndDate: '',
    registrationRequired: true,
    registrationDeadline: '',
    recordingLink: '',
    recordingPassword: ''
  });

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      moduleId: '',
      date: '',
      startTime: '',
      endTime: '',
      sessionType: 'online',
      status: 'scheduled',
      onlineLink: '',
      onlinePlatform: 'zoom',
      venue: '',
      roomNumber: '',
      buildingName: '',
      address: '',
      facilitator: '',
      facilitatorEmail: '',
      maxAttendees: 30,
      notes: '',
      recurrence: 'none',
      recurrenceEndDate: '',
      registrationRequired: true,
      registrationDeadline: '',
      recordingLink: '',
      recordingPassword: ''
    });
  };

  const openEditModal = (event: CalendarEvent) => {
    setEditingEvent(event);
    setFormData({
      title: event.title,
      description: event.description,
      moduleId: event.moduleId,
      date: event.date,
      startTime: event.startTime,
      endTime: event.endTime,
      sessionType: event.sessionType,
      status: event.status,
      onlineLink: event.onlineLink || '',
      onlinePlatform: event.onlinePlatform || 'zoom',
      venue: event.venue || '',
      roomNumber: event.roomNumber || '',
      buildingName: event.buildingName || '',
      address: event.address || '',
      facilitator: event.facilitator,
      facilitatorEmail: event.facilitatorEmail,
      maxAttendees: event.maxAttendees || 30,
      notes: event.notes || '',
      recurrence: event.recurrence || 'none',
      recurrenceEndDate: event.recurrenceEndDate || '',
      registrationRequired: event.registrationRequired ?? true,
      registrationDeadline: event.registrationDeadline || '',
      recordingLink: event.recordingLink || '',
      recordingPassword: event.recordingPassword || ''
    });
    setShowAddModal(true);
  };

  const handleSubmit = () => {
    const selectedModule = mockModules.find(m => m.id === formData.moduleId);
    const now = new Date().toISOString().split('T')[0];

    if (editingEvent) {
      // Update existing event
      const updated = events.map(e => {
        if (e.id === editingEvent.id) {
          return {
            ...e,
            ...formData,
            moduleName: selectedModule?.title || '',
            moduleNumber: selectedModule?.number || 0,
            updatedAt: now
          };
        }
        return e;
      });
      setEvents(updated);
      setSuccessMessage('Event updated successfully!');
    } else {
      // Create new event
      const newEvent: CalendarEvent = {
        id: `event-${Date.now()}`,
        title: formData.title,
        description: formData.description,
        moduleId: formData.moduleId,
        moduleName: selectedModule?.title || '',
        moduleNumber: selectedModule?.number || 0,
        date: formData.date,
        startTime: formData.startTime,
        endTime: formData.endTime,
        sessionType: formData.sessionType,
        status: formData.status,
        onlineLink: formData.sessionType === 'online' ? formData.onlineLink : undefined,
        onlinePlatform: formData.sessionType === 'online' ? formData.onlinePlatform : undefined,
        recordingLink: formData.status === 'completed' && formData.recordingLink ? formData.recordingLink : undefined,
        recordingPassword: formData.status === 'completed' && formData.recordingPassword ? formData.recordingPassword : undefined,
        venue: formData.sessionType === 'in-person' ? formData.venue : undefined,
        roomNumber: formData.sessionType === 'in-person' ? formData.roomNumber : undefined,
        buildingName: formData.sessionType === 'in-person' ? formData.buildingName : undefined,
        address: formData.sessionType === 'in-person' ? formData.address : undefined,
        facilitator: formData.facilitator,
        facilitatorEmail: formData.facilitatorEmail,
        maxAttendees: formData.maxAttendees,
        registeredAttendees: 0,
        notes: formData.notes || undefined,
        recurrence: formData.recurrence,
        recurrenceEndDate: formData.recurrence !== 'none' ? formData.recurrenceEndDate : undefined,
        registrationRequired: formData.registrationRequired,
        registrationDeadline: formData.registrationRequired && formData.registrationDeadline ? formData.registrationDeadline : undefined,
        createdBy: 'tutor-1',
        createdAt: now,
        updatedAt: now
      };
      setEvents([newEvent, ...events]);
      setSuccessMessage('Event created successfully!');
    }

    setShowAddModal(false);
    setEditingEvent(null);
    resetForm();
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleDelete = (eventId: string) => {
    if (confirm('Are you sure you want to delete this event?')) {
      setEvents(events.filter(e => e.id !== eventId));
      setSuccessMessage('Event deleted successfully!');
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }
  };

  const filteredEvents = events.filter(e => {
    if (filter === 'all') return true;
    return e.sessionType === filter;
  }).sort((a, b) => b.date.localeCompare(a.date) || b.startTime.localeCompare(a.startTime));

  return (
    <div className="min-h-screen bg-[#f8fbfb]">
      {/* Header */}
      <header className="bg-white border-b border-[#e5e8e8] sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/admin">
                <Button variant="ghost" className="text-[#404541] hover:bg-[#f8fbfb]">
                  <ArrowLeft size={20} className="mr-2" />
                  Back
                </Button>
              </Link>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#53b7aa] rounded-lg flex items-center justify-center">
                  <Calendar className="text-white" size={24} />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-[#404541]">Tutor Calendar Management</h1>
                  <p className="text-sm text-[#9a9da0]">Add and manage class sessions</p>
                </div>
              </div>
            </div>
            <Button
              onClick={() => {
                resetForm();
                setEditingEvent(null);
                setShowAddModal(true);
              }}
              className="bg-[#a6b836] hover:bg-[#8fa02e] text-white"
            >
              <Plus size={16} className="mr-2" />
              Add New Session
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Success Toast */}
        {showSuccess && (
          <div className="fixed top-20 right-4 z-50 bg-green-600 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-2">
            <CheckCircle size={20} />
            <span>{successMessage}</span>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg border border-[#e5e8e8] p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#9a9da0]">Total Sessions</p>
                <p className="text-2xl font-bold text-[#404541]">{events.length}</p>
              </div>
              <div className="w-12 h-12 bg-[#f8fbfb] rounded-lg flex items-center justify-center">
                <Calendar className="text-[#404541]" size={24} />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg border border-[#e5e8e8] p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#9a9da0]">Online Sessions</p>
                <p className="text-2xl font-bold text-blue-600">{events.filter(e => e.sessionType === 'online').length}</p>
              </div>
              <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                <Monitor className="text-blue-600" size={24} />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg border border-[#e5e8e8] p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#9a9da0]">In-Person Sessions</p>
                <p className="text-2xl font-bold text-purple-600">{events.filter(e => e.sessionType === 'in-person').length}</p>
              </div>
              <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center">
                <MapPin className="text-purple-600" size={24} />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg border border-[#e5e8e8] p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#9a9da0]">Scheduled</p>
                <p className="text-2xl font-bold text-[#a6b836]">{events.filter(e => e.status === 'scheduled').length}</p>
              </div>
              <div className="w-12 h-12 bg-[#a6b836]/10 rounded-lg flex items-center justify-center">
                <Clock className="text-[#a6b836]" size={24} />
              </div>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6">
          {(['all', 'online', 'in-person'] as const).map((type) => (
            <Button
              key={type}
              variant={filter === type ? 'default' : 'outline'}
              onClick={() => setFilter(type)}
              className={filter === type
                ? type === 'online' ? 'bg-blue-600 hover:bg-blue-700 text-white'
                  : type === 'in-person' ? 'bg-purple-600 hover:bg-purple-700 text-white'
                  : 'bg-[#a6b836] hover:bg-[#8fa02e] text-white'
                : 'border-[#e5e8e8] text-[#404541] hover:bg-[#f8fbfb]'
              }
            >
              {type === 'online' && <Monitor size={16} className="mr-2" />}
              {type === 'in-person' && <MapPin size={16} className="mr-2" />}
              {type.charAt(0).toUpperCase() + type.slice(1).replace('-', ' ')}
            </Button>
          ))}
        </div>

        {/* Events List */}
        <div className="space-y-4">
          {filteredEvents.map(event => (
            <div
              key={event.id}
              className={`bg-white rounded-xl border p-5 ${
                event.sessionType === 'online'
                  ? 'border-l-4 border-l-blue-500 border-[#e5e8e8]'
                  : 'border-l-4 border-l-purple-500 border-[#e5e8e8]'
              }`}
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    event.sessionType === 'online' ? 'bg-blue-100' : 'bg-purple-100'
                  }`}>
                    {event.sessionType === 'online' ? (
                      <Video className="text-blue-600" size={20} />
                    ) : (
                      <Building2 className="text-purple-600" size={20} />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-[#404541]">{event.title}</h3>
                      <Badge className={
                        event.sessionType === 'online' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'
                      }>
                        {event.sessionType === 'online' ? 'Online' : 'In-Person'}
                      </Badge>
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
                        <Calendar size={14} />
                        {new Date(event.date).toLocaleDateString('en-ZA')}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={14} />
                        {event.startTime} - {event.endTime}
                      </span>
                      <span className="flex items-center gap-1">
                        <User size={14} />
                        {event.facilitator}
                      </span>
                      {event.sessionType === 'online' && event.onlineLink && (
                        <a
                          href={event.onlineLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-blue-600 hover:underline"
                        >
                          <ExternalLink size={14} />
                          Meeting Link
                        </a>
                      )}
                      {event.sessionType === 'in-person' && event.venue && (
                        <span className="flex items-center gap-1">
                          <MapPin size={14} />
                          {event.venue}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => openEditModal(event)}
                    className="border-[#e5e8e8] text-[#404541]"
                  >
                    <Edit2 size={14} className="mr-1" />
                    Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDelete(event.id)}
                    className="border-red-200 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 size={14} className="mr-1" />
                    Delete
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <div className="bg-white rounded-xl border border-[#e5e8e8] p-12 text-center">
            <Calendar className="mx-auto text-[#9a9da0] mb-4" size={48} />
            <h3 className="text-lg font-semibold text-[#404541] mb-2">No sessions found</h3>
            <p className="text-[#9a9da0] mb-4">Create your first session to get started.</p>
            <Button
              onClick={() => setShowAddModal(true)}
              className="bg-[#a6b836] hover:bg-[#8fa02e] text-white"
            >
              <Plus size={16} className="mr-2" />
              Add New Session
            </Button>
          </div>
        )}

        {/* Info Box */}
        <div className="mt-8 bg-[#53b7aa]/10 rounded-lg border border-[#53b7aa]/20 p-6">
          <h3 className="font-semibold text-[#404541] mb-2">Session Management Guide</h3>
          <ul className="text-sm text-[#5a5d5b] space-y-1 list-disc list-inside">
            <li><strong>Online sessions:</strong> Add a meeting link (Zoom, Teams, Google Meet) that learners can join</li>
            <li><strong>In-person sessions:</strong> Provide venue details including room number and address</li>
            <li>Learners will see the timetable in their calendar view with clear indicators</li>
            <li>Session updates are immediately visible to all enrolled learners</li>
          </ul>
        </div>
      </main>

      {/* Add/Edit Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => {
          setShowAddModal(false);
          setEditingEvent(null);
          resetForm();
        }}>
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-auto" onClick={e => e.stopPropagation()}>
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-[#e5e8e8]">
              <h2 className="text-xl font-bold text-[#404541]">
                {editingEvent ? 'Edit Session' : 'Add New Session'}
              </h2>
              <button onClick={() => {
                setShowAddModal(false);
                setEditingEvent(null);
                resetForm();
              }} className="p-2 hover:bg-[#f8fbfb] rounded-lg">
                <X size={20} className="text-[#404541]" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-5">
              {/* Session Type */}
              <div>
                <label className="block text-sm font-medium text-[#404541] mb-2">Session Type</label>
                <div className="flex gap-3">
                  <button
                    onClick={() => setFormData({...formData, sessionType: 'online'})}
                    className={`flex-1 p-4 rounded-lg border-2 flex items-center justify-center gap-2 ${
                      formData.sessionType === 'online' ? 'border-blue-500 bg-blue-50' : 'border-[#e5e8e8]'
                    }`}
                  >
                    <Monitor size={20} className={formData.sessionType === 'online' ? 'text-blue-600' : 'text-[#9a9da0]'} />
                    <span className={formData.sessionType === 'online' ? 'text-blue-600 font-medium' : 'text-[#5a5d5b]'}>Online</span>
                  </button>
                  <button
                    onClick={() => setFormData({...formData, sessionType: 'in-person'})}
                    className={`flex-1 p-4 rounded-lg border-2 flex items-center justify-center gap-2 ${
                      formData.sessionType === 'in-person' ? 'border-purple-500 bg-purple-50' : 'border-[#e5e8e8]'
                    }`}
                  >
                    <MapPin size={20} className={formData.sessionType === 'in-person' ? 'text-purple-600' : 'text-[#9a9da0]'} />
                    <span className={formData.sessionType === 'in-person' ? 'text-purple-600 font-medium' : 'text-[#5a5d5b]'}>In-Person</span>
                  </button>
                </div>
              </div>

              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-[#404541] mb-2">Session Title *</label>
                <Input
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                  placeholder="e.g., Stakeholder Mapping Workshop"
                  className="border-[#e5e8e8]"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-[#404541] mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  placeholder="Describe what will be covered in this session..."
                  className="w-full p-3 border border-[#e5e8e8] rounded-lg text-[#404541] min-h-[100px]"
                />
              </div>

              {/* Module */}
              <div>
                <label className="block text-sm font-medium text-[#404541] mb-2">Module *</label>
                <select
                  value={formData.moduleId}
                  onChange={e => setFormData({...formData, moduleId: e.target.value})}
                  className="w-full p-3 border border-[#e5e8e8] rounded-lg text-[#404541]"
                >
                  <option value="">Select a module</option>
                  {mockModules.map(m => (
                    <option key={m.id} value={m.id}>Module {m.number}: {m.title}</option>
                  ))}
                </select>
              </div>

              {/* Date and Time */}
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#404541] mb-2">Date *</label>
                  <Input
                    type="date"
                    value={formData.date}
                    onChange={e => setFormData({...formData, date: e.target.value})}
                    className="border-[#e5e8e8]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#404541] mb-2">Start Time *</label>
                  <Input
                    type="time"
                    value={formData.startTime}
                    onChange={e => setFormData({...formData, startTime: e.target.value})}
                    className="border-[#e5e8e8]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#404541] mb-2">End Time *</label>
                  <Input
                    type="time"
                    value={formData.endTime}
                    onChange={e => setFormData({...formData, endTime: e.target.value})}
                    className="border-[#e5e8e8]"
                  />
                </div>
              </div>

              {/* Online Session Details */}
              {formData.sessionType === 'online' && (
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200 space-y-4">
                  <h4 className="font-medium text-blue-800 flex items-center gap-2">
                    <Video size={18} />
                    Online Session Details
                  </h4>
                  <div>
                    <label className="block text-sm font-medium text-[#404541] mb-2">Meeting Link *</label>
                    <Input
                      value={formData.onlineLink}
                      onChange={e => setFormData({...formData, onlineLink: e.target.value})}
                      placeholder="https://zoom.us/j/..."
                      className="border-blue-200 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#404541] mb-2">Platform</label>
                    <select
                      value={formData.onlinePlatform}
                      onChange={e => setFormData({...formData, onlinePlatform: e.target.value as typeof formData.onlinePlatform})}
                      className="w-full p-3 border border-blue-200 rounded-lg text-[#404541] bg-white"
                    >
                      <option value="zoom">Zoom</option>
                      <option value="teams">Microsoft Teams</option>
                      <option value="google-meet">Google Meet</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
              )}

              {/* In-Person Session Details */}
              {formData.sessionType === 'in-person' && (
                <div className="p-4 bg-purple-50 rounded-lg border border-purple-200 space-y-4">
                  <h4 className="font-medium text-purple-800 flex items-center gap-2">
                    <Building2 size={18} />
                    Venue Details
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#404541] mb-2">Venue Name *</label>
                      <Input
                        value={formData.venue}
                        onChange={e => setFormData({...formData, venue: e.target.value})}
                        placeholder="e.g., NIPMO Training Centre"
                        className="border-purple-200 bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#404541] mb-2">Room Number</label>
                      <Input
                        value={formData.roomNumber}
                        onChange={e => setFormData({...formData, roomNumber: e.target.value})}
                        placeholder="e.g., Room 201"
                        className="border-purple-200 bg-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#404541] mb-2">Building Name</label>
                    <Input
                      value={formData.buildingName}
                      onChange={e => setFormData({...formData, buildingName: e.target.value})}
                      placeholder="e.g., Innovation Hub"
                      className="border-purple-200 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#404541] mb-2">Full Address</label>
                    <Input
                      value={formData.address}
                      onChange={e => setFormData({...formData, address: e.target.value})}
                      placeholder="e.g., 77 Meintjies Street, Sunnyside, Pretoria"
                      className="border-purple-200 bg-white"
                    />
                  </div>
                </div>
              )}

              {/* Facilitator */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#404541] mb-2">Facilitator Name *</label>
                  <Input
                    value={formData.facilitator}
                    onChange={e => setFormData({...formData, facilitator: e.target.value})}
                    placeholder="e.g., Dr. Mokoena"
                    className="border-[#e5e8e8]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#404541] mb-2">Facilitator Email *</label>
                  <Input
                    type="email"
                    value={formData.facilitatorEmail}
                    onChange={e => setFormData({...formData, facilitatorEmail: e.target.value})}
                    placeholder="e.g., mokoena@nipmo.org.za"
                    className="border-[#e5e8e8]"
                  />
                </div>
              </div>

              {/* Max Attendees & Notes */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#404541] mb-2">Max Attendees</label>
                  <Input
                    type="number"
                    value={formData.maxAttendees}
                    onChange={e => setFormData({...formData, maxAttendees: parseInt(e.target.value)})}
                    className="border-[#e5e8e8]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#404541] mb-2">Status</label>
                  <select
                    value={formData.status}
                    onChange={e => setFormData({...formData, status: e.target.value as EventStatus})}
                    className="w-full p-3 border border-[#e5e8e8] rounded-lg text-[#404541]"
                  >
                    <option value="scheduled">Scheduled</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#404541] mb-2">Notes for Learners</label>
                <textarea
                  value={formData.notes}
                  onChange={e => setFormData({...formData, notes: e.target.value})}
                  placeholder="Any additional instructions or notes..."
                  className="w-full p-3 border border-[#e5e8e8] rounded-lg text-[#404541] min-h-[80px]"
                />
              </div>

              {/* Recurrence */}
              <div className="p-4 bg-[#53b7aa]/10 rounded-lg border border-[#53b7aa]/20 space-y-4">
                <h4 className="font-medium text-[#404541] flex items-center gap-2">
                  <Repeat size={18} className="text-[#53b7aa]" />
                  Recurring Session
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#404541] mb-2">Recurrence Pattern</label>
                    <select
                      value={formData.recurrence}
                      onChange={e => setFormData({...formData, recurrence: e.target.value as RecurrencePattern})}
                      className="w-full p-3 border border-[#53b7aa]/30 rounded-lg text-[#404541] bg-white"
                    >
                      <option value="none">One-time (No recurrence)</option>
                      <option value="daily">Daily</option>
                      <option value="weekly">Weekly</option>
                      <option value="biweekly">Every 2 weeks</option>
                      <option value="monthly">Monthly</option>
                    </select>
                  </div>
                  {formData.recurrence !== 'none' && (
                    <div>
                      <label className="block text-sm font-medium text-[#404541] mb-2">Recurrence End Date</label>
                      <Input
                        type="date"
                        value={formData.recurrenceEndDate}
                        onChange={e => setFormData({...formData, recurrenceEndDate: e.target.value})}
                        className="border-[#53b7aa]/30 bg-white"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Registration */}
              <div className="p-4 bg-[#a6b836]/10 rounded-lg border border-[#a6b836]/20 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-[#404541] flex items-center gap-2">
                    <UserPlus size={18} className="text-[#a6b836]" />
                    Registration Settings
                  </h4>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.registrationRequired}
                      onChange={e => setFormData({...formData, registrationRequired: e.target.checked})}
                      className="w-4 h-4 text-[#a6b836] border-gray-300 rounded focus:ring-[#a6b836]"
                    />
                    <span className="text-sm text-[#5a5d5b]">Require registration</span>
                  </label>
                </div>
                {formData.registrationRequired && (
                  <div>
                    <label className="block text-sm font-medium text-[#404541] mb-2">Registration Deadline</label>
                    <Input
                      type="date"
                      value={formData.registrationDeadline}
                      onChange={e => setFormData({...formData, registrationDeadline: e.target.value})}
                      className="border-[#a6b836]/30 bg-white"
                    />
                  </div>
                )}
              </div>

              {/* Recording (for completed sessions) */}
              {formData.status === 'completed' && formData.sessionType === 'online' && (
                <div className="p-4 bg-orange-50 rounded-lg border border-orange-200 space-y-4">
                  <h4 className="font-medium text-orange-800 flex items-center gap-2">
                    <PlayCircle size={18} />
                    Session Recording
                  </h4>
                  <div>
                    <label className="block text-sm font-medium text-[#404541] mb-2">Recording Link</label>
                    <Input
                      value={formData.recordingLink}
                      onChange={e => setFormData({...formData, recordingLink: e.target.value})}
                      placeholder="https://zoom.us/rec/share/..."
                      className="border-orange-200 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#404541] mb-2">Recording Password (optional)</label>
                    <Input
                      value={formData.recordingPassword}
                      onChange={e => setFormData({...formData, recordingPassword: e.target.value})}
                      placeholder="Optional password for recording access"
                      className="border-orange-200 bg-white"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-end gap-3 p-6 border-t border-[#e5e8e8]">
              <Button variant="outline" onClick={() => {
                setShowAddModal(false);
                setEditingEvent(null);
                resetForm();
              }} className="border-[#e5e8e8]">
                Cancel
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={!formData.title || !formData.moduleId || !formData.date || !formData.startTime || !formData.endTime || !formData.facilitator || !formData.facilitatorEmail || (formData.sessionType === 'online' && !formData.onlineLink) || (formData.sessionType === 'in-person' && !formData.venue)}
                className="bg-[#a6b836] hover:bg-[#8fa02e] text-white"
              >
                <Save size={16} className="mr-2" />
                {editingEvent ? 'Update Session' : 'Create Session'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
