import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, Video, MapPin, User, FileText, Briefcase, Hash } from 'lucide-react';
import { STAGES, STATUSES } from './InterviewStatusBadge';

export default function EditInterviewModal({ isOpen, onClose, interview, onSave }) {
  const [formData, setFormData] = useState({
    stage: 'TECHNICAL',
    status: 'SCHEDULED',
    type: 'ONLINE',
    date: '',
    time: '',
    roundNumber: '1',
    interviewerName: '',
    interviewerRole: '',
    duration: '45',
    meetingLink: '',
    venue: '',
    notes: ''
  });

  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    if (interview) {
      setFormData({
        stage: interview.stage || 'TECHNICAL',
        status: interview.status || 'SCHEDULED',
        type: interview.type || 'ONLINE',
        date: interview.date || '',
        time: interview.time || '',
        roundNumber: String(interview.roundNumber || 1),
        interviewerName: interview.interviewerName || '',
        interviewerRole: interview.interviewerRole || '',
        duration: String(interview.duration || 45),
        meetingLink: interview.meetingLink || '',
        venue: interview.venue || '',
        notes: interview.notes || ''
      });
      setValidationError('');
    }
  }, [interview]);

  if (!isOpen || !interview) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setValidationError('');

    // Field validations
    if (!formData.stage) {
      setValidationError('Stage is required.');
      return;
    }
    if (!formData.status) {
      setValidationError('Status is required.');
      return;
    }
    if (!formData.type) {
      setValidationError('Interview Mode is required.');
      return;
    }
    if (!formData.date) {
      setValidationError('Interview Date is required.');
      return;
    }
    if (!formData.time) {
      setValidationError('Interview Time is required.');
      return;
    }
    if (!formData.roundNumber || parseInt(formData.roundNumber, 10) <= 0) {
      setValidationError('Round Number is required and must be greater than 0.');
      return;
    }
    if (!formData.interviewerName.trim()) {
      setValidationError('Interviewer Name is required.');
      return;
    }
    if (!formData.duration || parseInt(formData.duration, 10) <= 0) {
      setValidationError('Duration is required and must be greater than 0.');
      return;
    }

    if (formData.type === 'ONLINE' && !formData.meetingLink.trim()) {
      setValidationError('Meeting Link is required for ONLINE interview mode.');
      return;
    }

    if (formData.type === 'OFFLINE' && !formData.venue.trim()) {
      setValidationError('Venue is required for OFFLINE interview mode.');
      return;
    }

    onSave({
      ...interview,
      ...formData,
      roundNumber: parseInt(formData.roundNumber, 10),
      duration: parseInt(formData.duration, 10)
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-neutral-900/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto card-soft bg-white/95 dark:bg-neutral-900/95 backdrop-blur-lg border border-white/30 dark:border-neutral-800/50 shadow-2xl rounded-3xl p-6 md:p-8 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close */}
        <button 
          onClick={onClose}
          className="absolute right-6 top-6 p-1.5 rounded-full hover:bg-foreground/5 text-foreground/50 hover:text-foreground transition-colors"
        >
          <X size={18} />
        </button>

        <h2 className="text-2xl font-bold font-display text-primary mb-6 flex items-center gap-2">
          <Calendar className="text-accent" /> Edit Interview Loop
        </h2>

        {validationError && (
          <div className="p-3 mb-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-600 text-xs font-semibold">
            {validationError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Stage */}
            <div>
              <label className="block text-xs font-semibold text-foreground/75 mb-1.5">Stage *</label>
              <select
                name="stage"
                value={formData.stage}
                onChange={handleChange}
                className="w-full bg-foreground/5 border border-border/60 rounded-xl px-3 py-2.5 text-sm focus:outline-hidden focus:ring-1 focus:ring-primary focus:border-primary text-foreground/80 font-medium"
              >
                {Object.entries(STAGES).map(([key, config]) => (
                  <option key={key} value={key}>{config.label}</option>
                ))}
              </select>
            </div>

            {/* Status */}
            <div>
              <label className="block text-xs font-semibold text-foreground/75 mb-1.5">Status *</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full bg-foreground/5 border border-border/60 rounded-xl px-3 py-2.5 text-sm focus:outline-hidden focus:ring-1 focus:ring-primary focus:border-primary text-foreground/80 font-medium"
              >
                {Object.entries(STATUSES).map(([key, config]) => (
                  <option key={key} value={key}>{config.label}</option>
                ))}
              </select>
            </div>

            {/* Mode */}
            <div>
              <label className="block text-xs font-semibold text-foreground/75 mb-1.5">Mode *</label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="w-full bg-foreground/5 border border-border/60 rounded-xl px-3 py-2.5 text-sm focus:outline-hidden focus:ring-1 focus:ring-primary focus:border-primary text-foreground/80 font-medium"
              >
                <option value="ONLINE">ONLINE</option>
                <option value="OFFLINE">OFFLINE</option>
              </select>
            </div>

            {/* Round Number */}
            <div>
              <label className="block text-xs font-semibold text-foreground/75 mb-1.5">Round *</label>
              <div className="relative">
                <Hash className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/45" size={14} />
                <input
                  type="number"
                  name="roundNumber"
                  value={formData.roundNumber}
                  onChange={handleChange}
                  min="1"
                  className="w-full bg-foreground/5 border border-border/60 rounded-xl pl-9 pr-3 py-2.5 text-sm focus:outline-hidden focus:ring-1 focus:ring-primary focus:border-primary font-medium"
                  required
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Date */}
            <div>
              <label className="block text-xs font-semibold text-foreground/75 mb-1.5">Date *</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full bg-foreground/5 border border-border/60 rounded-xl px-4 py-2.5 text-sm focus:outline-hidden focus:ring-1 focus:ring-primary focus:border-primary font-medium"
                required
              />
            </div>

            {/* Time */}
            <div>
              <label className="block text-xs font-semibold text-foreground/75 mb-1.5">Time *</label>
              <input
                type="text"
                name="time"
                value={formData.time}
                onChange={handleChange}
                placeholder="e.g. 10:30 AM"
                className="w-full bg-foreground/5 border border-border/60 rounded-xl px-4 py-2.5 text-sm focus:outline-hidden focus:ring-1 focus:ring-primary focus:border-primary font-medium"
                required
              />
            </div>

            {/* Duration */}
            <div>
              <label className="block text-xs font-semibold text-foreground/75 mb-1.5">Duration (mins) *</label>
              <input
                type="number"
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                placeholder="45"
                min="10"
                max="300"
                className="w-full bg-foreground/5 border border-border/60 rounded-xl px-4 py-2.5 text-sm focus:outline-hidden focus:ring-1 focus:ring-primary focus:border-primary font-medium"
                required
              />
            </div>
          </div>

          {/* Conditional Online vs Offline details */}
          {formData.type === 'ONLINE' ? (
            <div>
              <label className="block text-xs font-semibold text-foreground/75 mb-1.5">Meeting Link *</label>
              <div className="relative">
                <Video className="absolute left-3.5 top-1/2 -translate-y-1/2 text-foreground/45" size={16} />
                <input
                  type="url"
                  name="meetingLink"
                  value={formData.meetingLink}
                  onChange={handleChange}
                  placeholder="https://meet.google.com/..."
                  className="w-full bg-foreground/5 border border-border/60 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-hidden focus:ring-1 focus:ring-primary focus:border-primary"
                  required
                />
              </div>
            </div>
          ) : (
            <div>
              <label className="block text-xs font-semibold text-foreground/75 mb-1.5">Venue Location *</label>
              <div className="relative">
                <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 text-foreground/45" size={16} />
                <input
                  type="text"
                  name="venue"
                  value={formData.venue}
                  onChange={handleChange}
                  placeholder="e.g. Conference Room A"
                  className="w-full bg-foreground/5 border border-border/60 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-hidden focus:ring-1 focus:ring-primary focus:border-primary"
                  required
                />
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Interviewer Name */}
            <div>
              <label className="block text-xs font-semibold text-foreground/75 mb-1.5">Interviewer Name *</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-foreground/45" size={16} />
                <input
                  type="text"
                  name="interviewerName"
                  value={formData.interviewerName}
                  onChange={handleChange}
                  placeholder="e.g. Sarah Connor"
                  className="w-full bg-foreground/5 border border-border/60 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-hidden focus:ring-1 focus:ring-primary focus:border-primary font-medium"
                  required
                />
              </div>
            </div>

            {/* Interviewer Role */}
            <div>
              <label className="block text-xs font-semibold text-foreground/75 mb-1.5">Interviewer Title</label>
              <div className="relative">
                <Briefcase className="absolute left-3.5 top-1/2 -translate-y-1/2 text-foreground/45" size={16} />
                <input
                  type="text"
                  name="interviewerRole"
                  value={formData.interviewerRole}
                  onChange={handleChange}
                  placeholder="e.g. Technical Architect"
                  className="w-full bg-foreground/5 border border-border/60 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-hidden focus:ring-1 focus:ring-primary focus:border-primary font-medium"
                />
              </div>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-xs font-semibold text-foreground/75 mb-1.5">Notes & Preparation Instructions</label>
            <div className="relative">
              <FileText className="absolute left-3.5 top-3 text-foreground/45" size={16} />
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows="3"
                placeholder="Include questions, candidate pre-requisites..."
                className="w-full bg-foreground/5 border border-border/60 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-hidden focus:ring-1 focus:ring-primary focus:border-primary font-medium"
              />
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t border-foreground/5">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-border/80 text-foreground/70 text-sm font-semibold hover:bg-foreground/5 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary py-2.5 px-6 rounded-xl text-sm font-semibold shadow-xs"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
