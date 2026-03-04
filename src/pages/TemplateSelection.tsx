import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Upload, Check } from 'lucide-react';
import { useEvent } from '../context/EventContext';
import Button from '../components/Button';
import Card from '../components/Card';
import ProgressBar from '../components/ProgressBar';
import { Template, EventType } from '../types';

// Mock templates - in production, these would come from an API
const mockTemplates: Template[] = [
  { id: '1', name: 'Elegant Pink', preview: '🎀', eventTypes: ['gender-reveal', 'baby-shower'], style: 'Elegant' },
  { id: '2', name: 'Modern Blue', preview: '💙', eventTypes: ['baby-shower', 'first-birthday'], style: 'Modern' },
  { id: '3', name: 'Classic Gold', preview: '✨', eventTypes: ['first-birthday', 'cradle-ceremony'], style: 'Classic' },
  { id: '4', name: 'Floral Delight', preview: '🌸', eventTypes: ['baby-shower', 'gender-reveal'], style: 'Floral' },
  { id: '5', name: 'Minimalist', preview: '⚪', eventTypes: ['housewarming', 'other'], style: 'Minimal' },
  { id: '6', name: 'Vibrant Colors', preview: '🌈', eventTypes: ['first-birthday', 'other'], style: 'Vibrant' },
  { id: '7', name: 'Soft Pastels', preview: '💕', eventTypes: ['baby-shower', 'gender-reveal'], style: 'Pastel' },
  { id: '8', name: 'Nature Theme', preview: '🌿', eventTypes: ['housewarming', 'other'], style: 'Nature' },
  { id: '9', name: 'Royal Purple', preview: '👑', eventTypes: ['cradle-ceremony', 'first-birthday'], style: 'Royal' },
  { id: '10', name: 'Sunshine Yellow', preview: '☀️', eventTypes: ['first-birthday', 'other'], style: 'Bright' },
];

export default function TemplateSelection() {
  const navigate = useNavigate();
  const { eventDetails, selectedTemplate, setSelectedTemplate } = useEvent();
  const [showUpload, setShowUpload] = useState(false);
  const [styleFilter, setStyleFilter] = useState<string>('all');

  const eventType = eventDetails?.eventType || 'other';
  const availableTemplates = mockTemplates.filter(
    (t) => t.eventTypes.includes(eventType) || t.eventTypes.includes('other')
  );

  const uniqueStyles = ['all', ...new Set(availableTemplates.map((t) => t.style))];
  const filteredTemplates =
    styleFilter === 'all'
      ? availableTemplates
      : availableTemplates.filter((t) => t.style === styleFilter);

  const handleSelectTemplate = (template: Template) => {
    setSelectedTemplate(template);
  };

  const handleContinue = () => {
    if (!selectedTemplate) return;
    navigate('/guests');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // In production, upload to server and create custom template
      const customTemplate: Template = {
        id: 'custom',
        name: 'Custom Design',
        preview: '📎',
        eventTypes: [eventType as EventType],
        style: 'Custom',
      };
      setSelectedTemplate(customTemplate);
      setShowUpload(false);
    }
  };

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
      <ProgressBar current={3} total={5} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Choose Your Design
        </h1>
        <p className="text-lg text-gray-600">
          Select a template that matches your style, or upload your own design
        </p>
      </motion.div>

      {/* Style Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {uniqueStyles.map((style) => (
          <button
            key={style}
            onClick={() => setStyleFilter(style)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              styleFilter === style
                ? 'bg-primary-500 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            {style.charAt(0).toUpperCase() + style.slice(1)}
          </button>
        ))}
      </div>

      {/* Template Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
        {filteredTemplates.map((template, index) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <Card
              hover
              onClick={() => handleSelectTemplate(template)}
              className={`cursor-pointer relative ${
                selectedTemplate?.id === template.id
                  ? 'ring-2 ring-primary-500 border-primary-500'
                  : ''
              }`}
            >
              <div className="aspect-square flex items-center justify-center text-6xl mb-3 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg">
                {template.preview}
              </div>
              <h3 className="font-semibold text-center text-sm">{template.name}</h3>
              {selectedTemplate?.id === template.id && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-2 right-2 w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center"
                >
                  <Check className="w-4 h-4 text-white" />
                </motion.div>
              )}
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Upload Custom Design */}
      <div className="mb-8">
        {!showUpload ? (
          <Button
            variant="outline"
            onClick={() => setShowUpload(true)}
            className="w-full md:w-auto"
          >
            <Upload className="w-4 h-4 mr-2 inline" />
            Upload Custom Design
          </Button>
        ) : (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center"
          >
            <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 mb-4">Upload your custom invitation design</p>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
              id="custom-upload"
            />
            <label htmlFor="custom-upload" className="cursor-pointer">
              <span className="inline-block">
                <Button variant="outline" type="button">
                  Choose File
                </Button>
              </span>
            </label>
            <Button
              variant="ghost"
              onClick={() => setShowUpload(false)}
              className="ml-2"
            >
              Cancel
            </Button>
          </motion.div>
        )}
      </div>

      <div className="flex justify-between">
        <Button variant="ghost" onClick={() => navigate('/event-details')}>
          Back
        </Button>
        <Button onClick={handleContinue} disabled={!selectedTemplate}>
          Continue
        </Button>
      </div>
    </div>
  );
}

