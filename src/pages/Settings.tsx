import React from 'react';
import { motion } from 'motion/react';
import { Settings as SettingsIcon, Bell, Moon, Languages, Shield, User } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function Settings() {
  const { user } = useAuth();

  return (
    <div className="pt-32 pb-24 px-6 max-w-4xl mx-auto min-h-screen">
      <div className="flex items-center gap-4 mb-12">
        <div className="w-12 h-12 rounded-2xl bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center text-brand-accent">
          <SettingsIcon className="w-6 h-6" />
        </div>
        <h1 className="text-4xl font-display font-bold tracking-tight italic">Platform <span className="text-brand-accent">Settings.</span></h1>
      </div>

      <div className="space-y-6">
        <SettingsSection icon={<User />} title="Universal Profile">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <SettingsInput label="Display Name" defaultValue={user?.displayName || ""} />
              <SettingsInput label="Email Address" defaultValue={user?.email || ""} disabled />
           </div>
        </SettingsSection>

        <SettingsSection icon={<Moon />} title="Interface Architecture">
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10">
                <div>
                    <p className="text-sm font-bold">Dark Mode Harmony</p>
                    <p className="text-[10px] text-white/40 uppercase tracking-widest mt-1 font-bold">Always active for computational clarity</p>
                </div>
                <div className="w-12 h-6 bg-brand-accent rounded-full relative">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-black rounded-full" />
                </div>
            </div>
        </SettingsSection>

        <SettingsSection icon={<Languages />} title="Linguistic Mapping">
            <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 h-14 text-sm font-bold focus:outline-none focus:border-brand-accent/50 appearance-none">
                <option>English (Global)</option>
                <option>Spanish (Coming Soon)</option>
                <option>French (Coming Soon)</option>
            </select>
        </SettingsSection>

        <SettingsSection icon={<Bell />} title="Neural Notifications">
            <div className="space-y-4">
                <ToggleItem label="Recipe Progress Alerts" enabled />
                <ToggleItem label="Market Ingredient Availability" />
                <ToggleItem label="Platform System Updates" enabled />
            </div>
        </SettingsSection>
      </div>

      <div className="mt-12 pt-12 border-t border-white/5 flex gap-4">
        <button className="btn-primary flex-1 h-14">Save Global States</button>
        <button className="px-8 h-14 rounded-2xl bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest hover:text-white transition-colors">Reset Defaults</button>
      </div>
    </div>
  );
}

function SettingsSection({ icon, title, children }: { icon: any, title: string, children: React.ReactNode }) {
  return (
    <div className="glass p-8 rounded-3xl border border-white/5">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-brand-accent">{icon}</span>
        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">{title}</h3>
      </div>
      {children}
    </div>
  );
}

function SettingsInput({ label, defaultValue, disabled = false }: { label: string, defaultValue: string, disabled?: boolean }) {
  return (
    <div>
        <label className="block text-[10px] font-bold uppercase tracking-widest text-white/20 mb-3 ml-1">{label}</label>
        <input 
            type="text" 
            defaultValue={defaultValue}
            disabled={disabled}
            className={`w-full bg-white/5 border border-white/10 rounded-2xl px-6 h-14 text-sm font-bold focus:outline-none focus:border-brand-accent/50 transition-all ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        />
    </div>
  );
}

function ToggleItem({ label, enabled = false }: { label: string, enabled?: boolean }) {
  return (
     <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-white/60">{label}</span>
        <button className={`w-10 h-5 rounded-full relative transition-colors ${enabled ? 'bg-brand-accent' : 'bg-white/10'}`}>
            <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${enabled ? 'right-1' : 'left-1'}`} />
        </button>
     </div>
  );
}
