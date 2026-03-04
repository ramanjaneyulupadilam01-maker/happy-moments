import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, Save } from 'lucide-react';
import { useEvent } from '../context/EventContext';
import Button from '../components/Button';
import Card from '../components/Card';
import Input from '../components/Input';

export default function ReminderSettings() {
  const { reminders, setReminders } = useEvent();
  const [settings, setSettings] = useState(reminders);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setReminders(settings);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Automated Reminders
        </h1>
        <p className="text-lg text-gray-600">
          Configure automatic reminders for your guests
        </p>
      </motion.div>

      <Card>
        <div className="flex items-center space-x-3 mb-6">
          <Bell className="w-6 h-6 text-primary-500" />
          <h2 className="text-xl font-semibold">Reminder Settings</h2>
        </div>

        <div className="space-y-6">
          {/* Enable/Disable Toggle */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Enable Reminders</p>
              <p className="text-sm text-gray-600">
                Automatically send reminders to your guests
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.enabled}
                onChange={(e) => setSettings({ ...settings, enabled: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
            </label>
          </div>

          {settings.enabled && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="space-y-4"
            >
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Remind Tentative / No Response Guests
                </label>
                <div className="flex items-center space-x-2">
                  <Input
                    type="number"
                    min="1"
                    max="30"
                    value={settings.daysBefore.tentative}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        daysBefore: {
                          ...settings.daysBefore,
                          tentative: parseInt(e.target.value) || 3,
                        },
                      })
                    }
                    className="w-24"
                  />
                  <span className="text-gray-600">days before the event</span>
                </div>
                <p className="mt-1 text-sm text-gray-500">
                  Guests who haven't responded or are tentative will receive a reminder
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Remind Confirmed Guests
                </label>
                <div className="flex items-center space-x-2">
                  <Input
                    type="number"
                    min="1"
                    max="30"
                    value={settings.daysBefore.willAttend}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        daysBefore: {
                          ...settings.daysBefore,
                          willAttend: parseInt(e.target.value) || 1,
                        },
                      })
                    }
                    className="w-24"
                  />
                  <span className="text-gray-600">day(s) before the event</span>
                </div>
                <p className="mt-1 text-sm text-gray-500">
                  Confirmed guests will receive a friendly reminder
                </p>
              </div>
            </motion.div>
          )}

          <div className="pt-4 border-t border-gray-200">
            <Button onClick={handleSave} fullWidth>
              <Save className="w-4 h-4 mr-2 inline" />
              {saved ? 'Saved!' : 'Save Settings'}
            </Button>
          </div>
        </div>
      </Card>

      {/* Info Card */}
      <Card className="mt-6 bg-blue-50 border-blue-200">
        <div className="flex items-start space-x-3">
          <Bell className="w-5 h-5 text-blue-600 mt-0.5" />
          <div>
            <h3 className="font-semibold text-blue-900 mb-1">How Reminders Work</h3>
            <p className="text-sm text-blue-700">
              Automated reminders are sent via SMS to your guests based on their RSVP status.
              You can customize the timing for each group to ensure your guests don't forget your special event.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}

