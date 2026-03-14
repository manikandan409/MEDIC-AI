import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Smile, Frown, Meh } from 'react-icons/fa';

interface MoodEntry {
  date: string;
  mood: 'excellent' | 'good' | 'neutral' | 'sad' | 'stressed';
  notes: string;
  activities?: string[];
}

const mockMoodEntries: MoodEntry[] = [
  { date: '2024-03-14', mood: 'good', notes: 'Had a productive day', activities: ['exercise', 'meditation'] },
  { date: '2024-03-13', mood: 'neutral', notes: 'Busy with work', activities: ['work'] },
  { date: '2024-03-12', mood: 'excellent', notes: 'Great day with friends', activities: ['social', 'exercise'] },
];

export const MentalHealthSupport: React.FC = () => {
  const [moodEntries, setMoodEntries] = useState(mockMoodEntries);
  const [selectedMood, setSelectedMood] = useState<string>('');
  const [notes, setNotes] = useState('');

  const moodOptions = [
    { value: 'excellent', icon: Smile, label: 'Excellent', color: 'text-green-400' },
    { value: 'good', icon: Smile, label: 'Good', color: 'text-green-300' },
    { value: 'neutral', icon: Meh, label: 'Neutral', color: 'text-yellow-400' },
    { value: 'sad', icon: Frown, label: 'Sad', color: 'text-blue-400' },
    { value: 'stressed', icon: Frown, label: 'Stressed', color: 'text-red-400' },
  ];

  const handleRecordMood = () => {
    if (selectedMood) {
      const newEntry: MoodEntry = {
        date: new Date().toISOString().split('T')[0],
        mood: selectedMood as any,
        notes,
        activities: [],
      };
      setMoodEntries([newEntry, ...moodEntries]);
      setSelectedMood('');
      setNotes('');
    }
  };

  const wellnessTips = [
    { icon: '🧘', title: 'Meditation', description: 'Practice 10 minutes daily for calm and clarity' },
    { icon: '🏃', title: 'Exercise', description: 'Regular physical activity boosts mental health' },
    { icon: '😴', title: 'Sleep', description: 'Aim for 7-9 hours of quality sleep' },
    { icon: '👥', title: 'Social Connection', description: 'Spend time with loved ones' },
    { icon: '🎨', title: 'Creative Activity', description: 'Engage in hobbies and creative pursuits' },
    { icon: '🥗', title: 'Nutrition', description: 'Eat healthy foods that boost mood' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      {/* Mental Health Dashboard */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass p-8 rounded-lg bg-gradient-to-r from-purple-600/20 to-pink-600/20"
      >
        <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
          <Brain className="text-purple-400 text-3xl" />
          Mental Health & Wellness
        </h3>

        {/* Mood Tracker */}
        <div className="bg-white/5 p-6 rounded-lg mb-6">
          <h4 className="font-bold text-white mb-4">How are you feeling today?</h4>

          <div className="grid grid-cols-5 gap-4 mb-6">
            {moodOptions.map((option) => (
              <motion.button
                key={option.value}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedMood(option.value)}
                className={`p-4 rounded-lg text-center transition-all border-2 ${
                  selectedMood === option.value
                    ? 'border-primary-500 bg-primary-600/20'
                    : 'border-white/10 bg-white/5 hover:border-white/20'
                }`}
              >
                <option.icon className={`text-3xl mx-auto mb-2 ${option.color}`} />
                <p className="text-xs font-semibold text-white">{option.label}</p>
              </motion.button>
            ))}
          </div>

          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Add notes about your day..."
            className="w-full bg-black/30 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 mb-4 resize-none"
            rows={3}
          />

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleRecordMood}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-3 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all"
          >
            Record Mood Entry
          </motion.button>
        </div>

        {/* Recent Moods */}
        <div>
          <h4 className="font-bold text-white mb-4">Recent Mood Entries</h4>
          <div className="space-y-3">
            {moodEntries.slice(0, 3).map((entry, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 p-4 rounded-lg border-l-4 border-purple-500"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-white capitalize">{entry.mood}</p>
                    <p className="text-gray-400 text-sm">{entry.date}</p>
                  </div>
                  <p className="text-gray-300 text-sm">{entry.notes}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Wellness Tips */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <h3 className="text-xl font-bold text-white mb-4">Wellness Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {wellnessTips.map((tip, i) => (
            <motion.div
              key={i}
              custom={i}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass p-6 rounded-lg text-center"
            >
              <p className="text-5xl mb-3">{tip.icon}</p>
              <h4 className="font-bold text-white mb-2">{tip.title}</h4>
              <p className="text-gray-400 text-sm">{tip.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Meditation & Resources */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass p-6 rounded-lg"
      >
        <h3 className="text-xl font-bold text-white mb-6">Guided Resources</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { title: '5-min Meditation', duration: '5 minutes' },
            { title: '10-min Breathing Exercise', duration: '10 minutes' },
            { title: 'Sleep Story', duration: '20 minutes' },
            { title: 'Stress Relief Yoga', duration: '15 minutes' },
          ].map((resource, i) => (
            <motion.button
              key={i}
              whileHover={{ scale: 1.02 }}
              className="text-left bg-white/5 hover:bg-white/10 p-4 rounded-lg transition-colors border border-white/10"
            >
              <p className="font-semibold text-white">{resource.title}</p>
              <p className="text-gray-400 text-sm">{resource.duration}</p>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};
