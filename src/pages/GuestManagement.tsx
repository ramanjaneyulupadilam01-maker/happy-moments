import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit2, Trash2, Users } from 'lucide-react';
import { useEvent } from '../context/EventContext';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';
import ProgressBar from '../components/ProgressBar';
import { Guest } from '../types';

export default function GuestManagement() {
  const navigate = useNavigate();
  const { guests, addGuest, updateGuest, removeGuest } = useEvent();
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', phone: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [hideGuestList, setHideGuestList] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    else if (!/^[0-9]{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddGuest = () => {
    if (!validate()) return;

    const newGuest: Guest = {
      id: Date.now().toString(),
      name: formData.name.trim(),
      phone: formData.phone.replace(/\D/g, ''),
      status: 'no-response',
      addedAt: new Date().toISOString(),
    };

    addGuest(newGuest);
    setFormData({ name: '', phone: '' });
    setShowAddForm(false);
    setErrors({});
  };

  const handleEdit = (guest: Guest) => {
    setEditingId(guest.id);
    setFormData({ name: guest.name, phone: guest.phone });
    setShowAddForm(true);
  };

  const handleUpdate = () => {
    if (!validate() || !editingId) return;

    updateGuest(editingId, {
      name: formData.name.trim(),
      phone: formData.phone.replace(/\D/g, ''),
    });

    setFormData({ name: '', phone: '' });
    setEditingId(null);
    setShowAddForm(false);
    setErrors({});
  };

  const handleImportContacts = () => {
    // In production, this would use Web Contacts API
    alert('Contact import feature would be implemented with Web Contacts API');
  };

  const handleContinue = () => {
    navigate('/send');
  };

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
      <ProgressBar current={4} total={5} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Manage Your Guests
            </h1>
            <p className="text-lg text-gray-600">
              Add guests who will receive your invitation
            </p>
          </div>
        </div>
      </motion.div>

      {/* Add Guest Form */}
      <Card className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Add Guest</h2>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setShowAddForm(!showAddForm);
              setEditingId(null);
              setFormData({ name: '', phone: '' });
              setErrors({});
            }}
          >
            <Plus className="w-4 h-4 mr-2 inline" />
            {showAddForm ? 'Cancel' : 'Add Guest'}
          </Button>
        </div>

        <AnimatePresence>
          {showAddForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-4"
            >
              <Input
                label="Guest Name"
                placeholder="Enter guest name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                error={errors.name}
              />
              <Input
                label="Phone Number"
                placeholder="10-digit phone number"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                error={errors.phone}
              />
              <Button
                onClick={editingId ? handleUpdate : handleAddGuest}
                fullWidth
              >
                {editingId ? 'Update Guest' : 'Add Guest'}
              </Button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-4 pt-4 border-t border-gray-200">
          <Button variant="outline" onClick={handleImportContacts} fullWidth>
            <Users className="w-4 h-4 mr-2 inline" />
            Import from Contacts
          </Button>
        </div>
      </Card>

      {/* Guest List */}
      <Card>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">
            Guest List ({guests.length})
          </h2>
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={hideGuestList}
              onChange={(e) => setHideGuestList(e.target.checked)}
              className="w-4 h-4 text-primary-500 rounded focus:ring-primary-500"
            />
            <span className="text-sm text-gray-600">Hide Guest List from Invitees</span>
          </label>
        </div>

        {guests.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <Users className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>No guests added yet. Add your first guest above.</p>
          </div>
        ) : (
          <div className="space-y-3">
            <AnimatePresence>
              {guests.map((guest) => (
                <motion.div
                  key={guest.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{guest.name}</p>
                    <p className="text-sm text-gray-600">{guest.phone}</p>
                    <span className="inline-block mt-1 px-2 py-0.5 bg-gray-200 text-gray-700 text-xs rounded">
                      {guest.status === 'no-response' ? 'Pending' : 'Added'}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleEdit(guest)}
                      className="p-2 text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => removeGuest(guest.id)}
                      className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </Card>

      <div className="flex justify-between mt-8">
        <Button variant="ghost" onClick={() => navigate('/templates')}>
          Back
        </Button>
        <Button onClick={handleContinue} disabled={guests.length === 0}>
          Continue
        </Button>
      </div>
    </div>
  );
}

