'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Run, GroupRun, allUsers, jamieRuns, feedRuns, groupRuns, totalLitter } from '@/lib/mockData';

interface AppContextType {
  currentUser: User;
  users: User[];
  myRuns: Run[];
  feedRuns: Run[];
  groupRuns: GroupRun[];
  isDarkMode: boolean;
  isLoggedIn: boolean;
  isLogOpen: boolean;
  toast: string | null;
  setIsLogOpen: (v: boolean) => void;
  addRun: (run: Run) => void;
  toggleLike: (runId: string) => void;
  toggleFollow: (userId: string) => void;
  joinGroupRun: (id: string) => void;
  toggleDarkMode: () => void;
  login: () => void;
  logout: () => void;
  showToast: (msg: string) => void;
  updateProfile: (updates: Partial<User>) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User>(allUsers[0]);
  const [users, setUsers] = useState<User[]>(allUsers);
  const [myRuns, setMyRuns] = useState<Run[]>(jamieRuns);
  const [feed, setFeed] = useState<Run[]>(feedRuns);
  const [gRuns, setGRuns] = useState<GroupRun[]>(groupRuns);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLogOpen, setIsLogOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Load persisted state
  useEffect(() => {
    const loggedIn = localStorage.getItem('rr_loggedIn') === 'true';
    const dark = localStorage.getItem('rr_dark') === 'true';
    setIsLoggedIn(loggedIn);
    setIsDarkMode(dark);
    if (dark) document.documentElement.setAttribute('data-theme', 'dark');
  }, []);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  }

  function addRun(run: Run) {
    setMyRuns(prev => [run, ...prev]);
    setCurrentUser(prev => ({
      ...prev,
      stats: {
        ...prev.stats,
        totalRuns: prev.stats.totalRuns + 1,
        totalKm: Math.round((prev.stats.totalKm + run.distanceKm) * 10) / 10,
        totalLitterItems: prev.stats.totalLitterItems + totalLitter(run.litterItems),
        totalBags: prev.stats.totalBags + run.bagsCollected,
        totalWeightKg: Math.round((prev.stats.totalWeightKg + run.estimatedWeightKg) * 10) / 10,
        longestRun: Math.max(prev.stats.longestRun, run.distanceKm),
      },
      weeklyStats: {
        distanceKm: Math.round((prev.weeklyStats.distanceKm + run.distanceKm) * 10) / 10,
        bagsCollected: prev.weeklyStats.bagsCollected + run.bagsCollected,
        runsCompleted: prev.weeklyStats.runsCompleted + 1,
      },
    }));
  }

  function toggleLike(runId: string) {
    const toggle = (runs: Run[]) =>
      runs.map(r => r.id === runId ? { ...r, liked: !r.liked, likes: r.liked ? r.likes - 1 : r.likes + 1 } : r);
    setMyRuns(toggle);
    setFeed(toggle);
  }

  function toggleFollow(userId: string) {
    setUsers(prev => prev.map(u =>
      u.id === userId ? { ...u, isFollowing: !u.isFollowing, followers: u.isFollowing ? u.followers - 1 : u.followers + 1 } : u
    ));
  }

  function joinGroupRun(id: string) {
    setGRuns(prev => prev.map(g =>
      g.id === id ? { ...g, joined: !g.joined, spotsRemaining: g.joined ? g.spotsRemaining + 1 : g.spotsRemaining - 1 } : g
    ));
  }

  function toggleDarkMode() {
    setIsDarkMode(prev => {
      const next = !prev;
      localStorage.setItem('rr_dark', String(next));
      document.documentElement.setAttribute('data-theme', next ? 'dark' : '');
      return next;
    });
  }

  function login() {
    setIsLoggedIn(true);
    localStorage.setItem('rr_loggedIn', 'true');
  }

  function logout() {
    setIsLoggedIn(false);
    localStorage.removeItem('rr_loggedIn');
  }

  function updateProfile(updates: Partial<User>) {
    setCurrentUser(prev => ({ ...prev, ...updates }));
  }

  return (
    <AppContext.Provider value={{
      currentUser, users, myRuns, feedRuns: feed, groupRuns: gRuns,
      isDarkMode, isLoggedIn, isLogOpen, toast,
      setIsLogOpen, addRun, toggleLike, toggleFollow, joinGroupRun,
      toggleDarkMode, login, logout, showToast, updateProfile,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
