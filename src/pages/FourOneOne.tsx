import React, { useEffect, useState, useCallback } from 'react';
import { yearCurrentMonthIndex } from '@/hooks/useSelectedYear';
import { useRef } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useViewAsAgent } from '@/hooks/useViewAsAgent';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CollapsibleMetricSection, summarise } from '@/components/CollapsibleMetricSection';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import FubWeeklySyncStatus from '@/components/FubWeeklySyncStatus';
import { FubWeekBlock } from '@/components/FubWeeklyKpis';

import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ChevronLeft, ChevronRight, Save, Target, Trophy, TrendingUp, FileText, ArrowRight, Plus, Trash2, CalendarDays, Copy, Check, Mic } from 'lucide-react';
import { PracticeTab } from '@/components/PracticeTab';

import { useToast } from '@/hooks/use-toast';
import { format, startOfWeek, addWeeks, subWeeks } from 'date-fns';
import { FUBContactTypeahead } from '@/components/FUBContactTypeahead';
import { formatCurrency } from '@/lib/utils';
import { useHasFUB } from '@/hooks/useHasFUB';

interface Weekly411 {
  id?: string;
  week_start_date: string;
  calls_goal: number;
  calls_actual: number;
  appointments_goal: number;
  appointments_actual: number;
  listings_goal: number;
  listings_actual: number;
  contracts_goal: number;
  contracts_actual: number;
  /** Conversations the agent actually had, anywhere — entered by hand. */
  contacts_made: number;
  contacts_goal: number;
  dials: number;
  doors_knocked: number;
  appointments_set: number;
  appointments_held: number;
  pipeline_additions: number;
  contracts_signed: number;
  firm_deals: number;
  database_size: number;
  priority_1: string;
  priority_1_completed: boolean;
  priority_2: string;
  priority_2_completed: boolean;
  priority_3: string;
  priority_3_completed: boolean;
  priority_4: string;
  priority_4_completed: boolean;
  personal_priority_1: string;
  personal_priority_1_completed: boolean;
  personal_priority_2: string;
  personal_priority_2_completed: boolean;
  personal_priority_3: string;
  personal_priority_3_completed: boolean;
  wins: string;
  challenges: string;
  next_steps: string;
  notes: string;
  // Written by the weekly Follow Up Boss automation (read-only in the app)
  leads_received?: number | null;
  connects?: number | null;
  conversations?: number | null;
  texts_sent?: number | null;
  talk_time_minutes?: number | null;
  speed_to_first_touch_minutes?: number | null;
  contacts_held?: number | null;
  contacts_unstaged?: number | null;
  contacts_per_live_deal?: number | null;
  fub_synced_at?: string | null;
  new_leads?: number | null;
  leads_claimed_from_pond?: number | null;
  calls_total?: number | null;
  calls_outbound?: number | null;
  calls_connected?: number | null;
  talk_time_seconds?: number | null;
  texts_received?: number | null;
  deals_active?: number | null;
  deals_created?: number | null;
  fub_sync_status?: string | null;
  fub_sync_error?: string | null;
}

/**
 * Columns owned by the weekly Follow Up Boss automation. The page never writes these,
 * so an agent save can't overwrite measured numbers. Historical values stay untouched.
 */
const AUTOMATION_OWNED_FIELDS = [
  'leads_received',
  'dials',
  'connects',
  'conversations',
  'texts_sent',
  'appointments_set',
  'appointments_held',
  'talk_time_minutes',
  'speed_to_first_touch_minutes',
  'contacts_held',
  'contacts_unstaged',
  'contacts_per_live_deal',
  
  'database_size',
  'fub_synced_at',
  'new_leads',
  'leads_claimed_from_pond',
  'calls_total',
  'calls_outbound',
  'calls_connected',
  'talk_time_seconds',
  'texts_received',
  'deals_active',
  'deals_created',
  'fub_sync_status',
  'fub_sync_error',
  'calls_actual',
  'appointments_actual',
  'fub_conversations', 'fub_pipeline_adds', 'fub_agreements', 'fub_pending', 'fub_closed',
  'fub_closed_units', 'fub_gci', 'fub_speed_to_lead_minutes', 'fub_emails_sent',
  'fub_appointments_set', 'fub_appointments_held', 'fub_raw', 'fub_user_id',
] as const;

function buildAgentPayload(data: Weekly411): Record<string, unknown> {
  const out: Record<string, unknown> = { ...data };
  for (const key of AUTOMATION_OWNED_FIELDS) delete out[key];
  return out;
}

interface AppointmentRecord {
  id?: string;
  fub_contact_id: number | null;
  contact_name: string;
  appointment_date: string;
  appointment_type: string;
  outcome: string;
  notes: string;
}

interface ProductionGoals {
  id?: string;
  year: number;
  annual_units_goal: number;
  annual_gci_goal: number;
  annual_volume_goal: number;
  annual_focus: string;
  monthly_goals: { 
    month: number; 
    focus: string; 
    target: string;
    line_3?: string;
    line_4?: string;
    line_5?: string;
    line_6?: string;
    line_7?: string;
    personal_focus?: string;
    personal_target?: string;
    personal_line_3?: string;
    personal_line_4?: string;
    personal_line_5?: string;
    personal_line_6?: string;
    personal_line_7?: string;
  }[];
}

interface SyncedGoals {
  deals_goal: number;
  gci_goal: number;
  monthly_deals: number[];
  monthly_gci: number[];
  fallout_rate: number;
  pipeline_by_month: number[];
}

const emptyWeekly: Weekly411 = {
  week_start_date: '',
  calls_goal: 50,
  calls_actual: 0,
  appointments_goal: 10,
  appointments_actual: 0,
  listings_goal: 2,
  listings_actual: 0,
  contracts_goal: 2,
  contracts_actual: 0,
  contacts_made: 0,
  contacts_goal: 0,
  dials: 0,
  doors_knocked: 0,
  appointments_set: 0,
  appointments_held: 0,
  pipeline_additions: 0,
  contracts_signed: 0,
  firm_deals: 0,
  database_size: 0,
  priority_1: '',
  priority_1_completed: false,
  priority_2: '',
  priority_2_completed: false,
  priority_3: '',
  priority_3_completed: false,
  priority_4: '',
  priority_4_completed: false,
  personal_priority_1: '',
  personal_priority_1_completed: false,
  personal_priority_2: '',
  personal_priority_2_completed: false,
  personal_priority_3: '',
  personal_priority_3_completed: false,
  wins: '',
  challenges: '',
  next_steps: '',
  notes: '',
};

