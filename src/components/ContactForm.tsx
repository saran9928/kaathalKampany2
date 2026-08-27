import React, { useState } from 'react';
import { ContactFormData } from '../types';
import { contactInfo } from '../data/content';
import { CheckCircle2, MessageCircle, Send, AlertCircle } from 'lucide-react';

interface ContactFormProps {
  preselectedService?: string;
}

export const ContactForm: React.FC<ContactFormProps> = ({ preselectedService }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    eventType: 'Wedding',
    eventDate: '',
    eventLocation: '',
    estimatedGuestCount: '',
    servicesRequired: preselectedService ? [preselectedService] : ['Photography'],
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const eventTypes = [
    'Wedding',
    'Engagement',
    'Corporate Event',
    'Birthday',
    'Celebration',
    'Pre-Wedding',
    'Other'
  ];

  const availableServices = [
    'Photography',
    'Cinematic Videography',
    '360° VR Video',
    'Drone Cinematography',
    'Multiple Services',
    'Not Sure Yet'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleServiceToggle = (service: string) => {
    setFormData(prev => {
      const exists = prev.servicesRequired.includes(service);
      const updated = exists
        ? prev.servicesRequired.filter(s => s !== service)
        : [...prev.servicesRequired, service];
      return { ...prev, servicesRequired: updated.length > 0 ? updated : ['Not Sure Yet'] };
    });
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your name.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Please enter a valid email address.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Please enter your Phone / WhatsApp number.';
    }

    if (!formData.eventType) {
      newErrors.eventType = 'Please select your event type.';
    }

    if (!formData.eventDate) {
      newErrors.eventDate = 'Please select your event date.';
    }

    if (!formData.eventLocation.trim()) {
      newErrors.eventLocation = 'Please specify your event location.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please tell us a little about your event vision.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate backend processing
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 800);
  };

  const whatsappMessage = encodeURIComponent(
    `Hi The Kaathal Kampany, I'm interested in your event photography and film services for my ${formData.eventType || 'event'}. Date: ${formData.eventDate || 'TBD'}.`
  );

  return (
    <div className="bg-[#FFFFEE] text-[#580023] max-w-4xl mx-auto p-8 sm:p-12 md:p-16 border border-[#580023]/15 shadow-xl relative">
      {isSubmitted ? (
        <div className="text-center py-12 animate-fade-in">
          <CheckCircle2 size={64} className="text-[#580023] mx-auto mb-6" />
          
          <h2 className="font-serif text-4xl sm:text-5xl font-medium mb-4">
            Thank You.
          </h2>
          
          <p className="font-serif text-xl italic text-[#580023]/90 max-w-md mx-auto mb-8">
            We've received your enquiry and will get back to you soon with date availability and pricing options.
          </p>

          <div className="p-6 bg-[#580023]/5 border border-[#580023]/15 max-w-md mx-auto mb-8 text-left">
            <h4 className="font-bold text-xs uppercase tracking-widest mb-2 text-[#580023]">
              ENQUIRY SUMMARY
            </h4>
            <p className="text-xs text-[#580023]/80">
              <strong>Name:</strong> {formData.name}<br />
              <strong>Event:</strong> {formData.eventType} ({formData.eventDate})<br />
              <strong>Location:</strong> {formData.eventLocation}<br />
              <strong>Services:</strong> {formData.servicesRequired.join(', ')}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {contactInfo.whatsappNumber && (
              <a
                href={`https://wa.me/${contactInfo.whatsappNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 bg-[#580023] text-[#FFFFEE] font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-[#3a0017] transition-colors"
              >
                <MessageCircle size={16} />
                <span>WHATSAPP US IMMEDIATELY</span>
              </a>
            )}

            <button
              onClick={() => {
                setIsSubmitted(false);
                setFormData({
                  name: '',
                  email: '',
                  phone: '',
                  eventType: 'Wedding',
                  eventDate: '',
                  eventLocation: '',
                  estimatedGuestCount: '',
                  servicesRequired: ['Photography'],
                  message: ''
                });
              }}
              className="w-full sm:w-auto px-6 py-3.5 border border-[#580023] text-[#580023] font-bold text-xs uppercase tracking-widest hover:bg-[#580023]/10 transition-colors"
            >
              SEND ANOTHER ENQUIRY
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-8" noValidate>
          {/* Header */}
          <div className="text-center mb-10">
            <span className="text-xs uppercase tracking-mega font-bold text-[#580023]/70 mb-2 block">
              GET IN TOUCH
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight">
              Let's Capture Your Story.
            </h2>
            <p className="mt-3 text-sm md:text-base font-light text-[#580023]/80 max-w-lg mx-auto">
              Tell us a little about your event and let's start planning how we can capture it.
            </p>
          </div>

          {/* Row 1: Name & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-xs uppercase tracking-widest font-bold mb-2">
                Your Name <span className="text-[#580023]">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="e.g. Ananya Nair"
                className={`w-full px-4 py-3 bg-white border ${
                  errors.name ? 'border-red-600 ring-1 ring-red-600' : 'border-[#580023]/20 focus:border-[#580023]'
                } focus:outline-none text-sm transition-colors`}
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle size={12} /> {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="block text-xs uppercase tracking-widest font-bold mb-2">
                Email Address <span className="text-[#580023]">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="e.g. ananya@example.com"
                className={`w-full px-4 py-3 bg-white border ${
                  errors.email ? 'border-red-600 ring-1 ring-red-600' : 'border-[#580023]/20 focus:border-[#580023]'
                } focus:outline-none text-sm transition-colors`}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle size={12} /> {errors.email}
                </p>
              )}
            </div>
          </div>

          {/* Row 2: Phone & Event Type */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="phone" className="block text-xs uppercase tracking-widest font-bold mb-2">
                Phone / WhatsApp <span className="text-[#580023]">*</span>
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="e.g. +91 98765 43210"
                className={`w-full px-4 py-3 bg-white border ${
                  errors.phone ? 'border-red-600 ring-1 ring-red-600' : 'border-[#580023]/20 focus:border-[#580023]'
                } focus:outline-none text-sm transition-colors`}
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle size={12} /> {errors.phone}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="eventType" className="block text-xs uppercase tracking-widest font-bold mb-2">
                Event Type <span className="text-[#580023]">*</span>
              </label>
              <select
                id="eventType"
                name="eventType"
                value={formData.eventType}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-white border border-[#580023]/20 focus:border-[#580023] focus:outline-none text-sm transition-colors"
              >
                {eventTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Row 3: Date & Location */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="eventDate" className="block text-xs uppercase tracking-widest font-bold mb-2">
                Event Date <span className="text-[#580023]">*</span>
              </label>
              <input
                type="date"
                id="eventDate"
                name="eventDate"
                value={formData.eventDate}
                onChange={handleInputChange}
                className={`w-full px-4 py-3 bg-white border ${
                  errors.eventDate ? 'border-red-600 ring-1 ring-red-600' : 'border-[#580023]/20 focus:border-[#580023]'
                } focus:outline-none text-sm transition-colors`}
              />
              {errors.eventDate && (
                <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle size={12} /> {errors.eventDate}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="eventLocation" className="block text-xs uppercase tracking-widest font-bold mb-2">
                Event Location <span className="text-[#580023]">*</span>
              </label>
              <input
                type="text"
                id="eventLocation"
                name="eventLocation"
                value={formData.eventLocation}
                onChange={handleInputChange}
                placeholder="e.g. Kochi, Kerala or Udaipur"
                className={`w-full px-4 py-3 bg-white border ${
                  errors.eventLocation ? 'border-red-600 ring-1 ring-red-600' : 'border-[#580023]/20 focus:border-[#580023]'
                } focus:outline-none text-sm transition-colors`}
              />
              {errors.eventLocation && (
                <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle size={12} /> {errors.eventLocation}
                </p>
              )}
            </div>
          </div>

          {/* Services Multi-Select */}
          <div>
            <label className="block text-xs uppercase tracking-widest font-bold mb-3">
              Services Required
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {availableServices.map((service) => {
                const isSelected = formData.servicesRequired.includes(service);
                return (
                  <button
                    type="button"
                    key={service}
                    onClick={() => handleServiceToggle(service)}
                    className={`px-3 py-2.5 text-xs font-semibold uppercase tracking-wider text-left border transition-all ${
                      isSelected
                        ? 'bg-[#580023] text-[#FFFFEE] border-[#580023]'
                        : 'bg-white text-[#580023] border-[#580023]/20 hover:border-[#580023]'
                    }`}
                  >
                    {service}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Message Area */}
          <div>
            <label htmlFor="message" className="block text-xs uppercase tracking-widest font-bold mb-2">
              Tell Us About Your Event <span className="text-[#580023]">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              value={formData.message}
              onChange={handleInputChange}
              placeholder="Share details about the venue, flow of rituals, guest count, or any special preferences..."
              className={`w-full px-4 py-3 bg-white border ${
                errors.message ? 'border-red-600 ring-1 ring-red-600' : 'border-[#580023]/20 focus:border-[#580023]'
              } focus:outline-none text-sm transition-colors`}
            />
            {errors.message && (
              <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                <AlertCircle size={12} /> {errors.message}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 bg-[#580023] text-[#FFFFEE] font-bold text-xs uppercase tracking-widest hover:bg-[#3a0017] transition-all duration-300 flex items-center justify-center gap-2 shadow-lg disabled:opacity-50"
          >
            {isSubmitting ? (
              <span>SENDING ENQUIRY...</span>
            ) : (
              <>
                <Send size={16} />
                <span>SEND ENQUIRY</span>
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
};
