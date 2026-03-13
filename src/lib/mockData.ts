// ─── Types ────────────────────────────────────────────────────────────────────

export type UserRole = 'Bartender' | 'Chef' | 'Server' | 'Manager' | 'Barista' | 'Kitchen Porter' | 'Other';

export interface LitterItems {
  plasticBottles: number;
  cans: number;
  foodPackaging: number;
  cigaretteEnds: number;
  glass: number;
  generalWaste: number;
  other: number;
}

export interface Run {
  id: string;
  userId: string;
  date: string;
  startTime: string;
  routeName: string;
  distanceKm: number;
  durationMins: number;
  pace: string;
  littered: boolean;
  litterItems: LitterItems;
  bagsCollected: number;
  estimatedWeightKg: number;
  photos: string[];
  source: 'strava' | 'manual';
  caption?: string;
  likes: number;
  liked: boolean;
}

export interface GroupRun {
  id: string;
  title: string;
  organiserId: string;
  date: string;
  time: string;
  meetingPoint: string;
  city: string;
  plannedDistanceKm: number;
  pace: string;
  spotsTotal: number;
  spotsRemaining: number;
  joined: boolean;
  description: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedDate?: string;
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  employer: string;
  city: string;
  avatarColor: string;
  bio?: string;
  joinedDate: string;
  stats: {
    totalRuns: number;
    totalKm: number;
    totalLitterItems: number;
    totalBags: number;
    totalWeightKg: number;
    longestRun: number;
  };
  weeklyStats: {
    distanceKm: number;
    bagsCollected: number;
    runsCompleted: number;
  };
  stravaConnected: boolean;
  badges: string[];
  following: number;
  followers: number;
  isFollowing: boolean;
  streak: number;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function totalLitter(items: LitterItems): number {
  return items.plasticBottles + items.cans + items.foodPackaging +
    items.cigaretteEnds + items.glass + items.generalWaste + items.other;
}

export function litterWeight(items: LitterItems): number {
  const weights = { plasticBottles: 0.025, cans: 0.015, foodPackaging: 0.03, cigaretteEnds: 0.001, glass: 0.2, generalWaste: 0.05, other: 0.03 };
  return Math.round(
    (items.plasticBottles * weights.plasticBottles + items.cans * weights.cans +
     items.foodPackaging * weights.foodPackaging + items.cigaretteEnds * weights.cigaretteEnds +
     items.glass * weights.glass + items.generalWaste * weights.generalWaste + items.other * weights.other) * 10
  ) / 10;
}

function pace(distKm: number, durMins: number): string {
  const secsPerKm = (durMins * 60) / distKm;
  const m = Math.floor(secsPerKm / 60);
  const s = Math.round(secsPerKm % 60);
  return `${m}:${s.toString().padStart(2, '0')} /km`;
}

// ─── Jamie's 30 Runs ──────────────────────────────────────────────────────────

export const jamieRuns: Run[] = [
  {
    id: 'r1', userId: 'user-1', date: '2026-03-12', startTime: '07:15', routeName: 'Clifton Village Loop',
    distanceKm: 8.3, durationMins: 47, pace: pace(8.3, 47), littered: true,
    litterItems: { plasticBottles: 6, cans: 4, foodPackaging: 8, cigaretteEnds: 23, glass: 0, generalWaste: 3, other: 2 },
    bagsCollected: 1, estimatedWeightKg: 0.9, photos: ['#4ade80', '#86efac'],
    source: 'strava', caption: "Cracking morning around Clifton. Couldn't believe the state of the bushes near the suspension bridge. Got a solid bag full 💚", likes: 14, liked: false,
  },
  {
    id: 'r2', userId: 'user-1', date: '2026-03-10', startTime: '06:45', routeName: 'Harbourside & Bedminster',
    distanceKm: 5.1, durationMins: 29, pace: pace(5.1, 29), littered: true,
    litterItems: { plasticBottles: 3, cans: 2, foodPackaging: 12, cigaretteEnds: 31, glass: 1, generalWaste: 2, other: 0 },
    bagsCollected: 1, estimatedWeightKg: 0.7, photos: [],
    source: 'strava', caption: 'Harbour looked beautiful this morning. Less so the takeaway boxes…', likes: 8, liked: true,
  },
  {
    id: 'r3', userId: 'user-1', date: '2026-03-08', startTime: '08:00', routeName: 'Brandon Hill Climb',
    distanceKm: 4.2, durationMins: 25, pace: pace(4.2, 25), littered: true,
    litterItems: { plasticBottles: 2, cans: 5, foodPackaging: 4, cigaretteEnds: 18, glass: 0, generalWaste: 1, other: 1 },
    bagsCollected: 1, estimatedWeightKg: 0.5, photos: ['#22c55e'],
    source: 'manual', likes: 5, liked: false,
  },
  {
    id: 'r4', userId: 'user-1', date: '2026-03-06', startTime: '06:30', routeName: 'Portway Trail',
    distanceKm: 12.7, durationMins: 73, pace: pace(12.7, 73), littered: true,
    litterItems: { plasticBottles: 11, cans: 7, foodPackaging: 15, cigaretteEnds: 44, glass: 2, generalWaste: 8, other: 3 },
    bagsCollected: 2, estimatedWeightKg: 2.1, photos: ['#16a34a', '#4ade80', '#86efac'],
    source: 'strava', caption: 'Portway was filthy this morning — took 2 full bags. Worth it for the views though 🌳', likes: 22, liked: false,
  },
  {
    id: 'r5', userId: 'user-1', date: '2026-03-04', startTime: '07:00', routeName: 'Clifton Down',
    distanceKm: 6.8, durationMins: 39, pace: pace(6.8, 39), littered: true,
    litterItems: { plasticBottles: 4, cans: 3, foodPackaging: 6, cigaretteEnds: 15, glass: 0, generalWaste: 2, other: 0 },
    bagsCollected: 1, estimatedWeightKg: 0.6, photos: [],
    source: 'strava', likes: 7, liked: false,
  },
  {
    id: 'r6', userId: 'user-1', date: '2026-03-02', startTime: '08:30', routeName: 'Ashton Court Long Loop',
    distanceKm: 15.3, durationMins: 89, pace: pace(15.3, 89), littered: true,
    litterItems: { plasticBottles: 14, cans: 9, foodPackaging: 18, cigaretteEnds: 52, glass: 3, generalWaste: 9, other: 4 },
    bagsCollected: 3, estimatedWeightKg: 2.8, photos: ['#15803d', '#4ade80'],
    source: 'strava', caption: 'Long one today. Three bags and a personal best distance. Hospo legs are built different 💪', likes: 31, liked: true,
  },
  {
    id: 'r7', userId: 'user-1', date: '2026-03-01', startTime: '07:30', routeName: 'Redland Green Sprint',
    distanceKm: 3.5, durationMins: 19, pace: pace(3.5, 19), littered: false,
    litterItems: { plasticBottles: 0, cans: 0, foodPackaging: 0, cigaretteEnds: 0, glass: 0, generalWaste: 0, other: 0 },
    bagsCollected: 0, estimatedWeightKg: 0, photos: [],
    source: 'manual', likes: 3, liked: false,
  },
  {
    id: 'r8', userId: 'user-1', date: '2026-02-28', startTime: '06:50', routeName: 'Clifton Gorge',
    distanceKm: 9.2, durationMins: 53, pace: pace(9.2, 53), littered: true,
    litterItems: { plasticBottles: 7, cans: 4, foodPackaging: 9, cigaretteEnds: 28, glass: 1, generalWaste: 4, other: 2 },
    bagsCollected: 1, estimatedWeightKg: 1.1, photos: [],
    source: 'strava', likes: 11, liked: false,
  },
  {
    id: 'r9', userId: 'user-1', date: '2026-02-26', startTime: '07:15', routeName: 'Temple Meads to Castle Park',
    distanceKm: 7.4, durationMins: 43, pace: pace(7.4, 43), littered: true,
    litterItems: { plasticBottles: 5, cans: 6, foodPackaging: 11, cigaretteEnds: 19, glass: 0, generalWaste: 3, other: 1 },
    bagsCollected: 1, estimatedWeightKg: 0.8, photos: ['#86efac'],
    source: 'manual', caption: 'City centre was a state on a Friday morning. 45 items in under 7km 😤', likes: 9, liked: false,
  },
  {
    id: 'r10', userId: 'user-1', date: '2026-02-24', startTime: '06:30', routeName: 'Bedminster Loop',
    distanceKm: 5.8, durationMins: 33, pace: pace(5.8, 33), littered: true,
    litterItems: { plasticBottles: 3, cans: 2, foodPackaging: 7, cigaretteEnds: 22, glass: 0, generalWaste: 2, other: 1 },
    bagsCollected: 1, estimatedWeightKg: 0.6, photos: [],
    source: 'strava', likes: 6, liked: false,
  },
  {
    id: 'r11', userId: 'user-1', date: '2026-02-22', startTime: '08:00', routeName: 'Ashton Court Trail',
    distanceKm: 18.2, durationMins: 106, pace: pace(18.2, 106), littered: true,
    litterItems: { plasticBottles: 16, cans: 11, foodPackaging: 20, cigaretteEnds: 61, glass: 4, generalWaste: 10, other: 5 },
    bagsCollected: 3, estimatedWeightKg: 3.2, photos: ['#15803d', '#16a34a', '#4ade80'],
    source: 'strava', caption: 'Sunday long run PB! 18.2km and 127 items of rubbish. This is why we do it 🌿', likes: 47, liked: true,
  },
  {
    id: 'r12', userId: 'user-1', date: '2026-02-20', startTime: '07:00', routeName: 'Harbourside Morning',
    distanceKm: 4.9, durationMins: 28, pace: pace(4.9, 28), littered: true,
    litterItems: { plasticBottles: 2, cans: 3, foodPackaging: 5, cigaretteEnds: 14, glass: 0, generalWaste: 2, other: 0 },
    bagsCollected: 1, estimatedWeightKg: 0.4, photos: [],
    source: 'strava', likes: 5, liked: false,
  },
  {
    id: 'r13', userId: 'user-1', date: '2026-02-18', startTime: '06:45', routeName: 'Clifton Suspension Bridge',
    distanceKm: 6.1, durationMins: 35, pace: pace(6.1, 35), littered: true,
    litterItems: { plasticBottles: 4, cans: 2, foodPackaging: 8, cigaretteEnds: 17, glass: 1, generalWaste: 3, other: 2 },
    bagsCollected: 1, estimatedWeightKg: 0.7, photos: [],
    source: 'manual', likes: 8, liked: false,
  },
  {
    id: 'r14', userId: 'user-1', date: '2026-02-16', startTime: '07:30', routeName: 'Leigh Woods Run',
    distanceKm: 11.4, durationMins: 66, pace: pace(11.4, 66), littered: true,
    litterItems: { plasticBottles: 9, cans: 6, foodPackaging: 12, cigaretteEnds: 38, glass: 2, generalWaste: 5, other: 2 },
    bagsCollected: 2, estimatedWeightKg: 1.7, photos: ['#4ade80', '#22c55e'],
    source: 'strava', caption: 'Leigh Woods always delivers. Beautiful trail, awful litter problem. Brought home 2 bags 🌲', likes: 19, liked: false,
  },
  {
    id: 'r15', userId: 'user-1', date: '2026-02-14', startTime: '07:00', routeName: "Valentine's Day Run",
    distanceKm: 5.0, durationMins: 28, pace: pace(5.0, 28), littered: true,
    litterItems: { plasticBottles: 3, cans: 2, foodPackaging: 6, cigaretteEnds: 11, glass: 0, generalWaste: 2, other: 1 },
    bagsCollected: 1, estimatedWeightKg: 0.5, photos: [],
    source: 'strava', caption: 'Romantic run before the Valentine shift. The city deserves better 💚', likes: 24, liked: false,
  },
  {
    id: 'r16', userId: 'user-1', date: '2026-02-11', startTime: '08:00', routeName: 'Portishead Coastal',
    distanceKm: 14.6, durationMins: 85, pace: pace(14.6, 85), littered: true,
    litterItems: { plasticBottles: 13, cans: 8, foodPackaging: 16, cigaretteEnds: 47, glass: 3, generalWaste: 7, other: 3 },
    bagsCollected: 2, estimatedWeightKg: 2.4, photos: ['#16a34a', '#86efac'],
    source: 'strava', caption: 'Coastal run with a full 2 bags. Marine plastic is the worst. Keep it off our beaches 🌊', likes: 33, liked: true,
  },
  {
    id: 'r17', userId: 'user-1', date: '2026-02-09', startTime: '07:15', routeName: 'Brandon Hill Morning',
    distanceKm: 3.8, durationMins: 22, pace: pace(3.8, 22), littered: false,
    litterItems: { plasticBottles: 0, cans: 0, foodPackaging: 0, cigaretteEnds: 0, glass: 0, generalWaste: 0, other: 0 },
    bagsCollected: 0, estimatedWeightKg: 0, photos: [],
    source: 'manual', likes: 2, liked: false,
  },
  {
    id: 'r18', userId: 'user-1', date: '2026-02-07', startTime: '06:30', routeName: 'Redcliffe & City',
    distanceKm: 7.1, durationMins: 41, pace: pace(7.1, 41), littered: true,
    litterItems: { plasticBottles: 5, cans: 4, foodPackaging: 9, cigaretteEnds: 24, glass: 0, generalWaste: 3, other: 1 },
    bagsCollected: 1, estimatedWeightKg: 0.8, photos: [],
    source: 'strava', likes: 7, liked: false,
  },
  {
    id: 'r19', userId: 'user-1', date: '2026-01-31', startTime: '07:00', routeName: 'Last Day of January',
    distanceKm: 8.8, durationMins: 50, pace: pace(8.8, 50), littered: true,
    litterItems: { plasticBottles: 6, cans: 5, foodPackaging: 10, cigaretteEnds: 27, glass: 1, generalWaste: 4, other: 2 },
    bagsCollected: 1, estimatedWeightKg: 1.0, photos: [],
    source: 'strava', likes: 10, liked: false,
  },
  {
    id: 'r20', userId: 'user-1', date: '2026-01-29', startTime: '07:30', routeName: 'Clifton Village',
    distanceKm: 5.3, durationMins: 30, pace: pace(5.3, 30), littered: true,
    litterItems: { plasticBottles: 3, cans: 2, foodPackaging: 5, cigaretteEnds: 12, glass: 0, generalWaste: 2, other: 0 },
    bagsCollected: 1, estimatedWeightKg: 0.4, photos: ['#4ade80'],
    source: 'strava', likes: 6, liked: false,
  },
  {
    id: 'r21', userId: 'user-1', date: '2026-01-27', startTime: '08:30', routeName: 'Long Trail Monday',
    distanceKm: 16.5, durationMins: 96, pace: pace(16.5, 96), littered: true,
    litterItems: { plasticBottles: 15, cans: 10, foodPackaging: 18, cigaretteEnds: 55, glass: 3, generalWaste: 8, other: 4 },
    bagsCollected: 3, estimatedWeightKg: 2.9, photos: ['#15803d', '#22c55e'],
    source: 'strava', caption: 'Day off = long run. Bloody loved it. 113 items in the bag 🎒', likes: 28, liked: false,
  },
  {
    id: 'r22', userId: 'user-1', date: '2026-01-25', startTime: '07:00', routeName: 'Harbourside Quick',
    distanceKm: 4.4, durationMins: 25, pace: pace(4.4, 25), littered: true,
    litterItems: { plasticBottles: 2, cans: 1, foodPackaging: 4, cigaretteEnds: 9, glass: 0, generalWaste: 1, other: 0 },
    bagsCollected: 1, estimatedWeightKg: 0.3, photos: [],
    source: 'manual', likes: 4, liked: false,
  },
  {
    id: 'r23', userId: 'user-1', date: '2026-01-23', startTime: '06:45', routeName: 'Bedminster & Southville',
    distanceKm: 6.9, durationMins: 40, pace: pace(6.9, 40), littered: true,
    litterItems: { plasticBottles: 5, cans: 3, foodPackaging: 8, cigaretteEnds: 21, glass: 0, generalWaste: 3, other: 1 },
    bagsCollected: 1, estimatedWeightKg: 0.7, photos: [],
    source: 'strava', likes: 8, liked: false,
  },
  {
    id: 'r24', userId: 'user-1', date: '2026-01-21', startTime: '07:15', routeName: 'Bristol to Clifton',
    distanceKm: 8.1, durationMins: 46, pace: pace(8.1, 46), littered: true,
    litterItems: { plasticBottles: 6, cans: 4, foodPackaging: 10, cigaretteEnds: 26, glass: 1, generalWaste: 4, other: 2 },
    bagsCollected: 1, estimatedWeightKg: 1.0, photos: ['#16a34a'],
    source: 'strava', likes: 12, liked: false,
  },
  {
    id: 'r25', userId: 'user-1', date: '2026-01-19', startTime: '18:00', routeName: 'Evening Jog',
    distanceKm: 3.2, durationMins: 18, pace: pace(3.2, 18), littered: false,
    litterItems: { plasticBottles: 0, cans: 0, foodPackaging: 0, cigaretteEnds: 0, glass: 0, generalWaste: 0, other: 0 },
    bagsCollected: 0, estimatedWeightKg: 0, photos: [],
    source: 'manual', likes: 2, liked: false,
  },
  {
    id: 'r26', userId: 'user-1', date: '2026-01-17', startTime: '08:00', routeName: 'Ashton Court Weekend',
    distanceKm: 13.8, durationMins: 80, pace: pace(13.8, 80), littered: true,
    litterItems: { plasticBottles: 12, cans: 7, foodPackaging: 14, cigaretteEnds: 43, glass: 2, generalWaste: 7, other: 3 },
    bagsCollected: 2, estimatedWeightKg: 2.0, photos: [],
    source: 'strava', caption: 'Ashton Court is our cathedral. Keeping it clean is our duty 🌿', likes: 21, liked: false,
  },
  {
    id: 'r27', userId: 'user-1', date: '2026-01-15', startTime: '07:00', routeName: 'City Centre Loop',
    distanceKm: 7.6, durationMins: 44, pace: pace(7.6, 44), littered: true,
    litterItems: { plasticBottles: 5, cans: 4, foodPackaging: 11, cigaretteEnds: 29, glass: 0, generalWaste: 4, other: 2 },
    bagsCollected: 1, estimatedWeightKg: 0.9, photos: ['#22c55e'],
    source: 'strava', likes: 15, liked: false,
  },
  {
    id: 'r28', userId: 'user-1', date: '2026-01-13', startTime: '06:30', routeName: 'Portway Morning',
    distanceKm: 9.4, durationMins: 55, pace: pace(9.4, 55), littered: true,
    litterItems: { plasticBottles: 8, cans: 5, foodPackaging: 11, cigaretteEnds: 32, glass: 1, generalWaste: 5, other: 2 },
    bagsCollected: 1, estimatedWeightKg: 1.2, photos: [],
    source: 'strava', likes: 9, liked: false,
  },
  {
    id: 'r29', userId: 'user-1', date: '2026-01-11', startTime: '07:30', routeName: 'Brandon Hill & Park',
    distanceKm: 5.7, durationMins: 33, pace: pace(5.7, 33), littered: true,
    litterItems: { plasticBottles: 3, cans: 2, foodPackaging: 6, cigaretteEnds: 16, glass: 0, generalWaste: 2, other: 1 },
    bagsCollected: 1, estimatedWeightKg: 0.5, photos: [],
    source: 'manual', likes: 5, liked: false,
  },
  {
    id: 'r30', userId: 'user-1', date: '2026-01-09', startTime: '08:00', routeName: 'New Year Motivation',
    distanceKm: 10.2, durationMins: 59, pace: pace(10.2, 59), littered: true,
    litterItems: { plasticBottles: 9, cans: 5, foodPackaging: 13, cigaretteEnds: 35, glass: 2, generalWaste: 5, other: 2 },
    bagsCollected: 2, estimatedWeightKg: 1.5, photos: ['#16a34a', '#4ade80'],
    source: 'strava', caption: 'New year, new habits. First run of 2026 and already doing something good. Let\'s go 🚀', likes: 38, liked: true,
  },
];

// ─── Other Users' Feed Runs ───────────────────────────────────────────────────

export const feedRuns: Run[] = [
  {
    id: 'f1', userId: 'user-2', date: '2026-03-13', startTime: '06:30', routeName: 'Northern Quarter',
    distanceKm: 6.4, durationMins: 37, pace: '5:47 /km', littered: true,
    litterItems: { plasticBottles: 5, cans: 3, foodPackaging: 9, cigaretteEnds: 31, glass: 0, generalWaste: 2, other: 1 },
    bagsCollected: 1, estimatedWeightKg: 0.8, photos: ['#84cc16'],
    source: 'strava', caption: 'Northern Quarter is gorgeous but littered. Every run counts 💪', likes: 18, liked: false,
  },
  {
    id: 'f2', userId: 'user-3', date: '2026-03-13', startTime: '07:00', routeName: 'Victoria Park to Hackney',
    distanceKm: 9.1, durationMins: 50, pace: '5:29 /km', littered: true,
    litterItems: { plasticBottles: 8, cans: 6, foodPackaging: 14, cigaretteEnds: 42, glass: 2, generalWaste: 4, other: 2 },
    bagsCollected: 2, estimatedWeightKg: 1.6, photos: ['#22c55e', '#4ade80'],
    source: 'strava', caption: 'Double bag morning in East London. Hackney Heroes! 🏅', likes: 29, liked: false,
  },
  {
    id: 'f3', userId: 'user-5', date: '2026-03-12', startTime: '06:45', routeName: 'Meadows Loop',
    distanceKm: 7.8, durationMins: 44, pace: '5:38 /km', littered: true,
    litterItems: { plasticBottles: 6, cans: 4, foodPackaging: 8, cigaretteEnds: 19, glass: 0, generalWaste: 3, other: 1 },
    bagsCollected: 1, estimatedWeightKg: 0.9, photos: [],
    source: 'strava', caption: 'The Meadows at dawn — stunning. Half a bag of cigs and plastic before 7am though 😤', likes: 16, liked: true,
  },
  {
    id: 'f4', userId: 'user-4', date: '2026-03-12', startTime: '07:30', routeName: 'Cannon Hill Park',
    distanceKm: 5.5, durationMins: 32, pace: '5:49 /km', littered: true,
    litterItems: { plasticBottles: 4, cans: 2, foodPackaging: 7, cigaretteEnds: 15, glass: 1, generalWaste: 2, other: 0 },
    bagsCollected: 1, estimatedWeightKg: 0.6, photos: ['#86efac'],
    source: 'manual', likes: 11, liked: false,
  },
  {
    id: 'f5', userId: 'user-6', date: '2026-03-12', startTime: '08:00', routeName: 'Roundhay Park',
    distanceKm: 4.3, durationMins: 26, pace: '6:03 /km', littered: true,
    litterItems: { plasticBottles: 2, cans: 3, foodPackaging: 5, cigaretteEnds: 12, glass: 0, generalWaste: 2, other: 1 },
    bagsCollected: 1, estimatedWeightKg: 0.4, photos: [],
    source: 'manual', likes: 7, liked: false,
  },
  {
    id: 'f6', userId: 'user-9', date: '2026-03-11', startTime: '06:00', routeName: 'Regent Canal',
    distanceKm: 8.7, durationMins: 48, pace: '5:31 /km', littered: true,
    litterItems: { plasticBottles: 7, cans: 5, foodPackaging: 13, cigaretteEnds: 38, glass: 1, generalWaste: 4, other: 2 },
    bagsCollected: 2, estimatedWeightKg: 1.4, photos: ['#4ade80'],
    source: 'strava', caption: 'Canal runs are the best. Canal clean-ups are necessary 🛶', likes: 23, liked: false,
  },
  {
    id: 'f7', userId: 'user-7', date: '2026-03-10', startTime: '07:15', routeName: 'Heaton Park Trail',
    distanceKm: 6.1, durationMins: 36, pace: '5:54 /km', littered: true,
    litterItems: { plasticBottles: 4, cans: 3, foodPackaging: 6, cigaretteEnds: 22, glass: 0, generalWaste: 3, other: 1 },
    bagsCollected: 1, estimatedWeightKg: 0.7, photos: [],
    source: 'strava', likes: 9, liked: true,
  },
];

// ─── All Users ─────────────────────────────────────────────────────────────────

export const allUsers: User[] = [
  {
    id: 'user-1', name: 'Jamie Chen', role: 'Bartender', employer: 'The Anchor', city: 'Bristol',
    avatarColor: '#1B4332', bio: 'Bartender by night, rubbish runner by morning. Keeping Bristol green one bag at a time 🌿',
    joinedDate: '2025-01-15',
    stats: { totalRuns: 45, totalKm: 847, totalLitterItems: 1203, totalBags: 89, totalWeightKg: 71.2, longestRun: 18.2 },
    weeklyStats: { distanceKm: 24.1, bagsCollected: 4, runsCompleted: 4 },
    stravaConnected: true, badges: ['badge-1', 'badge-2', 'badge-3', 'badge-4', 'badge-7'],
    following: 8, followers: 24, isFollowing: false, streak: 5,
  },
  {
    id: 'user-2', name: 'Priya Sharma', role: 'Chef', employer: 'The Crown & Anchor', city: 'Manchester',
    avatarColor: '#7c3aed', bio: 'Head chef and passionate about sustainability. Food waste fighter ♻️',
    joinedDate: '2025-02-20',
    stats: { totalRuns: 38, totalKm: 712, totalLitterItems: 1089, totalBags: 76, totalWeightKg: 64.5, longestRun: 21.1 },
    weeklyStats: { distanceKm: 28.4, bagsCollected: 5, runsCompleted: 4 },
    stravaConnected: true, badges: ['badge-1', 'badge-2', 'badge-3', 'badge-5'],
    following: 11, followers: 31, isFollowing: true, streak: 7,
  },
  {
    id: 'user-3', name: 'Tom Williams', role: 'Server', employer: 'Hawksmoor', city: 'London',
    avatarColor: '#b45309', bio: 'Front of house, front of pack. London needs cleaner streets 🏃',
    joinedDate: '2025-01-28',
    stats: { totalRuns: 52, totalKm: 934, totalLitterItems: 1387, totalBags: 102, totalWeightKg: 82.1, longestRun: 24.5 },
    weeklyStats: { distanceKm: 32.1, bagsCollected: 6, runsCompleted: 5 },
    stravaConnected: true, badges: ['badge-1', 'badge-2', 'badge-3', 'badge-4', 'badge-5', 'badge-8'],
    following: 14, followers: 43, isFollowing: true, streak: 12,
  },
  {
    id: 'user-4', name: 'Sophie Davis', role: 'Manager', employer: 'Tattu', city: 'Birmingham',
    avatarColor: '#be185d', bio: 'GM at Tattu. Believe the hospitality industry should lead the way on sustainability 🌱',
    joinedDate: '2025-03-10',
    stats: { totalRuns: 31, totalKm: 589, totalLitterItems: 784, totalBags: 58, totalWeightKg: 46.2, longestRun: 16.3 },
    weeklyStats: { distanceKm: 21.3, bagsCollected: 3, runsCompleted: 3 },
    stravaConnected: false, badges: ['badge-1', 'badge-2', 'badge-3'],
    following: 7, followers: 18, isFollowing: true, streak: 3,
  },
  {
    id: 'user-5', name: 'Marcus Reid', role: 'Barista', employer: 'Artisan Roast', city: 'Edinburgh',
    avatarColor: '#0369a1', bio: 'Coffee obsessed. Litter opposed. Edinburgh\'s hills are free, let\'s keep them clean ⛰️',
    joinedDate: '2025-02-05',
    stats: { totalRuns: 34, totalKm: 671, totalLitterItems: 934, totalBags: 69, totalWeightKg: 55.4, longestRun: 19.7 },
    weeklyStats: { distanceKm: 25.8, bagsCollected: 4, runsCompleted: 4 },
    stravaConnected: true, badges: ['badge-1', 'badge-2', 'badge-4', 'badge-6'],
    following: 9, followers: 27, isFollowing: true, streak: 9,
  },
  {
    id: 'user-6', name: 'Chloe Thompson', role: 'Kitchen Porter', employer: 'The Botanist', city: 'Leeds',
    avatarColor: '#065f46', bio: 'KP life. Hard work in the kitchen, hard work on the streets 💚',
    joinedDate: '2025-04-12',
    stats: { totalRuns: 22, totalKm: 398, totalLitterItems: 542, totalBags: 39, totalWeightKg: 31.8, longestRun: 13.2 },
    weeklyStats: { distanceKm: 14.2, bagsCollected: 2, runsCompleted: 3 },
    stravaConnected: false, badges: ['badge-1', 'badge-2'],
    following: 5, followers: 11, isFollowing: true, streak: 2,
  },
  {
    id: 'user-7', name: 'Jake Morrison', role: 'Bartender', employer: 'Revolution', city: 'Manchester',
    avatarColor: '#7f1d1d', bio: 'Shaking cocktails and collecting cans since 2025 🍸',
    joinedDate: '2025-05-01',
    stats: { totalRuns: 28, totalKm: 487, totalLitterItems: 631, totalBags: 46, totalWeightKg: 37.2, longestRun: 15.6 },
    weeklyStats: { distanceKm: 18.7, bagsCollected: 3, runsCompleted: 3 },
    stravaConnected: true, badges: ['badge-1', 'badge-2'],
    following: 6, followers: 15, isFollowing: true, streak: 4,
  },
  {
    id: 'user-8', name: 'Emma Watson', role: 'Server', employer: 'Sketch', city: 'London',
    avatarColor: '#6d28d9', bio: 'Making Mayfair prettier one run at a time ✨',
    joinedDate: '2025-03-22',
    stats: { totalRuns: 29, totalKm: 523, totalLitterItems: 698, totalBags: 51, totalWeightKg: 41.1, longestRun: 17.8 },
    weeklyStats: { distanceKm: 22.4, bagsCollected: 3, runsCompleted: 3 },
    stravaConnected: true, badges: ['badge-1', 'badge-2', 'badge-3'],
    following: 8, followers: 19, isFollowing: false, streak: 5,
  },
  {
    id: 'user-9', name: 'Ravi Patel', role: 'Chef', employer: 'Dishoom', city: 'London',
    avatarColor: '#d97706', bio: 'Head chef at Dishoom. Feeding people, cleaning streets 🍛',
    joinedDate: '2025-02-14',
    stats: { totalRuns: 33, totalKm: 601, totalLitterItems: 823, totalBags: 61, totalWeightKg: 48.7, longestRun: 20.1 },
    weeklyStats: { distanceKm: 24.6, bagsCollected: 4, runsCompleted: 4 },
    stravaConnected: false, badges: ['badge-1', 'badge-2', 'badge-4'],
    following: 10, followers: 22, isFollowing: true, streak: 6,
  },
  {
    id: 'user-10', name: 'Lucy Henderson', role: 'Manager', employer: 'Dirty Martini', city: 'Bristol',
    avatarColor: '#9d174d', bio: 'Bristol born, Bristol proud. Running for a cleaner city 🦊',
    joinedDate: '2025-03-05',
    stats: { totalRuns: 24, totalKm: 432, totalLitterItems: 589, totalBags: 43, totalWeightKg: 34.5, longestRun: 14.9 },
    weeklyStats: { distanceKm: 16.1, bagsCollected: 2, runsCompleted: 2 },
    stravaConnected: false, badges: ['badge-1', 'badge-2'],
    following: 6, followers: 13, isFollowing: false, streak: 1,
  },
  {
    id: 'user-11', name: 'Callum MacLeod', role: 'Barista', employer: 'Cairngorm Coffee', city: 'Edinburgh',
    avatarColor: '#1e40af', bio: 'Highland runner. Low-waste lifestyle advocate ☕',
    joinedDate: '2025-04-18',
    stats: { totalRuns: 19, totalKm: 341, totalLitterItems: 487, totalBags: 35, totalWeightKg: 28.9, longestRun: 12.4 },
    weeklyStats: { distanceKm: 13.4, bagsCollected: 2, runsCompleted: 2 },
    stravaConnected: true, badges: ['badge-1', 'badge-2'],
    following: 5, followers: 9, isFollowing: false, streak: 3,
  },
  {
    id: 'user-12', name: 'Natasha Brown', role: 'Other', employer: 'Ping Pong', city: 'Birmingham',
    avatarColor: '#92400e', bio: 'Events coordinator. Every event I help organise leaves a greener footprint 🌍',
    joinedDate: '2025-06-10',
    stats: { totalRuns: 15, totalKm: 264, totalLitterItems: 342, totalBags: 25, totalWeightKg: 20.2, longestRun: 11.1 },
    weeklyStats: { distanceKm: 10.3, bagsCollected: 1, runsCompleted: 2 },
    stravaConnected: false, badges: ['badge-1'],
    following: 3, followers: 6, isFollowing: false, streak: 0,
  },
];

export const currentUser = allUsers[0];

// ─── Group Runs ───────────────────────────────────────────────────────────────

export const groupRuns: GroupRun[] = [
  {
    id: 'gr1', title: 'Clifton Dawn Cleanup', organiserId: 'user-10',
    date: '2026-03-15', time: '07:00', meetingPoint: 'Clifton Suspension Bridge', city: 'Bristol',
    plannedDistanceKm: 8.0, pace: 'Easy 5:45–6:30 /km', spotsTotal: 12, spotsRemaining: 4, joined: true,
    description: 'Join us for an early morning cleanup run around Clifton village. Bags provided! Coffee at Boston Tea Party afterwards ☕',
  },
  {
    id: 'gr2', title: 'Northern Quarter Nightshift Run', organiserId: 'user-2',
    date: '2026-03-18', time: '06:30', meetingPoint: 'Stevenson Square', city: 'Manchester',
    plannedDistanceKm: 6.5, pace: 'Moderate 5:15–5:45 /km', spotsTotal: 10, spotsRemaining: 7, joined: false,
    description: 'Pre-work cleanup through the Northern Quarter. Perfect for the early hospo shift crew. Bags, gloves and good vibes provided 🎉',
  },
  {
    id: 'gr3', title: 'Portway Trail Litter Blitz', organiserId: 'user-1',
    date: '2026-03-22', time: '08:00', meetingPoint: 'Sea Mills Station', city: 'Bristol',
    plannedDistanceKm: 12.0, pace: 'Easy 5:50–6:30 /km', spotsTotal: 15, spotsRemaining: 9, joined: false,
    description: 'The Portway is a stunning trail that deserves to be clean. Long run with serious litter impact. Bring a water bottle and we\'ll provide the bags 🌿',
  },
  {
    id: 'gr4', title: 'Arthur\'s Seat Summit Clean', organiserId: 'user-5',
    date: '2026-03-25', time: '07:30', meetingPoint: 'Holyrood Palace Car Park', city: 'Edinburgh',
    plannedDistanceKm: 9.0, pace: 'Hilly 6:00–7:00 /km', spotsTotal: 8, spotsRemaining: 3, joined: false,
    description: 'Iconic Edinburgh route. We\'ll clean on the way up and enjoy the views on the way down. Proper Scottish adventure 🏴󠁧󠁢󠁳󠁣󠁴󠁿',
  },
  {
    id: 'gr5', title: 'Hackney Wick Canal Run', organiserId: 'user-3',
    date: '2026-03-29', time: '07:00', meetingPoint: 'Hackney Wick Overground', city: 'London',
    plannedDistanceKm: 10.0, pace: 'Moderate 5:20–5:50 /km', spotsTotal: 20, spotsRemaining: 13, joined: false,
    description: 'Canalside cleanup in East London. One of the best urban running routes in the city — let\'s keep it that way 🛶',
  },
];

// ─── Badges ───────────────────────────────────────────────────────────────────

export const allBadges: Badge[] = [
  { id: 'badge-1', name: 'First Run', description: 'Logged your very first Rubbish Run', icon: '🏃', unlocked: true, unlockedDate: '2025-01-20' },
  { id: 'badge-2', name: '5-Run Club', description: 'Completed 5 litter-picking runs', icon: '⭐', unlocked: true, unlockedDate: '2025-02-08' },
  { id: 'badge-3', name: 'Marathon Month', description: '100km in a single calendar month', icon: '🏅', unlocked: true, unlockedDate: '2025-04-30' },
  { id: 'badge-4', name: 'Clean Streets Hero', description: 'Collected 100 litter items total', icon: '🦸', unlocked: true, unlockedDate: '2025-03-15' },
  { id: 'badge-5', name: 'Bag Lady / Lad', description: 'Filled 50 rubbish bags on your runs', icon: '🎒', unlocked: false },
  { id: 'badge-6', name: 'Streak Master', description: 'Ran 7 days in a row', icon: '🔥', unlocked: false },
  { id: 'badge-7', name: 'Community Starter', description: 'Organised your first group run', icon: '📍', unlocked: true, unlockedDate: '2025-05-12' },
  { id: 'badge-8', name: 'Social Butterfly', description: 'Followed by 10 or more runners', icon: '🦋', unlocked: false },
  { id: 'badge-9', name: 'Hospo Legend', description: 'One full year active on Rubbish Runners', icon: '👑', unlocked: false },
];

// ─── Leaderboard Data ─────────────────────────────────────────────────────────

export const leaderboardData = {
  weekly: {
    distance: [
      { userId: 'user-3', value: 32.1 }, { userId: 'user-2', value: 28.4 },
      { userId: 'user-1', value: 24.1 }, { userId: 'user-9', value: 24.6 },
      { userId: 'user-8', value: 22.4 }, { userId: 'user-4', value: 21.3 },
      { userId: 'user-5', value: 25.8 }, { userId: 'user-7', value: 18.7 },
      { userId: 'user-10', value: 16.1 }, { userId: 'user-6', value: 14.2 },
      { userId: 'user-11', value: 13.4 }, { userId: 'user-12', value: 10.3 },
    ],
    litter: [
      { userId: 'user-3', value: 312 }, { userId: 'user-2', value: 289 },
      { userId: 'user-5', value: 241 }, { userId: 'user-1', value: 238 },
      { userId: 'user-9', value: 214 }, { userId: 'user-8', value: 187 },
      { userId: 'user-4', value: 163 }, { userId: 'user-7', value: 142 },
      { userId: 'user-10', value: 128 }, { userId: 'user-11', value: 109 },
      { userId: 'user-6', value: 87 }, { userId: 'user-12', value: 64 },
    ],
    runs: [
      { userId: 'user-3', value: 5 }, { userId: 'user-2', value: 4 },
      { userId: 'user-1', value: 4 }, { userId: 'user-5', value: 4 },
      { userId: 'user-9', value: 4 }, { userId: 'user-8', value: 3 },
      { userId: 'user-4', value: 3 }, { userId: 'user-7', value: 3 },
      { userId: 'user-6', value: 3 }, { userId: 'user-10', value: 2 },
      { userId: 'user-11', value: 2 }, { userId: 'user-12', value: 2 },
    ],
    combo: [
      { userId: 'user-3', value: 9840 }, { userId: 'user-2', value: 8920 },
      { userId: 'user-5', value: 8340 }, { userId: 'user-1', value: 8120 },
      { userId: 'user-9', value: 7680 }, { userId: 'user-8', value: 6920 },
      { userId: 'user-4', value: 6340 }, { userId: 'user-7', value: 5780 },
      { userId: 'user-10', value: 5120 }, { userId: 'user-6', value: 4340 },
      { userId: 'user-11', value: 3780 }, { userId: 'user-12', value: 3120 },
    ],
  },
};

// ─── Challenges ────────────────────────────────────────────────────────────────

export const activeChallenges = [
  {
    id: 'ch1', title: 'March Plastic Purge', description: 'Collect 50 plastic bottles and cans this month.',
    icon: '🧴', endDate: '2026-03-31', personalProgress: 31, personalTarget: 50,
    communityTotal: 4821, communityTarget: 10000, unit: 'items',
  },
  {
    id: 'ch2', title: '100km Club – March', description: 'Run 100km this month while collecting litter.',
    icon: '🏃', endDate: '2026-03-31', personalProgress: 52.8, personalTarget: 100,
    communityTotal: 7234, communityTarget: 15000, unit: 'km',
  },
];

export const pastChallenges = [
  { id: 'pc1', title: 'February Bag Brigade', description: 'Collect 10 full bags in February.', icon: '🎒', completed: true, personalResult: '14 bags' },
  { id: 'pc2', title: 'January Jump-Start', description: '5 runs in your first month.', icon: '⚡', completed: true, personalResult: '8 runs' },
  { id: 'pc3', title: 'Plastic-Free Christmas', description: 'Collect 100 plastic items in December.', icon: '🎄', completed: false, personalResult: '67 items' },
];
