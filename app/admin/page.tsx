'use client';

import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Sliders,
  Settings,
  FolderKanban,
  FileText,
  Image as ImageIcon,
  MessageSquare,
  Users,
  Briefcase,
  Layers,
  Heart,
  Save,
  Plus,
  Trash2,
  Edit2,
  Check,
  Search,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  Inbox
} from 'lucide-react';
import GlowCard from '@/components/ui/GlowCard';

type Tab =
  | 'dashboard'
  | 'hero_stats'
  | 'company'
  | 'services'
  | 'projects'
  | 'gallery'
  | 'testimonials'
  | 'jobs'
  | 'applications'
  | 'contacts'
  | 'blogs'
  | 'clients';

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [loading, setLoading] = useState(true);
  const [saveStatus, setSaveStatus] = useState<{ [key: string]: 'idle' | 'saving' | 'success' | 'error' }>({});

  // Database states
  const [hero, setHero] = useState<any>(null);
  const [company, setCompany] = useState<any>(null);
  const [services, setServices] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [gallery, setGallery] = useState<any[]>([]);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [careers, setCareers] = useState<any[]>([]);
  const [applications, setApplications] = useState<any[]>([]);
  const [contacts, setContacts] = useState<any[]>([]);
  const [blogs, setBlogs] = useState<any[]>([]);
  const [clients, setClients] = useState<any[]>([]);

  // Search & Modals state
  const [contactSearch, setContactSearch] = useState('');
  const [appSearch, setAppSearch] = useState('');
  
  // Editor item indexes
  const [editingIndex, setEditingIndex] = useState<{ type: string; index: number } | null>(null);
  const [editingItem, setEditingItem] = useState<any>(null);

  // Fetch all databases on mount
  useEffect(() => {
    async function loadAllData() {
      try {
        const fetchFile = async (name: string) => {
          const res = await fetch(`/api/admin?file=${name}`);
          if (!res.ok) return name === 'contacts.json' || name === 'applications.json' ? [] : null;
          return res.json();
        };

        const [
          heroData,
          companyData,
          servicesData,
          projectsData,
          galleryData,
          testimonialsData,
          careersData,
          applicationsData,
          contactsData,
          blogsData,
          clientsData
        ] = await Promise.all([
          fetchFile('hero.json'),
          fetchFile('company.json'),
          fetchFile('services.json'),
          fetchFile('projects.json'),
          fetchFile('gallery.json'),
          fetchFile('testimonials.json'),
          fetchFile('careers.json'),
          fetchFile('applications.json'),
          fetchFile('contacts.json'),
          fetchFile('blogs.json'),
          fetchFile('clients.json')
        ]);

        setHero(heroData);
        setCompany(companyData);
        setServices(servicesData || []);
        setProjects(projectsData || []);
        setGallery(galleryData || []);
        setTestimonials(testimonialsData || []);
        setCareers(careersData || []);
        setApplications(applicationsData || []);
        setContacts(contactsData || []);
        setBlogs(blogsData || []);
        setClients(clientsData || []);

        setLoading(false);
      } catch (err) {
        console.error('Failed to load databases:', err);
        setLoading(false);
      }
    }

    loadAllData();
  }, []);

  const saveFile = async (fileName: string, data: any) => {
    setSaveStatus(prev => ({ ...prev, [fileName]: 'saving' }));
    try {
      const res = await fetch('/api/admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ file: fileName, data }),
      });

      if (!res.ok) throw new Error('Failed to save file');
      
      setSaveStatus(prev => ({ ...prev, [fileName]: 'success' }));
      setTimeout(() => {
        setSaveStatus(prev => ({ ...prev, [fileName]: 'idle' }));
      }, 3000);
      return true;
    } catch (err) {
      console.error(err);
      setSaveStatus(prev => ({ ...prev, [fileName]: 'error' }));
      return false;
    }
  };

  // CRUD Helpers
  const handleStartEdit = (type: string, index: number, item: any) => {
    setEditingIndex({ type, index });
    setEditingItem({ ...item });
  };

  const handleCancelEdit = () => {
    setEditingIndex(null);
    setEditingItem(null);
  };

  const handleSaveEdit = async (type: string, fileName: string, listState: any[], setListState: any) => {
    if (editingIndex === null || !editingItem) return;

    let updatedList = [...listState];
    if (editingIndex.index === -1) {
      // Add new
      updatedList.unshift(editingItem);
    } else {
      // Update existing
      updatedList[editingIndex.index] = editingItem;
    }

    setListState(updatedList);
    const success = await saveFile(fileName, updatedList);
    if (success) {
      setEditingIndex(null);
      setEditingItem(null);
    }
  };

  const handleDeleteItem = async (index: number, fileName: string, listState: any[], setListState: any) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      const updatedList = listState.filter((_, i) => i !== index);
      setListState(updatedList);
      await saveFile(fileName, updatedList);
    }
  };

  // Handle simple stats updates
  const handleStatChange = (idx: number, field: string, val: string) => {
    const updatedStats = [...hero.stats];
    updatedStats[idx] = { ...updatedStats[idx], [field]: val };
    setHero({ ...hero, stats: updatedStats });
  };

  if (loading) {
    return (
      <div className="min-h-[80vh] flex flex-col justify-center items-center gap-4 font-mono text-xs text-slate-500">
        <div className="w-10 h-10 border-4 border-industrial-orange border-t-transparent rounded-full animate-spin" />
        <span>INITIALIZING LOCAL ERP SERVICES...</span>
      </div>
    );
  }

  // Filtered lists
  const filteredContacts = contacts.filter(
    c =>
      c.name.toLowerCase().includes(contactSearch.toLowerCase()) ||
      c.email.toLowerCase().includes(contactSearch.toLowerCase()) ||
      c.message.toLowerCase().includes(contactSearch.toLowerCase())
  );

  const filteredApps = applications.filter(
    a =>
      a.name.toLowerCase().includes(appSearch.toLowerCase()) ||
      a.email.toLowerCase().includes(appSearch.toLowerCase()) ||
      a.jobTitle.toLowerCase().includes(appSearch.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#07080b] flex flex-col lg:flex-row border-t border-slate-200 dark:border-white/5">
      {/* SIDEBAR TABS */}
      <aside className="w-full lg:w-72 bg-white dark:bg-industrial-black border-r border-slate-200 dark:border-white/5 p-6 flex flex-col gap-6 shrink-0 z-10">
        <div>
          <span className="text-[10px] font-mono font-bold text-industrial-orange uppercase tracking-widest block mb-1">
            LOCAL CONTROL SYSTEM
          </span>
          <h2 className="text-lg font-black text-slate-900 dark:text-white uppercase tracking-wide">
            ERP Control Panel
          </h2>
        </div>

        <nav className="flex flex-col gap-1 text-sm font-semibold">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
            { id: 'hero_stats', label: 'Hero & Statistics', icon: Sliders },
            { id: 'company', label: 'Company Profile', icon: Settings },
            { id: 'services', label: 'Service Catalog', icon: Layers },
            { id: 'projects', label: 'Project Portfolio', icon: FolderKanban },
            { id: 'gallery', label: 'Pinterest Gallery', icon: ImageIcon },
            { id: 'testimonials', label: 'Testimonials', icon: Heart },
            { id: 'jobs', label: 'Careers Listings', icon: Briefcase },
            { id: 'applications', label: 'Job Applications', icon: Users },
            { id: 'blogs', label: 'Blog Posts', icon: FileText },
            { id: 'clients', label: 'Clients Marquee', icon: ChevronRight },
            { id: 'contacts', label: 'Inquiries Inbox', icon: Inbox }
          ].map(tab => {
            const TabIcon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id as Tab); handleCancelEdit(); }}
                className={`flex items-center gap-3 py-3 px-4 rounded-xl transition-all cursor-pointer ${
                  isActive
                    ? 'bg-industrial-orange/10 text-industrial-orange dark:bg-industrial-orange/15 font-bold border-l-3 border-industrial-orange pl-3.5'
                    : 'text-slate-650 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-industrial-orange'
                }`}
              >
                <TabIcon className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* WORKSPACE */}
      <main className="flex-grow p-6 md:p-8 relative z-10 overflow-y-auto max-h-[90vh] lg:max-h-screen">
        {/* Banner Title */}
        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-205 dark:border-white/5 pb-4">
          <div>
            <span className="text-xs font-mono text-slate-400 uppercase tracking-widest block mb-1">
              Active Module
            </span>
            <h1 className="text-2xl md:text-3xl font-black uppercase text-slate-900 dark:text-white">
              {activeTab.replace('_', ' ')}
            </h1>
          </div>
        </div>

        {/* -------------------- TAB: DASHBOARD -------------------- */}
        {activeTab === 'dashboard' && (
          <div className="flex flex-col gap-8">
            {/* Quick Metrics Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              <GlowCard className="p-6 border border-slate-200 dark:border-white/5">
                <span className="text-[10px] font-mono text-slate-450 uppercase tracking-widest block mb-1">Contact Requests</span>
                <span className="text-3xl font-black text-industrial-orange">{contacts.length}</span>
              </GlowCard>
              <GlowCard className="p-6 border border-slate-200 dark:border-white/5">
                <span className="text-[10px] font-mono text-slate-450 uppercase tracking-widest block mb-1">Applications</span>
                <span className="text-3xl font-black text-industrial-orange">{applications.length}</span>
              </GlowCard>
              <GlowCard className="p-6 border border-slate-200 dark:border-white/5">
                <span className="text-[10px] font-mono text-slate-450 uppercase tracking-widest block mb-1">Active Projects</span>
                <span className="text-3xl font-black text-industrial-orange">{projects.length}</span>
              </GlowCard>
              <GlowCard className="p-6 border border-slate-200 dark:border-white/5">
                <span className="text-[10px] font-mono text-slate-450 uppercase tracking-widest block mb-1">Service Catalog</span>
                <span className="text-3xl font-black text-industrial-orange">{services.length}</span>
              </GlowCard>
            </div>

            {/* Recent Contact Inbox Highlight */}
            <GlowCard className="p-6 border border-slate-200 dark:border-white/5">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-bold text-slate-900 dark:text-white uppercase text-sm tracking-wider">
                  Recent Inquiries
                </h3>
                <button onClick={() => setActiveTab('contacts')} className="text-xs text-industrial-orange font-bold hover:underline">
                  View Inbox →
                </button>
              </div>

              {contacts.length === 0 ? (
                <p className="text-xs text-slate-450 py-4 font-semibold">No inquiries received yet.</p>
              ) : (
                <div className="flex flex-col divide-y divide-slate-200 dark:divide-white/5">
                  {contacts.slice(0, 3).map(c => (
                    <div key={c.id} className="py-3 flex justify-between items-center text-xs">
                      <div>
                        <span className="font-bold text-slate-900 dark:text-white block">{c.name}</span>
                        <span className="text-slate-400 font-mono">{c.email}</span>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400">
                        {new Date(c.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </GlowCard>
          </div>
        )}

        {/* -------------------- TAB: HERO & STATS -------------------- */}
        {activeTab === 'hero_stats' && hero && (
          <form
            onSubmit={async (e) => { e.preventDefault(); await saveFile('hero.json', hero); }}
            className="flex flex-col gap-6 max-w-2xl text-sm font-semibold"
          >
            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-slate-400 uppercase tracking-wider">Hero Headline *</label>
              <input
                type="text"
                required
                value={hero.title}
                onChange={(e) => setHero({ ...hero, title: e.target.value })}
                className="px-4 py-3 rounded-xl border border-slate-200 dark:border-white/5 bg-white dark:bg-white/5 text-slate-900 dark:text-white outline-none focus:border-industrial-orange"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-slate-400 uppercase tracking-wider">Hero Subheadline *</label>
              <textarea
                required
                rows={3}
                value={hero.subtitle}
                onChange={(e) => setHero({ ...hero, subtitle: e.target.value })}
                className="px-4 py-3 rounded-xl border border-slate-200 dark:border-white/5 bg-white dark:bg-white/5 text-slate-900 dark:text-white outline-none focus:border-industrial-orange resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-slate-400 uppercase tracking-wider">CTA 1 Text *</label>
                <input
                  type="text"
                  required
                  value={hero.ctaText1}
                  onChange={(e) => setHero({ ...hero, ctaText1: e.target.value })}
                  className="px-4 py-3 rounded-xl border border-slate-200 dark:border-white/5 bg-white dark:bg-white/5 text-slate-900 dark:text-white outline-none"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-slate-400 uppercase tracking-wider">CTA 1 Link *</label>
                <input
                  type="text"
                  required
                  value={hero.ctaLink1}
                  onChange={(e) => setHero({ ...hero, ctaLink1: e.target.value })}
                  className="px-4 py-3 rounded-xl border border-slate-200 dark:border-white/5 bg-white dark:bg-white/5 text-slate-900 dark:text-white outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-slate-400 uppercase tracking-wider">CTA 2 Text *</label>
                <input
                  type="text"
                  required
                  value={hero.ctaText2}
                  onChange={(e) => setHero({ ...hero, ctaText2: e.target.value })}
                  className="px-4 py-3 rounded-xl border border-slate-200 dark:border-white/5 bg-white dark:bg-white/5 text-slate-900 dark:text-white outline-none"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-slate-400 uppercase tracking-wider">CTA 2 Link *</label>
                <input
                  type="text"
                  required
                  value={hero.ctaLink2}
                  onChange={(e) => setHero({ ...hero, ctaLink2: e.target.value })}
                  className="px-4 py-3 rounded-xl border border-slate-200 dark:border-white/5 bg-white dark:bg-white/5 text-slate-900 dark:text-white outline-none"
                />
              </div>
            </div>

            {/* Statistics Editor */}
            <div className="border-t border-slate-200 dark:border-white/5 pt-6 mt-4">
              <h3 className="font-bold text-slate-900 dark:text-white uppercase text-xs mb-4 tracking-wide">
                Homepage Statistics
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {hero.stats.map((stat: any, idx: number) => (
                  <div key={idx} className="p-4 bg-slate-50 dark:bg-white/3 border border-slate-200 dark:border-white/5 rounded-2xl flex flex-col gap-3">
                    <span className="text-xs font-bold text-industrial-orange">Stat Box #{idx + 1}</span>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] uppercase text-slate-400">Value (e.g. 250+)</label>
                      <input
                        type="text"
                        value={stat.value}
                        onChange={(e) => handleStatChange(idx, 'value', e.target.value)}
                        className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-white/5 bg-white dark:bg-white/5 text-slate-900 dark:text-white outline-none text-xs"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] uppercase text-slate-400">Label (e.g. Years Experience)</label>
                      <input
                        type="text"
                        value={stat.label}
                        onChange={(e) => handleStatChange(idx, 'label', e.target.value)}
                        className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-white/5 bg-white dark:bg-white/5 text-slate-900 dark:text-white outline-none text-xs"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4 border-t border-slate-200 dark:border-white/5 pt-6 mt-4">
              <button
                type="submit"
                disabled={saveStatus['hero.json'] === 'saving'}
                className="px-6 py-3 bg-industrial-orange hover:bg-industrial-orange-light text-white font-bold rounded-xl shadow-3d-orange flex items-center gap-2 cursor-pointer"
              >
                <Save className="w-5 h-5" />
                {saveStatus['hero.json'] === 'saving' ? 'Saving Changes...' : 'Save Settings'}
              </button>
              {saveStatus['hero.json'] === 'success' && (
                <span className="text-xs text-green-500 font-semibold animate-pulse">Saved successfully! Reflects immediately.</span>
              )}
            </div>
          </form>
        )}

        {/* -------------------- TAB: SERVICES -------------------- */}
        {activeTab === 'services' && (
          <div className="flex flex-col gap-6">
            {editingIndex?.type === 'services' ? (
              /* Services Form Editor */
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSaveEdit('services', 'services.json', services, setServices);
                }}
                className="flex flex-col gap-6 max-w-xl text-sm font-semibold"
              >
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-slate-400 uppercase tracking-wider">Service Title *</label>
                  <input
                    type="text"
                    required
                    value={editingItem.title}
                    onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                    className="px-4 py-3 rounded-xl border border-slate-200 dark:border-white/5 bg-white dark:bg-white/5 text-slate-905 dark:text-white outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-slate-400 uppercase tracking-wider">Short Description *</label>
                  <input
                    type="text"
                    required
                    value={editingItem.description}
                    onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                    className="px-4 py-3 rounded-xl border border-slate-200 dark:border-white/5 bg-white dark:bg-white/5 text-slate-905 dark:text-white outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-slate-400 uppercase tracking-wider">Detailed Description *</label>
                  <textarea
                    required
                    rows={4}
                    value={editingItem.details}
                    onChange={(e) => setEditingItem({ ...editingItem, details: e.target.value })}
                    className="px-4 py-3 rounded-xl border border-slate-200 dark:border-white/5 bg-white dark:bg-white/5 text-slate-905 dark:text-white outline-none resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs text-slate-400 uppercase tracking-wider">Lucide Icon Component Name *</label>
                    <input
                      type="text"
                      required
                      value={editingItem.icon}
                      onChange={(e) => setEditingItem({ ...editingItem, icon: e.target.value })}
                      placeholder="e.g. Warehouse, Layers, Hammer"
                      className="px-4 py-3 rounded-xl border border-slate-200 dark:border-white/5 bg-white dark:bg-white/5 text-slate-905 dark:text-white outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs text-slate-400 uppercase tracking-wider">Unique URL ID (slug) *</label>
                    <input
                      type="text"
                      required
                      value={editingItem.id}
                      onChange={(e) => setEditingItem({ ...editingItem, id: e.target.value.toLowerCase().replace(/ /g, '-') })}
                      className="px-4 py-3 rounded-xl border border-slate-200 dark:border-white/5 bg-white dark:bg-white/5 text-slate-905 dark:text-white outline-none"
                    />
                  </div>
                </div>

                {/* Features input wrapper */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-slate-400 uppercase tracking-wider">Key Features (comma-separated)</label>
                  <input
                    type="text"
                    value={editingItem.features?.join(', ') || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, features: e.target.value.split(',').map(s => s.trim()).filter(s => s !== '') })}
                    placeholder="Feature 1, Feature 2, Feature 3"
                    className="px-4 py-3 rounded-xl border border-slate-200 dark:border-white/5 bg-white dark:bg-white/5 text-slate-905 dark:text-white outline-none"
                  />
                </div>

                <div className="flex items-center gap-4 border-t border-slate-200 dark:border-white/5 pt-6 mt-4">
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-industrial-orange hover:bg-industrial-orange-light text-white font-bold rounded-xl shadow-3d-orange flex items-center gap-2 cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    Save Service
                  </button>
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    className="px-5 py-2.5 border border-slate-205 dark:border-white/5 text-slate-600 dark:text-slate-450 text-xs font-bold rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              /* Services List manager table */
              <div className="flex flex-col gap-6">
                <div>
                  <button
                    onClick={() => handleStartEdit('services', -1, { id: '', title: '', description: '', icon: 'Layers', image: '', features: [], details: '' })}
                    className="px-5 py-2.5 bg-industrial-orange hover:bg-industrial-orange-light text-white text-xs font-bold rounded-xl shadow-3d-orange flex items-center gap-2 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    Add Service
                  </button>
                </div>

                <div className="overflow-x-auto border border-slate-200 dark:border-white/5 rounded-2xl bg-white dark:bg-industrial-gray shadow-md">
                  <table className="w-full text-left text-xs md:text-sm border-collapse">
                    <thead className="bg-slate-50 dark:bg-white/5 border-b border-slate-205 dark:border-white/5 font-mono text-slate-900 dark:text-white uppercase tracking-wider">
                      <tr>
                        <th className="p-4 font-bold">Service Title</th>
                        <th className="p-4 font-bold">Icon Name</th>
                        <th className="p-4 font-bold text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-white/5 font-semibold text-slate-700 dark:text-slate-350">
                      {services.map((item, idx) => (
                        <tr key={item.id} className="hover:bg-slate-50/50 dark:hover:bg-white/1">
                          <td className="p-4">{item.title}</td>
                          <td className="p-4 font-mono text-slate-500">{item.icon}</td>
                          <td className="p-4 text-right flex items-center justify-end gap-2">
                            <button
                              onClick={() => handleStartEdit('services', idx, item)}
                              className="p-2 bg-slate-100 hover:bg-industrial-orange hover:text-white dark:bg-white/5 rounded-lg text-slate-600 dark:text-slate-400 transition-colors cursor-pointer"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteItem(idx, 'services.json', services, setServices)}
                              className="p-2 bg-slate-100 hover:bg-red-500 hover:text-white dark:bg-white/5 rounded-lg text-slate-650 dark:text-slate-450 transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* -------------------- TAB: PROJECTS -------------------- */}
        {activeTab === 'projects' && (
          <div className="flex flex-col gap-6">
            {editingIndex?.type === 'projects' ? (
              /* Projects Form Editor */
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSaveEdit('projects', 'projects.json', projects, setProjects);
                }}
                className="flex flex-col gap-6 max-w-xl text-sm font-semibold"
              >
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-slate-400 uppercase tracking-wider">Project Title *</label>
                  <input
                    type="text"
                    required
                    value={editingItem.title}
                    onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                    className="px-4 py-3 rounded-xl border border-slate-200 dark:border-white/5 bg-white dark:bg-white/5 text-slate-905 dark:text-white outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-slate-400 uppercase tracking-wider">Short Description *</label>
                  <textarea
                    required
                    rows={3}
                    value={editingItem.description}
                    onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                    className="px-4 py-3 rounded-xl border border-slate-200 dark:border-white/5 bg-white dark:bg-white/5 text-slate-905 dark:text-white outline-none resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs text-slate-400 uppercase tracking-wider">Category *</label>
                    <select
                      value={editingItem.category}
                      onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                      className="px-4 py-3 rounded-xl border border-slate-200 dark:border-white/5 bg-white dark:bg-white/5 text-slate-905 dark:text-white outline-none cursor-pointer"
                    >
                      <option value="Factory">Factory</option>
                      <option value="Warehouse">Warehouse</option>
                      <option value="Textile">Textile</option>
                      <option value="Logistics">Logistics</option>
                      <option value="Cold Storage">Cold Storage</option>
                      <option value="Automobile">Automobile</option>
                      <option value="Industrial">Industrial</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs text-slate-400 uppercase tracking-wider">Unique ID (slug) *</label>
                    <input
                      type="text"
                      required
                      value={editingItem.id}
                      onChange={(e) => setEditingItem({ ...editingItem, id: e.target.value.toLowerCase().replace(/ /g, '-') })}
                      className="px-4 py-3 rounded-xl border border-slate-200 dark:border-white/5 bg-white dark:bg-white/5 text-slate-905 dark:text-white outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs text-slate-400 uppercase tracking-wider">Client Name *</label>
                    <input
                      type="text"
                      required
                      value={editingItem.client}
                      onChange={(e) => setEditingItem({ ...editingItem, client: e.target.value })}
                      className="px-4 py-3 rounded-xl border border-slate-200 dark:border-white/5 bg-white dark:bg-white/5 text-slate-905 dark:text-white outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs text-slate-400 uppercase tracking-wider">Location *</label>
                    <input
                      type="text"
                      required
                      value={editingItem.location}
                      onChange={(e) => setEditingItem({ ...editingItem, location: e.target.value })}
                      placeholder="e.g. Chennai, TN"
                      className="px-4 py-3 rounded-xl border border-slate-200 dark:border-white/5 bg-white dark:bg-white/5 text-slate-905 dark:text-white outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs text-slate-400 uppercase tracking-wider">Completion Year *</label>
                    <input
                      type="text"
                      required
                      value={editingItem.completionYear}
                      onChange={(e) => setEditingItem({ ...editingItem, completionYear: e.target.value })}
                      placeholder="e.g. 2026"
                      className="px-4 py-3 rounded-xl border border-slate-200 dark:border-white/5 bg-white dark:bg-white/5 text-slate-905 dark:text-white outline-none"
                    />
                  </div>
                </div>

                {/* Features input */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-slate-400 uppercase tracking-wider">Project Scope / Features (comma-separated)</label>
                  <input
                    type="text"
                    value={editingItem.features?.join(', ') || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, features: e.target.value.split(',').map(s => s.trim()).filter(s => s !== '') })}
                    placeholder="Feature 1, Feature 2, Feature 3"
                    className="px-4 py-3 rounded-xl border border-slate-200 dark:border-white/5 bg-white dark:bg-white/5 text-slate-905 dark:text-white outline-none"
                  />
                </div>

                <div className="flex items-center gap-4 border-t border-slate-200 dark:border-white/5 pt-6 mt-4">
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-industrial-orange hover:bg-industrial-orange-light text-white font-bold rounded-xl shadow-3d-orange flex items-center gap-2 cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    Save Project
                  </button>
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    className="px-5 py-2.5 border border-slate-205 dark:border-white/5 text-slate-600 dark:text-slate-450 text-xs font-bold rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              /* Projects list manager table */
              <div className="flex flex-col gap-6">
                <div>
                  <button
                    onClick={() => handleStartEdit('projects', -1, { id: '', title: '', category: 'Factory', image: '', description: '', location: '', client: '', completionYear: '2026', features: [], gallery: [] })}
                    className="px-5 py-2.5 bg-industrial-orange hover:bg-industrial-orange-light text-white text-xs font-bold rounded-xl shadow-3d-orange flex items-center gap-2 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    Add Project
                  </button>
                </div>

                <div className="overflow-x-auto border border-slate-200 dark:border-white/5 rounded-2xl bg-white dark:bg-industrial-gray shadow-md">
                  <table className="w-full text-left text-xs md:text-sm border-collapse">
                    <thead className="bg-slate-50 dark:bg-white/5 border-b border-slate-205 dark:border-white/5 font-mono text-slate-900 dark:text-white uppercase tracking-wider">
                      <tr>
                        <th className="p-4 font-bold">Project Name</th>
                        <th className="p-4 font-bold">Category</th>
                        <th className="p-4 font-bold">Client</th>
                        <th className="p-4 font-bold text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-white/5 font-semibold text-slate-700 dark:text-slate-350">
                      {projects.map((item, idx) => (
                        <tr key={item.id} className="hover:bg-slate-50/50 dark:hover:bg-white/1">
                          <td className="p-4">{item.title}</td>
                          <td className="p-4"><span className="px-2 py-0.5 rounded bg-industrial-orange/10 text-industrial-orange text-[10px] font-bold uppercase">{item.category}</span></td>
                          <td className="p-4 text-slate-500">{item.client}</td>
                          <td className="p-4 text-right flex items-center justify-end gap-2">
                            <button
                              onClick={() => handleStartEdit('projects', idx, item)}
                              className="p-2 bg-slate-100 hover:bg-industrial-orange hover:text-white dark:bg-white/5 rounded-lg text-slate-600 dark:text-slate-400 transition-colors cursor-pointer"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteItem(idx, 'projects.json', projects, setProjects)}
                              className="p-2 bg-slate-100 hover:bg-red-500 hover:text-white dark:bg-white/5 rounded-lg text-slate-655 dark:text-slate-450 transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* -------------------- TAB: CONTACT INQUIRIES -------------------- */}
        {activeTab === 'contacts' && (
          <div className="flex flex-col gap-6">
            {/* Search filter */}
            <div className="relative max-w-sm w-full">
              <input
                type="text"
                placeholder="Search messages..."
                value={contactSearch}
                onChange={(e) => setContactSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-250 dark:border-white/5 bg-white dark:bg-white/5 text-xs font-semibold outline-none focus:border-industrial-orange transition-colors dark:text-white"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>

            {filteredContacts.length === 0 ? (
              <div className="text-center py-20 text-slate-500 dark:text-slate-450 border border-dashed border-slate-250 dark:border-white/5 rounded-3xl">
                No inquiries recorded in database.
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {filteredContacts.map((c, idx) => (
                  <GlowCard key={c.id} className="p-6 border border-slate-200 dark:border-white/5 flex flex-col gap-4 text-xs font-semibold">
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-2 border-b border-slate-200 dark:border-white/5 pb-3">
                      <div>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white">{c.name}</h3>
                        <p className="text-slate-405 font-mono text-[10px]">{c.email} | {c.phone}</p>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400 shrink-0">
                        {new Date(c.timestamp).toLocaleString()}
                      </span>
                    </div>

                    <div className="flex flex-col gap-3 font-medium">
                      {c.serviceInterest && (
                        <div>
                          <span className="text-[9px] uppercase font-mono text-slate-400 block">Interest Service</span>
                          <span className="px-2 py-0.5 rounded bg-industrial-orange/15 text-industrial-orange text-[9px] font-bold uppercase border border-industrial-orange/20 inline-block mt-0.5">
                            {c.serviceInterest}
                          </span>
                        </div>
                      )}
                      
                      <div>
                        <span className="text-[9px] uppercase font-mono text-slate-400 block mb-1">Subject</span>
                        <span className="text-slate-800 dark:text-white font-bold">{c.subject}</span>
                      </div>

                      <div>
                        <span className="text-[9px] uppercase font-mono text-slate-400 block mb-1">Message Description</span>
                        <p className="p-3 bg-slate-50 dark:bg-white/3 rounded-xl border border-slate-200 dark:border-white/5 text-slate-650 dark:text-slate-350 leading-relaxed font-semibold">
                          {c.message}
                        </p>
                      </div>
                    </div>

                    <div className="flex justify-end pt-2">
                      <button
                        onClick={async () => {
                          if (window.confirm('Delete this inquiry?')) {
                            const updated = contacts.filter(x => x.id !== c.id);
                            setContacts(updated);
                            await saveFile('contacts.json', updated);
                          }
                        }}
                        className="flex items-center gap-1.5 py-1.5 px-3 rounded-lg hover:bg-red-500 hover:text-white text-red-500 border border-transparent hover:border-red-500 font-bold text-[10px] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete Request
                      </button>
                    </div>
                  </GlowCard>
                ))}
              </div>
            )}
          </div>
        )}

        {/* -------------------- TAB: JOB APPLICATIONS -------------------- */}
        {activeTab === 'applications' && (
          <div className="flex flex-col gap-6">
            {/* Search filter */}
            <div className="relative max-w-sm w-full">
              <input
                type="text"
                placeholder="Search candidates..."
                value={appSearch}
                onChange={(e) => setAppSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-250 dark:border-white/5 bg-white dark:bg-white/5 text-xs font-semibold outline-none focus:border-industrial-orange transition-colors dark:text-white"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>

            {filteredApps.length === 0 ? (
              <div className="text-center py-20 text-slate-500 dark:text-slate-450 border border-dashed border-slate-250 dark:border-white/5 rounded-3xl">
                No job applications received yet.
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {filteredApps.map((app, idx) => (
                  <GlowCard key={app.id} className="p-6 border border-slate-200 dark:border-white/5 flex flex-col gap-4 text-xs font-semibold">
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-2 border-b border-slate-200 dark:border-white/5 pb-3">
                      <div>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white">{app.name}</h3>
                        <p className="text-slate-405 font-mono text-[10px]">{app.email} | {app.phone}</p>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400 shrink-0">
                        {new Date(app.timestamp).toLocaleString()}
                      </span>
                    </div>

                    <div className="flex flex-col gap-3 font-medium">
                      <div>
                        <span className="text-[9px] uppercase font-mono text-slate-400 block">Applied Position</span>
                        <span className="px-2 py-0.5 rounded bg-industrial-orange/15 text-industrial-orange text-[9px] font-bold uppercase border border-industrial-orange/20 inline-block mt-0.5">
                          {app.jobTitle}
                        </span>
                      </div>

                      {app.coverLetter && (
                        <div>
                          <span className="text-[9px] uppercase font-mono text-slate-400 block mb-1">Cover Letter</span>
                          <p className="p-3 bg-slate-50 dark:bg-white/3 rounded-xl border border-slate-200 dark:border-white/5 text-slate-650 dark:text-slate-350 leading-relaxed font-semibold">
                            {app.coverLetter}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="flex justify-between items-center pt-2">
                      <a
                        href={app.resumeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 py-1.5 px-3.5 bg-industrial-orange hover:bg-industrial-orange-light text-white text-[10px] font-bold rounded-lg shadow-sm transition-colors cursor-pointer"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        View Attached CV
                      </a>

                      <button
                        onClick={async () => {
                          if (window.confirm('Delete this application entry?')) {
                            const updated = applications.filter(x => x.id !== app.id);
                            setApplications(updated);
                            await saveFile('applications.json', updated);
                          }
                        }}
                        className="flex items-center gap-1.5 py-1.5 px-3 text-red-500 hover:bg-red-500 hover:text-white border border-transparent hover:border-red-500 font-bold text-[10px] transition-colors rounded-lg cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete Application
                      </button>
                    </div>
                  </GlowCard>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Informative notification fallback for other tabs */}
        {!['dashboard', 'hero_stats', 'services', 'projects', 'contacts', 'applications'].includes(activeTab) && (
          <div className="p-6 bg-slate-50 dark:bg-white/3 rounded-2xl border border-slate-200 dark:border-white/5 text-center text-slate-500 py-16">
            <Settings className="w-10 h-10 mx-auto text-slate-400 mb-3 animate-spin" />
            <p className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              Module editor under local preparation
            </p>
            <p className="text-xs text-slate-400 max-w-sm mx-auto mt-2 leading-relaxed">
              This data module is successfully wired and readable via local file api GET. Run operations inside active modules above.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
