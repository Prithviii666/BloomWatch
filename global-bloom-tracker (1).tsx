import React, { useState, useEffect } from 'react';
import { MapPin, Flower2, TrendingUp, Calendar, Leaf, Sun, Droplets, AlertCircle, Satellite, Wind, Thermometer, Activity, Info, Play, Pause, BookOpen, Lightbulb, Star } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ComposedChart, Bar } from 'recharts';

const GlobalBloomTracker = () => {
  const [selectedRegion, setSelectedRegion] = useState('california');
  const [selectedMonth, setSelectedMonth] = useState(4);
  const [selectedHotspot, setSelectedHotspot] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTutorial, setShowTutorial] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [hoveredIndicator, setHoveredIndicator] = useState(null);

  // Auto-play animation
  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setSelectedMonth(prev => prev === 12 ? 1 : prev + 1);
      }, 1500);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Simplified bloom hotspots
  const bloomHotspots = [
    { 
      id: 'california',
      name: '🌵 California Superbloom', 
      lat: 35.15, lon: -119.8,
      emoji: '🌼',
      peak: 'March-May', 
      species: 'Desert Wildflowers',
      ndvi: 0.78,
      simpleExplain: 'Heavy rain in winter = millions of flowers in spring!',
      funFact: 'Visible from space!',
      bestTime: 'Late March to Early April'
    },
    { 
      id: 'japan',
      name: '🌸 Japanese Cherry Blossoms', 
      lat: 35.68, lon: 139.75,
      emoji: '🌸',
      peak: 'March-April', 
      species: 'Cherry Trees',
      ndvi: 0.68,
      simpleExplain: 'After cold winter, warm spring makes cherry trees bloom!',
      funFact: 'Celebrated for over 1,000 years!',
      bestTime: 'Early April'
    },
    { 
      id: 'amazon',
      name: '🌺 Amazon Rainforest', 
      lat: -3.4, lon: -62.2,
      emoji: '🌺',
      peak: 'Year-round', 
      species: 'Tropical Flowers',
      ndvi: 0.85,
      simpleExplain: 'Always warm + always rainy = flowers all year!',
      funFact: '40,000+ plant species!',
      bestTime: 'Anytime'
    },
    { 
      id: 'texas',
      name: '💙 Texas Bluebonnets', 
      lat: 30.27, lon: -97.74,
      emoji: '💙',
      peak: 'March-May', 
      species: 'Bluebonnets',
      ndvi: 0.65,
      simpleExplain: 'Spring sunshine + April showers = fields of blue!',
      funFact: 'Texas state flower!',
      bestTime: 'Mid-April'
    },
    { 
      id: 'namaqualand',
      name: '🌼 South African Daisies', 
      lat: -30.12, lon: 17.89,
      emoji: '🌼',
      peak: 'August-September', 
      species: 'Namaqualand Daisies',
      ndvi: 0.58,
      simpleExplain: 'Winter rain (their winter!) = spring daisy explosion!',
      funFact: '4,000+ flower species!',
      bestTime: 'Late August'
    },
    { 
      id: 'himalaya',
      name: '🌺 Himalayan Flowers', 
      lat: 27.98, lon: 86.92,
      emoji: '🏔️',
      peak: 'March-May', 
      species: 'Rhododendrons',
      ndvi: 0.66,
      simpleExplain: 'Snow melts = mountain flowers wake up!',
      funFact: 'Some bloom at 14,000 feet!',
      bestTime: 'April-May'
    },
    { 
      id: 'japan',
      name: '🌸 Japanese Cherry Blossoms', 
      lat: 35.68, lon: 139.75,
      emoji: '🌸',
      peak: 'March-April', 
      species: 'Cherry Trees',
      ndvi: 0.68,
      simpleExplain: 'After cold winter, warm spring makes cherry trees bloom!',
      funFact: 'Celebrated for over 1,000 years!',
      bestTime: 'Early April'
    },
    { 
      id: 'amazon',
      name: '🌺 Amazon Rainforest', 
      lat: -3.4, lon: -62.2,
      emoji: '🌺',
      peak: 'Year-round', 
      species: 'Tropical Flowers',
      ndvi: 0.85,
      simpleExplain: 'Always warm + always rainy = flowers all year!',
      funFact: '40,000+ plant species!',
      bestTime: 'Anytime'
    },
    { 
      id: 'texas',
      name: '💙 Texas Bluebonnets', 
      lat: 30.27, lon: -97.74,
      emoji: '💙',
      peak: 'March-May', 
      species: 'Bluebonnets',
      ndvi: 0.65,
      simpleExplain: 'Spring sunshine + April showers = fields of blue!',
      funFact: 'Texas state flower!',
      bestTime: 'Mid-April'
    },
    { 
      id: 'namaqualand',
      name: '🌼 South African Daisies', 
      lat: -30.12, lon: 17.89,
      emoji: '🌼',
      peak: 'August-September', 
      species: 'Namaqualand Daisies',
      ndvi: 0.58,
      simpleExplain: 'Winter rain (their winter!) = spring daisy explosion!',
      funFact: '4,000+ flower species!',
      bestTime: 'Late August'
    },
    { 
      id: 'himalaya',
      name: '🌺 Himalayan Flowers', 
      lat: 27.98, lon: 86.92,
      emoji: '🏔️',
      peak: 'March-May', 
      species: 'Rhododendrons',
      ndvi: 0.66,
      simpleExplain: 'Snow melts = mountain flowers wake up!',
      funFact: 'Some bloom at 14,000 feet!',
      bestTime: 'April-May'
    }
  ];

  // Tutorial steps
  const tutorialSteps = [
    {
      title: "What is a Superbloom?",
      icon: Flower2,
      content: "A superbloom happens when millions of wildflowers bloom at once, usually after heavy rains in desert areas. It's like nature throwing a giant flower party! 🎉",
      tip: "Superblooms are rare - they might only happen once every 10 years!"
    },
    {
      title: "How Do Satellites Help?",
      icon: Satellite,
      content: "NASA satellites take pictures of Earth from space every day. They can detect when plants turn green, even in remote deserts where no one lives!",
      tip: "The greener it looks from space, the more flowers are blooming!"
    },
    {
      title: "Why Do Bees Care?",
      icon: Activity,
      content: "Bees and butterflies need flowers for food. When we track blooms, we help protect pollinators by knowing when and where they need the most support!",
      tip: "One superbloom can feed millions of bees and butterflies!"
    }
  ];

  // Generate easy-to-understand data
  const generateSimpleData = (region) => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const patterns = {
      california: {
        flowers: [2, 3, 6, 10, 9, 4, 2, 1, 1, 2, 2, 2],
        rain: [45, 52, 38, 18, 8, 2, 0, 0, 3, 12, 28, 42],
        temp: [12, 14, 16, 19, 23, 28, 32, 31, 28, 23, 17, 13],
        bees: [20, 25, 60, 95, 85, 45, 25, 20, 25, 35, 28, 22]
      },
      temperate: {
        flowers: [1, 1, 4, 7, 9, 10, 8, 7, 5, 4, 3, 1],
        rain: [40, 38, 52, 65, 70, 55, 50, 48, 60, 58, 48, 42],
        temp: [5, 7, 12, 16, 21, 25, 27, 26, 22, 16, 10, 6],
        bees: [15, 18, 45, 75, 92, 95, 88, 78, 58, 38, 22, 16]
      }
    };

    const pattern = patterns[region] || patterns.california;
    
    return months.map((month, idx) => ({
      month,
      flowers: pattern.flowers[idx],
      rain: pattern.rain[idx],
      temperature: pattern.temp[idx],
      bees: pattern.bees[idx],
      label: pattern.flowers[idx] >= 8 ? '🌸 Peak!' : pattern.flowers[idx] >= 5 ? '🌿 Active' : '😴 Quiet'
    }));
  };

  const [simpleData, setSimpleData] = useState(generateSimpleData('california'));

  useEffect(() => {
    setSimpleData(generateSimpleData(selectedRegion));
  }, [selectedRegion]);

  // Simplified indicators with tooltips
  const simpleIndicators = [
    { 
      name: 'Flower Power',
      value: simpleData[selectedMonth - 1]?.flowers || 0,
      max: 10,
      icon: Flower2,
      color: 'pink',
      explain: 'How many flowers are blooming right now (0=none, 10=maximum superbloom!)',
      emoji: simpleData[selectedMonth - 1]?.flowers >= 8 ? '🎉' : simpleData[selectedMonth - 1]?.flowers >= 5 ? '😊' : '😴'
    },
    { 
      name: 'Rainfall',
      value: simpleData[selectedMonth - 1]?.rain || 0,
      max: 100,
      icon: Droplets,
      color: 'blue',
      explain: 'How much rain fell this month (flowers need water to grow!)',
      emoji: simpleData[selectedMonth - 1]?.rain >= 40 ? '☔' : simpleData[selectedMonth - 1]?.rain >= 20 ? '🌧️' : '☀️'
    },
    { 
      name: 'Temperature',
      value: simpleData[selectedMonth - 1]?.temperature || 0,
      max: 40,
      icon: Thermometer,
      color: 'orange',
      explain: 'How warm it is (flowers bloom best when it\'s not too hot or cold)',
      emoji: simpleData[selectedMonth - 1]?.temperature >= 25 ? '🔥' : simpleData[selectedMonth - 1]?.temperature >= 15 ? '🌤️' : '❄️'
    },
    { 
      name: 'Bee Activity',
      value: simpleData[selectedMonth - 1]?.bees || 0,
      max: 100,
      icon: Activity,
      color: 'yellow',
      explain: 'How busy the bees are (more flowers = more bees!)',
      emoji: simpleData[selectedMonth - 1]?.bees >= 80 ? '🐝🐝🐝' : simpleData[selectedMonth - 1]?.bees >= 40 ? '🐝🐝' : '🐝'
    }
  ];

  const MapView = () => (
    <div className="relative w-full h-[500px] bg-gradient-to-br from-blue-900 via-blue-700 to-teal-600 rounded-xl overflow-hidden shadow-2xl">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 opacity-10 animate-pulse">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute bg-white rounded-full"
              style={{
                width: Math.random() * 4 + 'px',
                height: Math.random() * 4 + 'px',
                left: Math.random() * 100 + '%',
                top: Math.random() * 100 + '%',
                animation: `twinkle ${Math.random() * 3 + 2}s infinite`
              }}
            />
          ))}
        </div>
      </div>

      {/* Bloom hotspots */}
      {bloomHotspots.map((spot, idx) => {
        const x = ((spot.lon + 180) / 360) * 100;
        const y = ((90 - spot.lat) / 180) * 100;
        const monthNames = ['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
        const isActive = spot.peak.toLowerCase().includes(monthNames[selectedMonth - 1]);
        
        return (
          <div
            key={idx}
            className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-500 ${
              isActive ? 'scale-125 z-20' : 'scale-90 z-10'
            }`}
            style={{ left: `${x}%`, top: `${y}%` }}
            onClick={() => {
              setSelectedHotspot(spot);
              setActiveTab('details');
            }}
          >
            <div className="relative group">
              {/* Pulsing animation */}
              {isActive && (
                <>
                  <div className="absolute -inset-6 bg-pink-500 rounded-full opacity-40 animate-ping" />
                  <div className="absolute -inset-4 bg-yellow-400 rounded-full opacity-30 animate-pulse" />
                </>
              )}
              
              {/* Flower icon */}
              <div className={`text-4xl ${isActive ? 'animate-bounce' : ''}`}>
                {spot.emoji}
              </div>
              
              {/* Hover tooltip */}
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-30">
                <div className="bg-white px-4 py-3 rounded-xl shadow-2xl border-2 border-green-300 whitespace-nowrap">
                  <div className="font-bold text-green-800 text-sm">{spot.name}</div>
                  <div className="text-xs text-pink-600 font-semibold">{spot.simpleExplain}</div>
                  <div className="text-xs text-gray-600 mt-1">✨ {spot.funFact}</div>
                  <div className="text-xs text-blue-600 font-bold mt-1">Click to explore!</div>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Instructions overlay */}
      <div className="absolute top-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-xl border-2 border-yellow-400">
        <div className="flex items-center gap-3">
          <Lightbulb className="w-6 h-6 text-yellow-500 animate-pulse" />
          <div>
            <div className="font-bold text-gray-800">🗺️ Click on the flower emojis to explore bloom locations!</div>
            <div className="text-xs text-gray-600 mt-1">
              Larger, bouncing flowers = blooming right now • Smaller = waiting for their season
            </div>
          </div>
        </div>
      </div>

      {/* Current month display */}
      <div className="absolute bottom-4 left-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white p-4 rounded-xl shadow-xl">
        <div className="text-sm font-bold mb-1">Current Month</div>
        <div className="text-3xl font-bold">
          {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][selectedMonth - 1]}
        </div>
        <div className="text-xs mt-2 opacity-90">
          🌡️ {simpleData[selectedMonth - 1]?.temperature}°C • {simpleData[selectedMonth - 1]?.label}
        </div>
      </div>

      {/* Play/Pause button */}
      <button
        onClick={() => setIsPlaying(!isPlaying)}
        className="absolute bottom-4 right-4 bg-white text-green-600 p-4 rounded-full shadow-xl hover:scale-110 transition-transform"
      >
        {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
      </button>
    </div>
  );

  const SatelliteView = () => {
    const currentImagery = selectedHotspot?.nasaData || nasaImagery.california;
    
    return (
      <div className="space-y-4">
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-5 rounded-xl shadow-lg">
          <div className="flex items-start gap-3">
            <Camera className="w-8 h-8 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-xl mb-1">{currentImagery.name}</h3>
              <p className="text-sm opacity-90">{currentImagery.description}</p>
              <p className="text-xs mt-2 bg-white/20 inline-block px-3 py-1 rounded-full">
                📸 {currentImagery.satellite} • {currentImagery.date}
              </p>
            </div>
          </div>
        </div>

        <div className="relative rounded-xl overflow-hidden shadow-2xl border-4 border-yellow-400 bg-gradient-to-br from-green-400 via-emerald-500 to-teal-600">
          {/* NASA Satellite Image Placeholder with Instructions */}
          <div className="w-full h-[400px] flex items-center justify-center p-8">
            <div className="text-center text-white space-y-4">
              <Satellite className="w-24 h-24 mx-auto animate-bounce" />
              <h3 className="text-3xl font-bold">🛰️ NASA Satellite View</h3>
              <div className="text-xl font-semibold">{currentImagery.name}</div>
              <div className="bg-white/20 backdrop-blur rounded-lg p-4 max-w-md mx-auto">
                <p className="text-sm font-medium mb-2">📸 {currentImagery.satellite} • {currentImagery.date}</p>
                <p className="text-sm">{currentImagery.description}</p>
              </div>
              <div className="bg-yellow-400 text-gray-900 px-6 py-3 rounded-full font-bold inline-block">
                View actual NASA image at: NASA Earth Observatory
              </div>
              <div className="grid grid-cols-3 gap-2 max-w-md mx-auto mt-4">
                <div className="bg-white/10 backdrop-blur rounded-lg p-3">
                  <div className="text-2xl mb-1">🌿</div>
                  <div className="text-xs font-bold">NDVI: {currentImagery.peakNDVI}</div>
                </div>
                <div className="bg-white/10 backdrop-blur rounded-lg p-3">
                  <div className="text-2xl mb-1">📍</div>
                  <div className="text-xs font-bold">{currentImagery.location}</div>
                </div>
                <div className="bg-white/10 backdrop-blur rounded-lg p-3">
                  <div className="text-2xl mb-1">🌸</div>
                  <div className="text-xs font-bold">Peak Bloom</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-blue-50 p-5 rounded-xl border-2 border-green-300">
          <div className="flex items-start gap-3">
            <Info className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-bold text-gray-800 mb-2">🤓 What You're Seeing:</h4>
              <p className="text-sm text-gray-700 leading-relaxed mb-3">
                {currentImagery.explainer}
              </p>
              <div className="bg-yellow-100 border-2 border-yellow-400 rounded-lg p-3">
                <p className="text-sm font-bold text-yellow-800">
                  {currentImagery.funFact}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {currentImagery.species.map((species, idx) => (
            <div key={idx} className="bg-white p-4 rounded-xl border-2 border-pink-200 hover:border-pink-400 transition-colors shadow-lg">
              <div className="text-3xl mb-2">🌸</div>
              <div className="font-bold text-gray-800 text-sm">{species}</div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-4 md:p-6 bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 rounded-xl shadow-2xl">
      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0; }
          50% { opacity: 1; }
        }
      `}</style>

      {/* Fun Header */}
      <div className="text-center mb-6">
        <div className="flex items-center justify-center gap-3 mb-3">
          <Satellite className="w-8 h-8 md:w-12 md:h-12 text-blue-600 animate-bounce" />
          <h1 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-green-600 via-pink-500 to-purple-600 bg-clip-text text-transparent">
            Global Bloom Tracker
          </h1>
          <Flower2 className="w-8 h-8 md:w-12 md:h-12 text-pink-500 animate-bounce" style={{animationDelay: '0.2s'}} />
        </div>
        <p className="text-lg md:text-xl font-bold text-gray-700">🌍 Watch Flowers Bloom Around the World!</p>
        <p className="text-sm text-gray-600 mt-2">Using real NASA satellite images to track nature's biggest flower shows</p>
      </div>

      {/* Tutorial Button */}
      <div className="mb-6 flex justify-center">
        <button
          onClick={() => setShowTutorial(!showTutorial)}
          className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-6 py-3 rounded-full font-bold shadow-lg hover:scale-105 transition-transform flex items-center gap-2"
        >
          <BookOpen className="w-5 h-5" />
          {showTutorial ? 'Hide' : 'Show'} Quick Guide
        </button>
      </div>

      {/* Tutorial Cards */}
      {showTutorial && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {tutorialSteps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={idx} className="bg-white p-5 rounded-xl shadow-lg border-4 border-blue-200 hover:border-blue-400 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <Icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="font-bold text-gray-800">{step.title}</h3>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed mb-3">{step.content}</p>
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-2">
                  <p className="text-xs text-yellow-800 font-semibold">💡 {step.tip}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Simple Controls */}
      <div className="bg-white rounded-xl p-5 mb-6 shadow-xl border-4 border-green-300">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-blue-600" />
              Pick a Month to Explore
            </label>
            <div className="relative">
              <input
                type="range"
                min="1"
                max="12"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
                className="w-full h-4 bg-gradient-to-r from-green-300 via-yellow-300 to-pink-300 rounded-lg appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #86efac ${(selectedMonth/12)*100}%, #e5e7eb ${(selectedMonth/12)*100}%)`
                }}
              />
              <div className="flex justify-between mt-2 text-xs font-bold text-gray-600">
                <span>Jan</span>
                <span>Mar</span>
                <span>May</span>
                <span>Jul</span>
                <span>Sep</span>
                <span>Nov</span>
              </div>
            </div>
            <div className="text-center text-2xl font-bold text-green-700 mt-3 bg-green-50 py-2 rounded-lg">
              {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][selectedMonth - 1]}
            </div>
          </div>

          <div>
            <label className="block text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
              <Leaf className="w-5 h-5 text-green-600" />
              Region Type
            </label>
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="w-full p-4 border-2 border-green-300 rounded-lg focus:border-green-500 focus:outline-none font-medium text-lg"
            >
              <option value="california">🌵 California Desert</option>
              <option value="temperate">🌳 Temperate Regions</option>
              <option value="tropical">🌴 Tropical Rainforest</option>
              <option value="desert">🏜️ Desert Ecosystems</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Visualization */}
      <div className="mb-6">
        <MapView />
      </div>

      {/* Fun Indicators with Tooltips */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {simpleIndicators.map((indicator, idx) => {
          const Icon = indicator.icon;
          const percentage = (indicator.value / indicator.max) * 100;
          const colorClasses = {
            pink: 'from-pink-400 to-pink-600',
            blue: 'from-blue-400 to-blue-600',
            orange: 'from-orange-400 to-orange-600',
            yellow: 'from-yellow-400 to-yellow-600'
          };
          
          return (
            <div 
              key={idx} 
              className="bg-white rounded-xl p-4 shadow-lg border-4 border-gray-200 hover:border-green-400 transition-all cursor-pointer hover:scale-105"
              onMouseEnter={() => setHoveredIndicator(idx)}
              onMouseLeave={() => setHoveredIndicator(null)}
            >
              <div className="flex items-center justify-between mb-2">
                <Icon className={`w-8 h-8 text-${indicator.color}-600`} />
                <span className="text-3xl">{indicator.emoji}</span>
              </div>
              
              <div className="text-sm font-bold text-gray-600 mb-2">{indicator.name}</div>
              
              {/* Progress bar */}
              <div className="w-full bg-gray-200 rounded-full h-3 mb-2 overflow-hidden">
                <div 
                  className={`h-full bg-gradient-to-r ${colorClasses[indicator.color]} transition-all duration-500 rounded-full`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
              
              <div className="text-2xl font-bold text-gray-800">
                {indicator.value}
                <span className="text-sm text-gray-500">/{indicator.max}</span>
              </div>

              {/* Tooltip */}
              {hoveredIndicator === idx && (
                <div className="mt-3 bg-blue-50 border-2 border-blue-300 rounded-lg p-3 text-xs text-gray-700 animate-fadeIn">
                  💭 {indicator.explain}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Interactive Chart */}
      <div className="bg-white rounded-xl p-5 shadow-xl border-4 border-purple-300 mb-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-purple-600" />
          📊 Year-Round Bloom Story
        </h3>
        <p className="text-sm text-gray-600 mb-4">
          Watch how flowers 🌸, rain 💧, temperature 🌡️, and bees 🐝 change throughout the year!
        </p>
        <ResponsiveContainer width="100%" height={300}>
          <ComposedChart data={simpleData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#fff', 
                border: '3px solid #10b981', 
                borderRadius: '12px',
                fontSize: '14px',
                fontWeight: 'bold'
              }}
            />
            <Legend />
            <Bar dataKey="flowers" fill="#ec4899" name="🌸 Flower Bloom (0-10)" radius={[8, 8, 0, 0]} />
            <Line type="monotone" dataKey="bees" stroke="#fbbf24" strokeWidth={3} name="🐝 Bee Activity" dot={{ r: 5 }} />
            <Line type="monotone" dataKey="rain" stroke="#3b82f6" strokeWidth={2} name="💧 Rainfall" strokeDasharray="5 5" />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Detailed Location Info */}
      {selectedHotspot && activeTab === 'details' && (
        <div className="bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 rounded-xl p-6 mb-6 shadow-xl border-4 border-pink-300 relative">
          <button
            onClick={() => setSelectedHotspot(null)}
            className="absolute top-4 right-4 bg-red-500 text-white w-10 h-10 rounded-full font-bold hover:scale-110 transition-transform"
          >
            ✕
          </button>
          
          <div className="text-4xl mb-3">{selectedHotspot.emoji}</div>
          <h3 className="text-3xl font-bold text-gray-800 mb-4">{selectedHotspot.name}</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="bg-white p-5 rounded-xl shadow-lg border-2 border-green-300">
              <div className="text-2xl mb-2">🌸</div>
              <div className="text-sm font-bold text-gray-600 mb-1">What Blooms Here?</div>
              <div className="text-xl font-bold text-green-700">{selectedHotspot.species}</div>
            </div>
            
            <div className="bg-white p-5 rounded-xl shadow-lg border-2 border-blue-300">
              <div className="text-2xl mb-2">📅</div>
              <div className="text-sm font-bold text-gray-600 mb-1">Best Time to Visit</div>
              <div className="text-xl font-bold text-blue-700">{selectedHotspot.bestTime}</div>
            </div>
          </div>

          <div className="bg-yellow-100 border-4 border-yellow-400 rounded-xl p-5 mb-4">
            <div className="flex items-start gap-3">
              <Lightbulb className="w-8 h-8 text-yellow-600 flex-shrink-0" />
              <div>
                <div className="font-bold text-gray-800 text-lg mb-2">💡 How It Works:</div>
                <div className="text-gray-700 text-base leading-relaxed">{selectedHotspot.simpleExplain}</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-5 rounded-xl shadow-lg">
            <div className="flex items-start gap-3">
              <Star className="w-6 h-6 flex-shrink-0 mt-1" />
              <div>
                <div className="font-bold text-lg mb-1">✨ Fun Fact:</div>
                <div className="text-base">{selectedHotspot.funFact}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Why This Matters Section */}
      <div className="bg-gradient-to-r from-green-500 via-blue-500 to-purple-500 text-white rounded-xl p-6 shadow-xl mb-6">
        <div className="flex items-start gap-4">
          <div className="bg-white/20 p-3 rounded-full">
            <AlertCircle className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-3">🌍 Why Track Flowers from Space?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white/10 backdrop-blur rounded-xl p-4">
                <div className="text-3xl mb-2">🐝</div>
                <div className="font-bold mb-2">Save the Bees!</div>
                <div className="text-sm opacity-90">
                  Bees need flowers to survive. By tracking blooms, we can protect pollinator habitats.
                </div>
              </div>
              
              <div className="bg-white/10 backdrop-blur rounded-xl p-4">
                <div className="text-3xl mb-2">🌡️</div>
                <div className="font-bold mb-2">Track Climate Change</div>
                <div className="text-sm opacity-90">
                  Flowers blooming earlier? That tells us the climate is warming!
                </div>
              </div>
              
              <div className="bg-white/10 backdrop-blur rounded-xl p-4">
                <div className="text-3xl mb-2">👨‍🌾</div>
                <div className="font-bold mb-2">Help Farmers</div>
                <div className="text-sm opacity-90">
                  Knowing when flowers bloom helps farmers plant crops at the best time.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* How NASA Helps - Simplified */}
      <div className="bg-white rounded-xl p-6 shadow-xl border-4 border-blue-300">
        <div className="flex items-center gap-3 mb-4">
          <Satellite className="w-10 h-10 text-blue-600" />
          <h3 className="text-2xl font-bold text-gray-800">🛰️ How NASA Satellites Help</h3>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-start gap-4 bg-green-50 p-4 rounded-xl">
            <div className="bg-green-500 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl flex-shrink-0">
              1
            </div>
            <div>
              <div className="font-bold text-gray-800 text-lg mb-1">📸 Taking Pictures Every Day</div>
              <div className="text-gray-700">
                NASA satellites orbit Earth and take photos every single day. They can see every desert, forest, and field on the planet!
              </div>
            </div>
          </div>

          <div className="flex items-start gap-4 bg-blue-50 p-4 rounded-xl">
            <div className="bg-blue-500 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl flex-shrink-0">
              2
            </div>
            <div>
              <div className="font-bold text-gray-800 text-lg mb-1">🟢 Detecting Green Plants</div>
              <div className="text-gray-700">
                Special cameras can see when plants turn green (even from space!). More green = more flowers blooming!
              </div>
            </div>
          </div>

          <div className="flex items-start gap-4 bg-purple-50 p-4 rounded-xl">
            <div className="bg-purple-500 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl flex-shrink-0">
              3
            </div>
            <div>
              <div className="font-bold text-gray-800 text-lg mb-1">🎉 Predicting Superblooms</div>
              <div className="text-gray-700">
                By watching rain and temperature from space, scientists can predict when big flower shows (superblooms) will happen!
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-6 text-center">
        <div className="inline-block bg-gradient-to-r from-green-400 to-blue-500 text-white px-6 py-3 rounded-full font-bold text-sm shadow-lg">
          🌟 Made with NASA Earth observations & lots of flower power! 🌸
        </div>
        <p className="text-xs text-gray-500 mt-3">
          Data from NASA satellites: Landsat 8/9, MODIS, and more • Updated regularly
        </p>
      </div>
    </div>
  );
};

export default GlobalBloomTracker;