const FourOneOne = () => {
  const { user } = useAuth();
  const { isViewingAsAgent, effectiveUserId } = useViewAsAgent();
  const queryUserId = effectiveUserId || user?.id;
  const isReadOnly = isViewingAsAgent;
  const { toast } = useToast();
  const { hasFUB } = useHasFUB();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [autoSaving, setAutoSaving] = useState(false);
  const [lastAutoSavedAt, setLastAutoSavedAt] = useState<Date | null>(null);
  const lastSavedSnapshotRef = useRef<string>('');
  const autoSaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [currentWeek, setCurrentWeek] = useState(startOfWeek(new Date(), { weekStartsOn: 1 }));
  // 4-1-1 goals follow the year of the week on screen (its Monday), never the header year dropdown.
  const weekYear = currentWeek.getFullYear();
  const [weeklyData, setWeeklyData] = useState<Weekly411>({ ...emptyWeekly });
  const [appointmentRecords, setAppointmentRecords] = useState<AppointmentRecord[]>([]);
  const [coachingNote, setCoachingNote] = useState<string | null>(null);
  const [noteCopied, setNoteCopied] = useState(false);
  const [showAppointmentDialog, setShowAppointmentDialog] = useState(false);
  const [newAppointment, setNewAppointment] = useState<AppointmentRecord>({
    fub_contact_id: null,
    contact_name: '',
    appointment_date: format(new Date(), 'yyyy-MM-dd'),
    appointment_type: 'buyer',
    outcome: '',
    notes: '',
  });
  const [annualGoals, setAnnualGoals] = useState<ProductionGoals>({
    year: weekYear,
    annual_units_goal: 24,
    annual_gci_goal: 150000,
    annual_volume_goal: 5000000,
    annual_focus: '',
    monthly_goals: [],
  });
  const [syncedGoals, setSyncedGoals] = useState<SyncedGoals>({
    deals_goal: 0,
    gci_goal: 0,
    monthly_deals: Array(12).fill(0),
    monthly_gci: Array(12).fill(0),
    fallout_rate: 50,
    pipeline_by_month: Array(12).fill(0),
  });

  const currentMonth = yearCurrentMonthIndex(weekYear);
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const weekMonth = currentWeek.getMonth();

  const fetchAppointmentRecords = useCallback(async () => {
    if (!queryUserId) return;
    const weekStart = format(currentWeek, 'yyyy-MM-dd');
    const { data } = await supabase
      .from('appointment_records')
      .select('*')
      .eq('user_id', queryUserId)
      .eq('week_start_date', weekStart)
      .order('appointment_date', { ascending: true });
    
    setAppointmentRecords((data || []).map(d => ({
      id: d.id,
      fub_contact_id: d.fub_contact_id,
      contact_name: d.contact_name,
      appointment_date: d.appointment_date,
      appointment_type: d.appointment_type,
      outcome: d.outcome || '',
      notes: d.notes || '',
    })));
  }, [user, currentWeek]);

  const fetchWeeklyData = async () => {
    if (!queryUserId) return;
    const weekStart = format(currentWeek, 'yyyy-MM-dd');
    
    const { data } = await supabase
      .from('weekly_411')
      .select('*')
      .eq('user_id', queryUserId)
      .eq('week_start_date', weekStart)
      .maybeSingle();

    if (data) {
      setWeeklyData(data as unknown as Weekly411);
      lastSavedSnapshotRef.current = JSON.stringify(data);
    } else {
      // Auto-populate weekly goals from Goals page monthly breakdown
      const weeksInMonth = 4;
      const monthlyDeals = syncedGoals.monthly_deals[currentWeek.getMonth()] || 0;
      const weeklyDealsTarget = Math.ceil(monthlyDeals / weeksInMonth);
      const fresh = { 
        ...emptyWeekly, 
        week_start_date: weekStart,
        calls_goal: syncedGoals.deals_goal > 0 ? Math.ceil((monthlyDeals * 10) / weeksInMonth) : 50,
        appointments_goal: syncedGoals.deals_goal > 0 ? Math.ceil((monthlyDeals * 4) / weeksInMonth) : 10,
        listings_goal: syncedGoals.deals_goal > 0 ? weeklyDealsTarget : 2,
        contracts_goal: syncedGoals.deals_goal > 0 ? weeklyDealsTarget : 2,
      };
      setWeeklyData(fresh);
      // mark as unsaved so first edits trigger creation
      lastSavedSnapshotRef.current = '';
    }
  };

  const fetchSyncedGoals = async () => {
    if (!queryUserId) return;
    
    const { data } = await supabase
      .from('agent_goals')
      .select('*')
      .eq('user_id', queryUserId)
      .eq('period', 'yearly')
      .eq('year', weekYear)
      .in('goal_type', ['deals_closed', 'revenue']);
    
    const { data: pipelineClients } = await supabase
      .from('pipeline_clients')
      .select('expected_pending_date')
      .eq('user_id', queryUserId);
    
    const pipelineByMonth = Array(12).fill(0);
    pipelineClients?.forEach(c => {
      if (c.expected_pending_date) {
        const date = new Date(c.expected_pending_date);
        if (date.getFullYear() === weekYear) {
          pipelineByMonth[date.getMonth()]++;
        }
      }
    });
    
    const dealsGoal = data?.find(g => g.goal_type === 'deals_closed');
    const gciGoal = data?.find(g => g.goal_type === 'revenue');
    
    const dealsValue = dealsGoal?.target_value || 0;
    const gciValue = gciGoal?.target_value || 0;
    
    const savedCalcValues = localStorage.getItem(`goalCalcValues_${queryUserId}_${weekYear}`);
    const falloutRate = savedCalcValues ? JSON.parse(savedCalcValues).fallout_rate ?? 50 : 50;
    
    const savedMonthlyGoals = localStorage.getItem(`monthlyGoals_${queryUserId}_${weekYear}`);
    let monthlyDeals = Array(12).fill(dealsValue / 12);
    let monthlyGci = Array(12).fill(gciValue / 12);
    
    if (savedMonthlyGoals) {
      const parsed = JSON.parse(savedMonthlyGoals);
      monthlyDeals = parsed.map((m: { deals: number }) => m.deals || 0);
      monthlyGci = parsed.map((m: { gci: number }) => m.gci || 0);
    }
    
    // Use the sum of monthly breakdown as the deals goal (matches Goals tab's totalDealsGoal)
    const totalDealsFromBreakdown = monthlyDeals.reduce((s: number, v: number) => s + v, 0);
    const totalGciFromBreakdown = monthlyGci.reduce((s: number, v: number) => s + v, 0);

    setSyncedGoals({
      deals_goal: totalDealsFromBreakdown || dealsValue,
      gci_goal: totalGciFromBreakdown || gciValue,
      monthly_deals: monthlyDeals,
      monthly_gci: monthlyGci,
      fallout_rate: falloutRate,
      pipeline_by_month: pipelineByMonth,
    });
  };

  const fetchAnnualGoals = async () => {
    if (!queryUserId) return;
    
    const { data } = await supabase
      .from('production_goals')
      .select('*')
      .eq('user_id', queryUserId)
      .eq('year', weekYear)
      .maybeSingle();

    if (data) {
      setAnnualGoals({
        ...data,
        monthly_goals: (data.monthly_goals as { month: number; focus: string; target: string }[]) || [],
      });
    } else {
      // No goals saved for this year yet: start blank so nothing carries over from another year.
      setAnnualGoals({
        year: weekYear,
        annual_units_goal: 0,
        annual_gci_goal: 0,
        annual_volume_goal: 0,
        annual_focus: '',
        monthly_goals: [],
      });
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchAnnualGoals();
    fetchSyncedGoals();
    fetchAppointmentRecords();
  }, [user, queryUserId, currentWeek, weekYear]);

  // Fetch coaching note for the current week (if one exists)
  useEffect(() => {
    if (!user) return;
    const weekStart = format(currentWeek, 'yyyy-MM-dd');
    if (!queryUserId) { setCoachingNote(null); return; }
    (async () => {
      const { data } = await supabase
        .from('coaching_sessions')
        .select('generated_notes')
        .eq('agent_id', queryUserId)
        .eq('week_of', weekStart)
        .order('created_at', { ascending: false })
        .limit(1);
      setCoachingNote(data?.[0]?.generated_notes || null);
    })();
  }, [user, queryUserId, currentWeek]);

  // Fetch weekly data after synced goals are loaded so defaults can be populated
  useEffect(() => {
    if (queryUserId) fetchWeeklyData();
  }, [user, queryUserId, currentWeek, syncedGoals.deals_goal]);

  // Auto-update appointments_held count from structured records
  useEffect(() => {
    setWeeklyData(prev => ({ ...prev, appointments_held: appointmentRecords.length }));
  }, [appointmentRecords]);

  // Debounced autosave for 4-1-1
  useEffect(() => {
    if (!user || isReadOnly || !weeklyData.week_start_date) return;
    const snapshot = JSON.stringify(weeklyData);
    if (snapshot === lastSavedSnapshotRef.current) return;

    if (autoSaveTimerRef.current) clearTimeout(autoSaveTimerRef.current);
    autoSaveTimerRef.current = setTimeout(async () => {
      setAutoSaving(true);
      const weekStart = format(currentWeek, 'yyyy-MM-dd');
      const payload = {
        ...buildAgentPayload(weeklyData),
        user_id: user.id,
        week_start_date: weekStart,
        appointments_held: appointmentRecords.length,
      };
      let savedRow: any = null;
      let saveError: string | null = null;
      if (weeklyData.id) {
        const { data, error } = await supabase
          .from('weekly_411')
          .update(payload)
          .eq('id', weeklyData.id)
          .select()
          .maybeSingle();
        if (!error) savedRow = data;
        else saveError = error.message;
      } else {
        const { data, error } = await supabase
          .from('weekly_411')
          .insert(payload)
          .select()
          .maybeSingle();
        if (!error && data) {
          savedRow = data;
          setWeeklyData(prev => ({ ...prev, id: data.id }));
        }
        if (error) saveError = error.message;
      }
      if (savedRow) {
        lastSavedSnapshotRef.current = JSON.stringify({ ...savedRow });
        setLastAutoSavedAt(new Date());
      } else if (saveError) {
        console.error('weekly_411 autosave failed:', saveError);
        toast({ title: "Couldn't save", description: saveError, variant: 'destructive' });
      }
      setAutoSaving(false);
    }, 1200);

    return () => {
      if (autoSaveTimerRef.current) clearTimeout(autoSaveTimerRef.current);
    };
  }, [weeklyData, appointmentRecords.length, user, currentWeek]);

  const saveWeeklyData = async () => {
    if (!user || isReadOnly) return;
    setSaving(true);

    const weekStart = format(currentWeek, 'yyyy-MM-dd');
    const payload = {
      ...buildAgentPayload(weeklyData),
      user_id: user.id,
      week_start_date: weekStart,
      appointments_held: appointmentRecords.length,
    };

    const { error } = weeklyData.id
      ? await supabase.from('weekly_411').update(payload).eq('id', weeklyData.id)
      : await supabase.from('weekly_411').insert(payload);

    if (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    } else {
      toast({ title: 'Saved!', description: 'Your 4-1-1 has been updated' });
      fetchWeeklyData();
    }
    setSaving(false);
  };

  const addAppointmentRecord = async () => {
    if (!user || isReadOnly || !newAppointment.contact_name || !newAppointment.outcome || !newAppointment.appointment_type) return;
    if (hasFUB && !newAppointment.fub_contact_id) return;
    // Compute week_start_date from the actual appointment date (Mon-based week),
    // so appointments are tracked in the week they were held, not when they were entered.
    const apptDate = new Date(`${newAppointment.appointment_date}T00:00:00`);
    const apptWeekStart = format(startOfWeek(apptDate, { weekStartsOn: 1 }), 'yyyy-MM-dd');
    const currentWeekStart = format(currentWeek, 'yyyy-MM-dd');
    const sameWeek = apptWeekStart === currentWeekStart;

    const { error } = await supabase.from('appointment_records').insert({
      user_id: user.id,
      week_start_date: apptWeekStart,
      weekly_411_id: sameWeek ? (weeklyData.id || null) : null,
      fub_contact_id: newAppointment.fub_contact_id,
      contact_name: newAppointment.contact_name,
      appointment_date: newAppointment.appointment_date,
      appointment_type: newAppointment.appointment_type,
      outcome: newAppointment.outcome || null,
      notes: newAppointment.notes || null,
    });

    if (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    } else {
      toast({ title: 'Appointment Logged', description: `${newAppointment.contact_name} added` });
      setNewAppointment({
        fub_contact_id: null,
        contact_name: '',
        appointment_date: format(new Date(), 'yyyy-MM-dd'),
        appointment_type: 'buyer',
        outcome: '',
        notes: '',
      });
      setShowAppointmentDialog(false);
      fetchAppointmentRecords();
    }
  };

  const deleteAppointmentRecord = async (id: string) => {
    if (isReadOnly) return;
    const { error } = await supabase.from('appointment_records').delete().eq('id', id);
    if (!error) {
      fetchAppointmentRecords();
      toast({ title: 'Removed', description: 'Appointment record deleted' });
    }
  };

  const handleFUBContactSelect = (contact: { id: number; name: string; email?: string; phone?: string }) => {
    setNewAppointment(prev => ({
      ...prev,
      contact_name: contact.name,
      fub_contact_id: contact.id,
    }));
  };

  const clearFUBContact = () => {
    setNewAppointment(prev => ({
      ...prev,
      contact_name: '',
      fub_contact_id: null,
    }));
  };

  const saveAnnualGoals = async () => {
    if (!user || isReadOnly) return;
    setSaving(true);

    const payload = {
      ...annualGoals,
      // A new goals row belongs to the year of the week on screen.
      year: annualGoals.id ? annualGoals.year : weekYear,
      user_id: user.id,
    };

    const { error } = annualGoals.id
      ? await supabase.from('production_goals').update(payload).eq('id', annualGoals.id)
      : await supabase.from('production_goals').insert(payload);

    if (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    } else {
      toast({ title: 'Saved!', description: 'Annual goals updated' });
      fetchAnnualGoals();
    }
    setSaving(false);
  };

  const getMonthlyGoal = (month: number) => {
    return annualGoals.monthly_goals.find(g => g.month === month) || { 
      month, 
      focus: '', 
      target: '',
      line_3: '',
      line_4: '',
      line_5: '',
      line_6: '',
      line_7: '',
      personal_focus: '',
      personal_target: '',
      personal_line_3: '',
      personal_line_4: '',
      personal_line_5: '',
      personal_line_6: '',
      personal_line_7: '',
    };
  };

  const businessLineKeys = ['focus', 'target', 'line_3', 'line_4', 'line_5', 'line_6', 'line_7'] as const;
  const personalLineKeys = ['personal_focus', 'personal_target', 'personal_line_3', 'personal_line_4', 'personal_line_5', 'personal_line_6', 'personal_line_7'] as const;

  const updateMonthlyGoal = (month: number, field: string, value: string) => {
    const updated = [...annualGoals.monthly_goals];
    const idx = updated.findIndex(g => g.month === month);
    if (idx >= 0) {
      updated[idx] = { ...updated[idx], [field]: value };
    } else {
      const newGoal: any = { month, focus: '', target: '', personal_focus: '', personal_target: '' };
      newGoal[field] = value;
      updated.push(newGoal);
    }
    setAnnualGoals({ ...annualGoals, monthly_goals: updated });
  };

  const calcProgress = (actual: number, goal: number) => goal > 0 ? Math.min(100, (actual / goal) * 100) : 0;

  const carryForwardPriority = async (type: 'business' | 'personal', num: number, text: string) => {
    if (!user || isReadOnly) return;
    
    const nextWeekStart = format(addWeeks(currentWeek, 1), 'yyyy-MM-dd');
    const cleanText = text.replace(/^\[Carried\] /, '');
    const carriedText = `[Carried] ${cleanText}`;
    
    const { data: nextWeekData } = await supabase
      .from('weekly_411')
      .select('*')
      .eq('user_id', queryUserId)
      .eq('week_start_date', nextWeekStart)
      .maybeSingle();

    const priorityField = type === 'business' ? `priority_${num}` : `personal_priority_${num}`;
    const completedField = `${priorityField}_completed`;

    if (nextWeekData) {
      await supabase
        .from('weekly_411')
        .update({ [priorityField]: carriedText, [completedField]: false })
        .eq('id', nextWeekData.id);
    } else {
      await supabase
        .from('weekly_411')
        .insert({
          user_id: user.id,
          week_start_date: nextWeekStart,
          [priorityField]: carriedText,
          [completedField]: false,
        });
    }

    toast({
      title: '📋 Carried Forward',
      description: `Priority moved to next week. Stay focused!`,
    });
  };

  if (loading) {
    return <div className="flex items-center justify-center h-64 text-primary animate-pulse">Loading Weekly Coaching...</div>;
  }

  const outcomeColors: Record<string, string> = {
    'Signed': 'bg-green-500/10 text-green-600 border-green-500/30',
    'Follow up': 'bg-blue-500/10 text-blue-600 border-blue-500/30',
    'No show': 'bg-red-500/10 text-red-600 border-red-500/30',
    'Not moving forward': 'bg-muted text-muted-foreground border-border',
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Weekly Coaching</h1>
          <p className="text-muted-foreground mt-1">Weekly accountability & goal tracking</p>
        </div>
      </div>

      {/* Goals Summary from Goals Page */}
      {syncedGoals.deals_goal > 0 && (() => {
        const conversionRate = (100 - syncedGoals.fallout_rate) / 100;
        const getPipelineNeeded = (deals: number) => conversionRate > 0 ? Math.ceil(deals / conversionRate) : 0;
        const monthlyPipelineNeeded = getPipelineNeeded(syncedGoals.monthly_deals[weekMonth]);
        const monthlyPipelineCurrent = syncedGoals.pipeline_by_month[weekMonth];
        const isOnTrack = monthlyPipelineCurrent >= monthlyPipelineNeeded;
        
        return (
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="py-4">
              <div className="grid grid-cols-3 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">{monthNames[weekMonth]} Sales</p>
                  <p className="text-2xl font-bold text-foreground">{Math.round(syncedGoals.monthly_deals[weekMonth] * 10) / 10}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">{monthNames[weekMonth]} GCI</p>
                  <p className="text-2xl font-bold text-foreground">{formatCurrency(Math.round(syncedGoals.monthly_gci[weekMonth]))}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">{monthNames[weekMonth]} Pipeline</p>
                  <p className={`text-2xl font-bold ${isOnTrack ? 'text-green-500' : 'text-amber-500'}`}>
                    {monthlyPipelineCurrent}/{monthlyPipelineNeeded}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {isOnTrack ? 'On track' : `Need ${monthlyPipelineNeeded - monthlyPipelineCurrent} more`}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })()}

      <Tabs defaultValue="weekly" className="space-y-6">
        <TabsList className="bg-muted flex h-auto w-full flex-wrap justify-start gap-1">
          <TabsTrigger value="weekly" className="flex-1 min-w-[7rem] data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <Target className="h-4 w-4 mr-2" /> Weekly
          </TabsTrigger>
          <TabsTrigger value="scorecard" className="flex-1 min-w-[7rem] data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <Trophy className="h-4 w-4 mr-2" /> Scorecard
          </TabsTrigger>
          <TabsTrigger value="monthly" className="flex-1 min-w-[7rem] data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <TrendingUp className="h-4 w-4 mr-2" /> Monthly
          </TabsTrigger>
          <TabsTrigger value="practice" className="flex-1 min-w-[7rem] data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <Mic className="h-4 w-4 mr-2" /> Practice
          </TabsTrigger>

        </TabsList>


        {/* WEEKLY TAB */}
        <TabsContent value="weekly" className="space-y-6">
          <FubWeeklySyncStatus
            weekStart={format(currentWeek, 'yyyy-MM-dd')}
            onSynced={() => { void fetchWeeklyData(); }}
          />
          <div className="flex items-center justify-between">

            <Button variant="outline" size="sm" onClick={() => setCurrentWeek(subWeeks(currentWeek, 1))}>
              <ChevronLeft className="h-4 w-4 mr-1" /> Previous
            </Button>
            <div className="text-center">
              <h2 className="font-display text-lg font-semibold">
                Week of {format(currentWeek, 'MMM d, yyyy')}
              </h2>
              <p className="text-xs text-muted-foreground">Showing {weekYear} goals for this week</p>
              {syncedGoals.deals_goal > 0 && (() => {
                const conversionRate = (100 - syncedGoals.fallout_rate) / 100;
                const pipelineNeeded = conversionRate > 0 ? Math.ceil(syncedGoals.monthly_deals[weekMonth] / conversionRate) : 0;
                const pipelineCurrent = syncedGoals.pipeline_by_month[weekMonth];
                return (
                  <p className="text-sm text-muted-foreground">
                    {monthNames[weekMonth]}: {Math.round(syncedGoals.monthly_deals[weekMonth] * 10) / 10} sales • {formatCurrency(Math.round(syncedGoals.monthly_gci[weekMonth]))} GCI • Pipeline: {pipelineCurrent}/{pipelineNeeded}
                  </p>
                );
              })()}
            </div>
            <Button variant="outline" size="sm" onClick={() => setCurrentWeek(addWeeks(currentWeek, 1))}>
              Next <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>

          <FubWeekBlock row={weeklyData as any} userId={queryUserId ?? ''} appointmentsLogged={appointmentRecords.length} />



          {/* 3. Weekly Activity Tracking — manual entry */}
          <Card className="border-primary/10">
            <CardHeader>
              <CardTitle className="text-lg font-display">Weekly Activity Tracking</CardTitle>
              <p className="text-xs text-muted-foreground">
                Things Follow Up Boss can't see — enter these yourself
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {/* Appointments That Happened - auto-calculated */}
                <div className="space-y-1">
                  <Label className="text-xs font-medium text-muted-foreground">Appointments That Happened</Label>
                  <div className="flex h-10 items-center rounded-md border border-input bg-muted/50 px-3 text-sm font-semibold">
                    {appointmentRecords.length}
                  </div>
                  <p className="text-xs text-muted-foreground">Auto-calculated</p>
                </div>

                {[
                  { label: 'Contacts', key: 'contacts_made', hint: 'Conversations you actually had, anywhere' },
                  { label: 'Doors Knocked', key: 'doors_knocked' },
                  { label: 'Pipeline Additions', key: 'pipeline_additions' },
                  { label: 'Contracts Signed', key: 'contracts_signed' },
                  { label: 'Firm Sales', key: 'firm_deals' },
                ].map((field) => (
                  <div key={field.key} className="space-y-1">
                    <Label className="text-xs font-medium text-muted-foreground">{field.label}</Label>
                    <Input
                      type="number"
                      value={(weeklyData as any)[field.key] || 0}
                      onChange={(e) => setWeeklyData({ ...weeklyData, [field.key]: parseInt(e.target.value) || 0 })}
                    />
                    {field.hint && <p className="text-xs text-muted-foreground">{field.hint}</p>}
                  </div>
                ))}
              </div>
              <p className="text-xs text-muted-foreground">
                That Happened = actually happened, counted from your appointment records. Booked is on the
                Scorecard tab.
              </p>
              <p className="text-xs text-muted-foreground">
                Contacts is your own count, including conversations Follow Up Boss never sees — an open house,
                a chat at school pickup. It is separate from Real Conversations on the Scorecard, which only
                counts what happened inside Follow Up Boss. The two will not match, and that is expected.
              </p>
            </CardContent>

          </Card>



          {/* Goal tracking — Calls and Appointments come from the weekly sync */}
          <Card className="border-primary/10">
            <CardHeader>
              <CardTitle className="text-lg font-display">Goal Tracking (Actual vs Goal)</CardTitle>
              <p className="text-xs text-muted-foreground">
                Week of {format(currentWeek, 'MMM d')} – {format(addWeeks(currentWeek, 1), 'MMM d, yyyy')}
                {' • '}
                {weeklyData.fub_sync_status === 'not_configured'
                  ? 'Follow Up Boss is not connected for this team'
                  : weeklyData.fub_sync_status === 'unmatched'
                    ? 'No Follow Up Boss user matched your email yet'
                    : weeklyData.fub_synced_at
                      ? `Last measured ${format(new Date(weeklyData.fub_synced_at), 'MMM d, h:mm a')}`
                      : 'Not measured yet'}
              </p>
            </CardHeader>
            <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Calls', goal: 'calls_goal', actual: 'calls_actual', measured: true },
                { label: 'Contacts', goal: 'contacts_goal', actual: 'contacts_made', measured: false },
                { label: 'Appointments', goal: 'appointments_goal', actual: 'appointments_actual', measured: true },
                { label: 'Listings', goal: 'listings_goal', actual: 'listings_actual', measured: false },
                { label: 'Contracts', goal: 'contracts_goal', actual: 'contracts_actual', measured: false },
              ].map((metric) => {
                const measuredValue = weeklyData[metric.actual as keyof Weekly411] as number | null | undefined;
                const hasMeasurement = metric.measured && !!weeklyData.fub_synced_at;
                return (
                  <div key={metric.label} className="space-y-2">
                    <Label className="text-sm font-medium">{metric.label}</Label>
                    <div className="flex gap-2">
                      {metric.measured ? (
                        <div className="flex h-10 flex-1 items-center rounded-md border border-input bg-muted/50 px-3 text-sm font-semibold">
                          {hasMeasurement ? measuredValue ?? 0 : '—'}
                        </div>
                      ) : (
                        <Input
                          type="number"
                          placeholder="Actual"
                          value={(measuredValue as number) ?? 0}
                          onChange={(e) => setWeeklyData({ ...weeklyData, [metric.actual]: parseInt(e.target.value) || 0 })}
                          className="flex-1"
                        />
                      )}
                      <Input
                        type="number"
                        placeholder="Goal"
                        value={weeklyData[metric.goal as keyof Weekly411] as number}
                        onChange={(e) => setWeeklyData({ ...weeklyData, [metric.goal]: parseInt(e.target.value) || 0 })}
                        className="w-20 text-muted-foreground"
                      />
                    </div>
                    <Progress
                      value={calcProgress(
                        (hasMeasurement || !metric.measured ? (measuredValue as number) ?? 0 : 0),
                        weeklyData[metric.goal as keyof Weekly411] as number,
                      )}
                      className="h-2"
                    />
                    <p className="text-xs text-muted-foreground">
                      {metric.measured
                        ? hasMeasurement
                          ? 'From Follow Up Boss'
                          : 'Not measured for this week'
                        : 'Enter this yourself'}
                    </p>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Structured Appointment Records */}
          <Card className="border-primary/10">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-display flex items-center gap-2">
                <CalendarDays className="h-5 w-5" /> Appointments That Happened ({appointmentRecords.length})
              </CardTitle>
              <Dialog open={showAppointmentDialog} onOpenChange={setShowAppointmentDialog}>
                <DialogTrigger asChild>
                  <Button size="sm" className="bg-primary text-primary-foreground">
                    <Plus className="h-4 w-4 mr-1" /> Log Appointment
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[500px]">
                  <DialogHeader>
                    <DialogTitle>Log Appointment Held</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 pt-2">
                    {hasFUB ? (
                      <div className="space-y-2">
                        <Label>Contact (Follow Up Boss) <span className="text-destructive">*</span></Label>
                        <FUBContactTypeahead
                          selectedContact={newAppointment.fub_contact_id ? {
                            id: newAppointment.fub_contact_id,
                            name: newAppointment.contact_name,
                          } : null}
                          onSelect={handleFUBContactSelect}
                          onClear={clearFUBContact}
                        />
                        {!newAppointment.fub_contact_id && (
                          <p className="text-xs text-muted-foreground">Search and select a contact from Follow Up Boss</p>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <Label>Contact Name <span className="text-destructive">*</span></Label>
                        <Input
                          placeholder="Enter contact name"
                          value={newAppointment.contact_name}
                          onChange={(e) => setNewAppointment(prev => ({ ...prev, contact_name: e.target.value }))}
                        />
                        <p className="text-xs text-muted-foreground">Manual Entry (No FUB ID)</p>
                      </div>
                    )}
                    <div className="space-y-2">
                      <Label>Appointment Date <span className="text-destructive">*</span></Label>
                      <Input
                        type="date"
                        value={newAppointment.appointment_date}
                        onChange={(e) => setNewAppointment(prev => ({ ...prev, appointment_date: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Appointment Type <span className="text-destructive">*</span></Label>
                      <Select
                        value={newAppointment.appointment_type}
                        onValueChange={(val) => setNewAppointment(prev => ({ ...prev, appointment_type: val }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="buyer">Buyer</SelectItem>
                          <SelectItem value="seller">Seller</SelectItem>
                          <SelectItem value="tenant">Tenant</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Outcome <span className="text-destructive">*</span></Label>
                      <Select
                        value={newAppointment.outcome}
                        onValueChange={(val) => setNewAppointment(prev => ({ ...prev, outcome: val }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select outcome" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Held">Held</SelectItem>
                          <SelectItem value="No show">No show</SelectItem>
                          <SelectItem value="Follow up">Follow up</SelectItem>
                          <SelectItem value="Signed">Signed</SelectItem>
                          <SelectItem value="Not moving forward">Not moving forward</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Notes (optional)</Label>
                      <Textarea
                        placeholder="Additional notes..."
                        value={newAppointment.notes}
                        onChange={(e) => setNewAppointment(prev => ({ ...prev, notes: e.target.value }))}
                        rows={2}
                      />
                    </div>
                    <Button
                      onClick={addAppointmentRecord}
                      disabled={(!hasFUB ? !newAppointment.contact_name : !newAppointment.fub_contact_id) || !newAppointment.outcome || !newAppointment.appointment_date}
                      className="w-full bg-primary text-primary-foreground"
                    >
                      <Plus className="h-4 w-4 mr-2" /> Add Appointment
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              {appointmentRecords.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No appointments logged yet. Click "Log Appointment" to add one.
                </p>
              ) : (
                <div className="space-y-2">
                  {appointmentRecords.map((appt) => (
                    <div key={appt.id} className="flex items-center justify-between p-3 rounded-lg border border-border">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm">{appt.contact_name}</span>
                          {appt.fub_contact_id ? (
                            <Badge variant="outline" className="text-xs">FUB #{appt.fub_contact_id}</Badge>
                          ) : (
                            <Badge variant="outline" className="text-xs border-amber-500/30 text-amber-600">Manual Entry</Badge>
                          )}
                          <Badge variant="outline" className="text-xs capitalize">{appt.appointment_type}</Badge>
                          {appt.outcome && (
                            <Badge variant="outline" className={`text-xs ${outcomeColors[appt.outcome] || ''}`}>
                              {appt.outcome}
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                          {appt.appointment_date}
                          {appt.notes && ` • ${appt.notes}`}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => appt.id && deleteAppointmentRecord(appt.id)}
                        className="text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Business Priorities */}
          <Card className="border-primary/10">
            <CardHeader>
              <CardTitle className="text-lg font-display">4 Business Priorities</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[1, 2, 3, 4].map((num) => {
                const priorityText = weeklyData[`priority_${num}` as keyof Weekly411] as string || '';
                const isCompleted = weeklyData[`priority_${num}_completed` as keyof Weekly411] as boolean;
                const isCarriedOver = priorityText.startsWith('[Carried] ');
                return (
                  <div key={num} className="flex items-center gap-3">
                    <Checkbox
                      checked={isCompleted}
                      onCheckedChange={(checked) => {
                        setWeeklyData({ ...weeklyData, [`priority_${num}_completed`]: checked });
                        if (checked) {
                          toast({ 
                            title: '🎉 Great job!', 
                            description: 'You completed a business priority! Keep up the momentum!' 
                          });
                        }
                      }}
                    />
                    <div className="flex-1 relative">
                      <Input
                        placeholder={`Business Priority ${num}`}
                        value={priorityText}
                        onChange={(e) => setWeeklyData({ ...weeklyData, [`priority_${num}`]: e.target.value })}
                        className={`${isCompleted ? 'line-through text-muted-foreground' : ''} ${isCarriedOver ? 'border-amber-500/50 bg-amber-500/5' : ''}`}
                      />
                      {isCarriedOver && (
                        <span className="absolute -top-2 right-2 text-xs bg-amber-500/20 text-amber-600 px-1.5 py-0.5 rounded">
                          Carried
                        </span>
                      )}
                    </div>
                    {!isCompleted && priorityText && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => carryForwardPriority('business', num, priorityText)}
                        className="text-muted-foreground hover:text-amber-600 px-2"
                        title="Carry forward to next week"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Personal Priorities */}
          <Card className="border-green-500/20">
            <CardHeader>
              <CardTitle className="text-lg font-display text-green-500">3 Personal Priorities</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[1, 2, 3].map((num) => {
                const priorityText = weeklyData[`personal_priority_${num}` as keyof Weekly411] as string || '';
                const isCompleted = weeklyData[`personal_priority_${num}_completed` as keyof Weekly411] as boolean;
                const isCarriedOver = priorityText.startsWith('[Carried] ');
                return (
                  <div key={num} className="flex items-center gap-3">
                    <Checkbox
                      checked={isCompleted}
                      onCheckedChange={(checked) => {
                        setWeeklyData({ ...weeklyData, [`personal_priority_${num}_completed`]: checked });
                        if (checked) {
                          toast({ 
                            title: '🌟 Awesome!', 
                            description: 'Personal priority completed! You\'re crushing it!' 
                          });
                        }
                      }}
                      className="border-green-500/50 data-[state=checked]:bg-green-500"
                    />
                    <div className="flex-1 relative">
                      <Input
                        placeholder={`Personal Priority ${num}`}
                        value={priorityText}
                        onChange={(e) => setWeeklyData({ ...weeklyData, [`personal_priority_${num}`]: e.target.value })}
                        className={`${isCompleted ? 'line-through text-muted-foreground' : 'border-green-500/20 focus:border-green-500'} ${isCarriedOver ? 'border-amber-500/50 bg-amber-500/5' : ''}`}
                      />
                      {isCarriedOver && (
                        <span className="absolute -top-2 right-2 text-xs bg-amber-500/20 text-amber-600 px-1.5 py-0.5 rounded">
                          Carried
                        </span>
                      )}
                    </div>
                    {!isCompleted && priorityText && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => carryForwardPriority('personal', num, priorityText)}
                        className="text-muted-foreground hover:text-amber-600 px-2"
                        title="Carry forward to next week"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Accountability Notes */}
          <Card className="border-primary/10">
            <CardHeader>
              <CardTitle className="text-lg font-display flex items-center gap-2">
                <FileText className="h-5 w-5" /> Accountability Notes
              </CardTitle>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Wins This Week</Label>
                <Textarea
                  placeholder="What went well?"
                  value={weeklyData.wins || ''}
                  onChange={(e) => setWeeklyData({ ...weeklyData, wins: e.target.value })}
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label>Challenges</Label>
                <Textarea
                  placeholder="What obstacles did you face?"
                  value={weeklyData.challenges || ''}
                  onChange={(e) => setWeeklyData({ ...weeklyData, challenges: e.target.value })}
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label>Next Steps</Label>
                <Textarea
                  placeholder="What will you do next week?"
                  value={weeklyData.next_steps || ''}
                  onChange={(e) => setWeeklyData({ ...weeklyData, next_steps: e.target.value })}
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label>Additional Notes</Label>
                <Textarea
                  placeholder="Anything else?"
                  value={weeklyData.notes || ''}
                  onChange={(e) => setWeeklyData({ ...weeklyData, notes: e.target.value })}
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          {coachingNote && (
            <Card className="border-primary/20 bg-primary/5">
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-lg font-display flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" />
                    Coaching Notes — Week of {format(currentWeek, 'MMM d, yyyy')}
                  </CardTitle>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(coachingNote);
                        setNoteCopied(true);
                        toast({ title: 'Copied', description: 'Coaching notes copied to clipboard' });
                        setTimeout(() => setNoteCopied(false), 2000);
                      } catch {
                        toast({ title: 'Copy failed', variant: 'destructive' });
                      }
                    }}
                  >
                    {noteCopied ? <Check className="h-4 w-4 mr-1" /> : <Copy className="h-4 w-4 mr-1" />}
                    {noteCopied ? 'Copied' : 'Copy'}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="whitespace-pre-wrap text-sm leading-relaxed text-foreground">
                  {coachingNote}
                </div>
              </CardContent>
            </Card>
          )}

          <div className="flex items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground">
              {autoSaving
                ? 'Autosaving…'
                : lastAutoSavedAt
                  ? `Autosaved at ${format(lastAutoSavedAt, 'h:mm:ss a')}`
                  : 'Changes save automatically.'}
            </p>
            <Button onClick={saveWeeklyData} disabled={saving} variant="outline" size="sm">
              <Save className="h-4 w-4 mr-2" /> {saving ? 'Saving...' : 'Save Now'}
            </Button>
          </div>
        </TabsContent>

        {/* SCORECARD TAB — automated Follow Up Boss numbers, read-only */}
        <TabsContent value="scorecard" className="space-y-6">
          <div className="flex items-center justify-between">
            <Button variant="outline" size="sm" onClick={() => setCurrentWeek(subWeeks(currentWeek, 1))}>
              <ChevronLeft className="h-4 w-4 mr-1" /> Previous
            </Button>
            <div className="text-center">
              <h2 className="text-lg font-display font-semibold">
                Week of {format(currentWeek, 'MMM d, yyyy')}
              </h2>
              <p className="text-xs text-muted-foreground">
                Updates every Sunday from Follow Up Boss. Shows a dash until the first run.
              </p>
            </div>
            <Button variant="outline" size="sm" onClick={() => setCurrentWeek(addWeeks(currentWeek, 1))}>
              Next <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>

          {(() => {
            const raw = weeklyData as unknown as Record<string, number | string | null | undefined>;
            const isSynced = Boolean(weeklyData.fub_synced_at);
            const legacyKeys = new Set(['dials', 'appointments_set']);
            const activityFields = [
              { label: 'New Leads', key: 'leads_received' },
              { label: 'Calls Made', key: 'dials' },
              { label: 'Calls Answered', key: 'connects' },
              { label: 'Real Conversations', key: 'conversations' },
              { label: 'Texts Sent', key: 'texts_sent' },
              { label: 'Time on the Phone (min)', key: 'talk_time_minutes' },
              { label: 'Time to First Contact (min)', key: 'speed_to_first_touch_minutes' },
              { label: 'Appointments Booked', key: 'appointments_set' },
            ];
            const healthFields = [
              { label: 'Database Size', key: 'contacts_held' },
              { label: 'Unsorted Records', key: 'contacts_unstaged' },
              { label: 'Records per Live Deal', key: 'contacts_per_live_deal' },
            ];
            const renderField = (field: { label: string; key: string }) => {
              const value = raw[field.key] as number | null | undefined;
              const legacyManual = !isSynced && legacyKeys.has(field.key) && typeof value === 'number' && value > 0;
              const display = value === null || value === undefined || (!isSynced && !legacyManual)
                ? '—'
                : value.toLocaleString();
              return (
                <div key={field.key} className="space-y-1">
                  <Label className="text-xs font-medium text-muted-foreground">{field.label}</Label>
                  <div
                    className={`flex h-10 items-center rounded-md border border-input bg-muted/50 px-3 text-sm font-semibold ${
                      legacyManual ? 'text-muted-foreground' : ''
                    }`}
                  >
                    {display}
                  </div>
                  {legacyManual && (
                    <p className="text-xs text-muted-foreground">Entered by hand — before automation</p>
                  )}
                </div>
              );
            };

            return (
              <>
                <Card className="border-primary/10">
                  <CardContent className="pt-6 space-y-2">
                    <CollapsibleMetricSection
                      storageKey="fouroneone.scorecard.activity"
                      defaultOpen
                      title="Activity"
                      titleClassName="text-lg font-display font-semibold"
                      summary={summarise(activityFields.map(f => (isSynced ? (raw[f.key] as number | null | undefined) : null)))}
                    >
                    <p className="text-xs text-muted-foreground mb-4">
                      Measured by Follow Up Boss — updates weekly
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                      {activityFields.map(renderField)}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Calls Made, Calls Answered and Real Conversations are the funnel of a phone call — calls
                      placed, calls someone picked up, and calls that became a real exchange. The drop between
                      them is the point.
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Booked = booked, counted by Follow Up Boss. See Appointments That Happened on the Weekly tab.
                    </p>
                    </CollapsibleMetricSection>
                  </CardContent>
                </Card>

                <Card className="border-primary/10">
                  <CardContent className="pt-6">
                    <CollapsibleMetricSection
                      storageKey="fouroneone.scorecard.database-health"
                      defaultOpen={false}
                      title="Database Health"
                      titleClassName="text-lg font-display font-semibold"
                      summary={summarise(healthFields.map(f => (isSynced ? (raw[f.key] as number | null | undefined) : null)))}
                    >
                      <p className="text-xs text-muted-foreground mb-4">
                        Measured by Follow Up Boss — updates weekly
                      </p>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {healthFields.map(renderField)}
                      </div>
                    </CollapsibleMetricSection>
                  </CardContent>
                </Card>
              </>
            );
          })()}
        </TabsContent>



        {/* MONTHLY TAB */}
        <TabsContent value="monthly" className="space-y-6">
          {/* Business Monthly Goals */}
          <Card className="border-primary/10">
            <CardHeader>
              <CardTitle className="text-lg font-display flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" /> Business Goals ({weekYear})
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {monthNames.map((name, idx) => {
                const goal = getMonthlyGoal(idx);
                const isCurrentMonth = idx === currentMonth;
                return (
                  <div 
                    key={name} 
                    className={`p-3 rounded-lg border ${isCurrentMonth ? 'border-primary bg-primary/5' : 'border-border'}`}
                  >
                    <p className={`font-medium text-sm mb-2 ${isCurrentMonth ? 'text-primary' : ''}`}>
                      {name} {isCurrentMonth && '(Current)'}
                    </p>
                    {businessLineKeys.map((key, lineIdx) => (
                      <Input
                        key={key}
                        placeholder={lineIdx === 0 ? 'Business Focus' : lineIdx === 1 ? 'Target (e.g., 2 closings)' : `Goal ${lineIdx + 1}`}
                        value={(goal as any)[key] || ''}
                        onChange={(e) => updateMonthlyGoal(idx, key, e.target.value)}
                        className={`text-sm ${lineIdx < 6 ? 'mb-1.5' : ''}`}
                      />
                    ))}
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Personal Monthly Goals */}
          <Card className="border-green-500/20">
            <CardHeader>
              <CardTitle className="text-lg font-display flex items-center gap-2 text-green-600">
                <Trophy className="h-5 w-5" /> Personal Goals ({weekYear})
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {monthNames.map((name, idx) => {
                const goal = getMonthlyGoal(idx);
                const isCurrentMonth = idx === currentMonth;
                return (
                  <div 
                    key={name} 
                    className={`p-3 rounded-lg border ${isCurrentMonth ? 'border-green-500 bg-green-500/5' : 'border-border'}`}
                  >
                    <p className={`font-medium text-sm mb-2 ${isCurrentMonth ? 'text-green-600' : ''}`}>
                      {name} {isCurrentMonth && '(Current)'}
                    </p>
                    {personalLineKeys.map((key, lineIdx) => (
                      <Input
                        key={key}
                        placeholder={lineIdx === 0 ? 'Personal Focus' : lineIdx === 1 ? 'Target (e.g., gym 3x/week)' : `Goal ${lineIdx + 1}`}
                        value={(goal as any)[key] || ''}
                        onChange={(e) => updateMonthlyGoal(idx, key, e.target.value)}
                        className={`text-sm border-green-500/20 focus:border-green-500 ${lineIdx < 6 ? 'mb-1.5' : ''}`}
                      />
                    ))}
                  </div>
                );
              })}
            </CardContent>
          </Card>

          <Button onClick={saveAnnualGoals} disabled={saving} className="w-full bg-primary text-primary-foreground">
            <Save className="h-4 w-4 mr-2" /> {saving ? 'Saving...' : 'Save Monthly Goals'}
          </Button>
        </TabsContent>

        {/* PRACTICE TAB */}
        <TabsContent value="practice" className="space-y-6">
          <PracticeTab userId={queryUserId} canLog={!isViewingAsAgent && !!user?.id && queryUserId === user?.id} />
        </TabsContent>



      </Tabs>
    </div>
  );
};

export default FourOneOne;
