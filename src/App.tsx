import { useState } from 'react';
import { Calendar, MapPin, Plane, Utensils, Coffee, Activity, Trophy, Wine, Flag, ChevronDown, ChevronUp, Users } from 'lucide-react';

interface TimeSlot {
  time: string;
  activity: string;
  icon: React.ReactNode;
  description?: string;
  link?: string;
  linkText?: string;
}

interface DaySchedule {
  date: string;
  dayName: string;
  theme?: string;
  slots: TimeSlot[];
}

function App() {
  const [infoOpen, setInfoOpen] = useState(true);
  const schedule: DaySchedule[] = [
    {
      date: "November 21",
      dayName: "Friday",
      slots: [
        {
          time: "14:45",
          activity: "Flight Gardermoen – Málaga",
          icon: <Plane className="w-5 h-5" />,
          description: "Landing at 19:00"
        },
        {
          time: "Evening",
          activity: "Shopping on the way home",
          icon: <Activity className="w-5 h-5" />
        },
        {
          time: "Optional",
          activity: "Dinner & Billiards at Harp Bar, Calahonda",
          icon: <Utensils className="w-5 h-5" />,
          link: "https://harpbar.es/",
          linkText: "Restaurant Website"
        }
      ]
    },
    {
      date: "November 22",
      dayName: "Saturday",
      theme: "Rest & Recovery",
      slots: [
        {
          time: "All Day",
          activity: "Relaxed day – Walk, light padel, rest",
          icon: <Activity className="w-5 h-5" />,
          description: "Take it easy before race day"
        },
        {
          time: "Evening",
          activity: "Good dinner & early night",
          icon: <Utensils className="w-5 h-5" />
        }
      ]
    },
    {
      date: "November 23",
      dayName: "Sunday",
      theme: "Race Day 🏃‍♂️",
      slots: [
        {
          time: "07:30",
          activity: "Breakfast",
          icon: <Coffee className="w-5 h-5" />
        },
        {
          time: "08:30",
          activity: "Taxi to Benalmádena",
          icon: <MapPin className="w-5 h-5" />
        },
        {
          time: "09:15",
          activity: "Warm-up",
          icon: <Activity className="w-5 h-5" />
        },
        {
          time: "10:00",
          activity: "Half Marathon Start",
          icon: <Trophy className="w-5 h-5" />,
          description: "Give it your all!"
        },
        {
          time: "13:00",
          activity: "Awards Ceremony & Afterparty",
          icon: <Trophy className="w-5 h-5" />
        },
        {
          time: "18:30",
          activity: "Dinner at Cocoa Beach Marbella",
          icon: <Utensils className="w-5 h-5" />,
          link: "https://www.cocoamarbella.com/",
          linkText: "Restaurant Website"
        }
      ]
    },
    {
      date: "November 24",
      dayName: "Monday",
      theme: "Golf & Marbella",
      slots: [
        {
          time: "09:40",
          activity: "Golf at Cabopino Golf",
          icon: <Flag className="w-5 h-5" />,
          link: "https://www.cabopinogolfmarbella.com/",
          linkText: "Course Info"
        },
        {
          time: "14:00",
          activity: "Lunch at Cabopino Golf",
          icon: <Utensils className="w-5 h-5" />
        },
        {
          time: "17:30",
          activity: "Dinner & Bar Crawl in Marbella",
          icon: <Wine className="w-5 h-5" />,
          description: "Explore Marbella's nightlife"
        }
      ]
    },
    {
      date: "November 25",
      dayName: "Tuesday",
      slots: [
        {
          time: "09:30",
          activity: "Departure from apartment",
          icon: <MapPin className="w-5 h-5" />
        },
        {
          time: "12:00",
          activity: "Flight home",
          icon: <Plane className="w-5 h-5" />
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 text-white shadow-xl">
        <div className="max-w-5xl mx-auto px-6 py-12">
          <div className="flex items-center gap-4 mb-6">
            <Calendar className="w-10 h-10" />
            <div>
              <h1 className="text-4xl font-bold tracking-tight">R.U.N.C Media Marathon</h1>
              <p className="text-slate-300 mt-2 text-lg">November 21-25, 2025 • Málaga, Spain</p>
            </div>
          </div>

          {/* Participants Banner */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <div className="flex items-center gap-3 mb-3">
              <Users className="w-5 h-5 text-slate-300" />
              <h2 className="text-lg font-semibold text-slate-200">Participants</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {['Lars Sørebø', 'Sondre Skarboe', 'Mats Gulbrandsen', 'Pål Berget'].map((name) => (
                <div
                  key={name}
                  className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2 text-center border border-white/30 hover:bg-white/30 transition-colors duration-200"
                >
                  <p className="text-white font-medium text-sm">{name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Schedule */}
      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Trip Info */}
        <div className="mb-8 bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
          <button
            onClick={() => setInfoOpen(!infoOpen)}
            className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors duration-200"
          >
            <h3 className="text-2xl font-bold text-slate-900">Trip Information</h3>
            {infoOpen ? (
              <ChevronUp className="w-6 h-6 text-slate-600" />
            ) : (
              <ChevronDown className="w-6 h-6 text-slate-600" />
            )}
          </button>
          {infoOpen && (
            <div className="px-6 pb-6 pt-2">
              <div className="grid md:grid-cols-2 gap-6 text-slate-700">
                <div>
                  <h4 className="font-semibold text-slate-900 mb-2">Accommodation</h4>
                  <p className="text-sm">Calahonda, Málaga</p>
                  <a
                    href="https://maps.app.goo.gl/YTA6aQfzsNeykxMu9"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-600 hover:text-blue-700 hover:underline"
                  >
                    View Location
                  </a>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 mb-2">Race Location</h4>
                  <p className="text-sm">Benalmádena Half Marathon</p>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 mb-2">Key Restaurants</h4>
                  <ul className="text-sm space-y-1">
                    <li>
                      • <a href="https://harpbar.es/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Harp Bar, Calahonda</a>
                      {' '}(<a href="https://share.google/7V5BUfhi0jfgwNLAJ" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Map</a>)
                    </li>
                    <li>
                      • <a href="https://www.cocoamarbella.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Cocoa Beach Marbella</a>
                    </li>
                    <li>
                      • <a href="https://www.cabopinogolfmarbella.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Cabopino Golf Club</a>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 mb-2">Activities</h4>
                  <ul className="text-sm space-y-1">
                    <li>• Half Marathon (23.11)</li>
                    <li>• Golf at Cabopino (24.11)</li>
                    <li>• Marbella Bar Crawl (24.11)</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="space-y-8">
          {schedule.map((day, dayIndex) => (
            <div
              key={dayIndex}
              className="bg-white rounded-2xl shadow-lg overflow-hidden border border-slate-200 hover:shadow-xl transition-shadow duration-300"
            >
              {/* Day Header */}
              <div className="bg-gradient-to-r from-slate-700 to-slate-800 text-white px-6 py-4">
                <div className="flex items-baseline justify-between">
                  <div>
                    <h2 className="text-2xl font-bold">{day.dayName}</h2>
                    <p className="text-slate-300 mt-1">{day.date}</p>
                  </div>
                  {day.theme && (
                    <span className="text-sm bg-white/20 px-4 py-1 rounded-full backdrop-blur-sm">
                      {day.theme}
                    </span>
                  )}
                </div>
              </div>

              {/* Time Slots */}
              <div className="divide-y divide-slate-100">
                {day.slots.map((slot, slotIndex) => (
                  <div
                    key={slotIndex}
                    className="px-6 py-5 hover:bg-slate-50 transition-colors duration-200"
                  >
                    <div className="flex gap-6">
                      {/* Time */}
                      <div className="flex-shrink-0 w-20">
                        <span className="inline-block bg-slate-100 text-slate-700 px-3 py-1 rounded-lg text-sm font-semibold">
                          {slot.time}
                        </span>
                      </div>

                      {/* Icon */}
                      <div className="flex-shrink-0 mt-1">
                        <div className="text-slate-600">
                          {slot.icon}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-grow">
                        <h3 className="text-lg font-semibold text-slate-900 mb-1">
                          {slot.activity}
                        </h3>
                        {slot.description && (
                          <p className="text-slate-600 text-sm mb-2">
                            {slot.description}
                          </p>
                        )}
                        {slot.link && (
                          <a
                            href={slot.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 font-medium hover:underline"
                          >
                            <MapPin className="w-4 h-4" />
                            {slot.linkText}
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
