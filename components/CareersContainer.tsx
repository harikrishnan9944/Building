'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { JobListing } from '@/types';
import GlowCard from '@/components/ui/GlowCard';
import { Briefcase, MapPin, Calendar, FileText, CheckCircle2, Upload, AlertCircle, Check, X } from 'lucide-react';

interface CareersContainerProps {
  initialJobs: JobListing[];
}

export default function CareersContainer({ initialJobs }: CareersContainerProps) {
  const [jobs] = useState<JobListing[]>(initialJobs);
  const [activeJob, setActiveJob] = useState<JobListing | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    coverLetter: '',
  });
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setResumeFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeJob || !resumeFile) {
      setErrorMsg('Please upload your resume (PDF/Word).');
      setStatus('error');
      return;
    }

    setStatus('loading');
    setErrorMsg('');

    try {
      // 1. Upload Resume file
      const uploadFormData = new FormData();
      uploadFormData.append('file', resumeFile);

      const uploadRes = await fetch('/api/upload', {
        method: 'POST',
        body: uploadFormData,
      });

      const uploadData = await uploadRes.json();
      if (!uploadRes.ok || !uploadData.url) {
        throw new Error(uploadData.error || 'Failed to upload resume file.');
      }

      // 2. Submit Application Details
      const applicationRes = await fetch('/api/careers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobId: activeJob.id,
          jobTitle: activeJob.title,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          coverLetter: formData.coverLetter,
          resumeUrl: uploadData.url,
        }),
      });

      const applicationData = await applicationRes.json();
      if (!applicationRes.ok) {
        throw new Error(applicationData.error || 'Failed to submit application details.');
      }

      setStatus('success');
      setFormData({ name: '', email: '', phone: '', coverLetter: '' });
      setResumeFile(null);
      
      // Close modal after success prompt
      setTimeout(() => {
        setStatus('idle');
        setActiveJob(null);
      }, 3000);

    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'An error occurred during submission.');
      setStatus('error');
    }
  };

  return (
    <div className="flex flex-col gap-12 max-w-4xl mx-auto">
      {/* Job Openings List */}
      <div className="flex flex-col gap-6">
        {jobs.map((job) => (
          <GlowCard key={job.id} className="p-8 border border-slate-205 dark:border-white/5 flex flex-col gap-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex gap-4">
                <div className="p-3 bg-industrial-orange/10 text-industrial-orange rounded-xl border border-industrial-orange/20 shrink-0 self-start">
                  <Briefcase className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold uppercase text-slate-900 dark:text-white mb-1 tracking-wide">
                    {job.title}
                  </h2>
                  <div className="flex flex-wrap gap-4 text-xs font-mono text-slate-450 dark:text-slate-400">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-industrial-orange" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-industrial-orange" />
                      {job.type}
                    </span>
                    <span className="font-semibold text-industrial-orange uppercase">
                      EXP: {job.experience}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setActiveJob(job)}
                className="px-6 py-2.5 bg-industrial-orange hover:bg-industrial-orange-light text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-3d-orange shrink-0 self-start md:self-auto transition-transform hover:scale-[1.03] cursor-pointer"
              >
                Apply Now
              </button>
            </div>

            <div className="border-t border-slate-200 dark:border-white/5 pt-6 flex flex-col gap-4">
              <p className="text-xs text-slate-550 dark:text-slate-400 leading-relaxed font-medium">
                {job.description}
              </p>
              
              <div>
                <h3 className="font-bold text-slate-905 dark:text-white uppercase text-xs mb-2.5 tracking-wide">
                  Requirements & Profile:
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {job.requirements.slice(0, 4).map((req, rIdx) => (
                    <li key={rIdx} className="flex items-start gap-1.5">
                      <Check className="w-3.5 h-3.5 text-industrial-orange shrink-0 mt-0.5" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </GlowCard>
        ))}
      </div>

      {/* Application Form Drawer Modal */}
      <AnimatePresence>
        {activeJob && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-950/70 backdrop-blur-md">
            {/* Modal backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 cursor-pointer"
              onClick={() => { if (status !== 'loading') setActiveJob(null); }}
            />

            {/* Modal content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-xl bg-white dark:bg-industrial-gray rounded-3xl border border-slate-200 dark:border-white/8 shadow-2xl p-6 md:p-8 overflow-hidden z-10"
            >
              <div className="steel-texture absolute inset-0 opacity-5 pointer-events-none rounded-3xl" />
              
              {/* Close button */}
              <button
                onClick={() => setActiveJob(null)}
                disabled={status === 'loading'}
                className="absolute top-4 right-4 p-2 rounded-lg bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-450 hover:bg-industrial-orange hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative z-10">
                <div className="mb-6">
                  <span className="text-[10px] font-mono font-bold text-industrial-orange uppercase tracking-widest block mb-1">
                    CANDIDATE PORTAL
                  </span>
                  <h3 className="text-xl md:text-2xl font-black uppercase text-slate-900 dark:text-white leading-tight">
                    Apply: {activeJob.title}
                  </h3>
                  <p className="text-xs text-slate-400 font-mono mt-1 uppercase">
                    {activeJob.department} · {activeJob.location}
                  </p>
                </div>

                {status === 'success' ? (
                  <div className="py-10 text-center flex flex-col items-center gap-4 text-green-500">
                    <div className="p-4 bg-green-500/10 rounded-full border border-green-500/30">
                      <CheckCircle2 className="w-12 h-12" />
                    </div>
                    <h4 className="font-bold text-lg uppercase tracking-wide">Application Submitted!</h4>
                    <p className="text-xs text-slate-450 max-w-xs leading-relaxed font-semibold">
                      Your files have been saved locally in the database. Our HR department will review your application soon.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-sm font-semibold">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs text-slate-600 dark:text-slate-400 uppercase tracking-wider">Full Name *</label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleInputChange}
                          disabled={status === 'loading'}
                          className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-white/5 outline-none focus:border-industrial-orange text-slate-900 dark:text-white"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs text-slate-600 dark:text-slate-400 uppercase tracking-wider">Email Address *</label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                          disabled={status === 'loading'}
                          className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-white/5 outline-none focus:border-industrial-orange text-slate-900 dark:text-white"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs text-slate-600 dark:text-slate-400 uppercase tracking-wider">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        disabled={status === 'loading'}
                        placeholder="e.g. +91 98765 43210"
                        className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-white/5 outline-none focus:border-industrial-orange text-slate-900 dark:text-white"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs text-slate-600 dark:text-slate-400 uppercase tracking-wider">Cover Letter Summary</label>
                      <textarea
                        name="coverLetter"
                        rows={3}
                        value={formData.coverLetter}
                        onChange={handleInputChange}
                        disabled={status === 'loading'}
                        placeholder="Briefly state why you fit this role..."
                        className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-white/5 outline-none focus:border-industrial-orange text-slate-900 dark:text-white resize-none"
                      />
                    </div>

                    {/* File Upload box */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs text-slate-600 dark:text-slate-400 uppercase tracking-wider">Attach Resume (PDF/Word) *</label>
                      <div className="relative border-2 border-dashed border-slate-200 dark:border-white/10 rounded-2xl p-4 text-center hover:border-industrial-orange transition-all">
                        <input
                          type="file"
                          accept=".pdf,.doc,.docx"
                          required
                          onChange={handleFileChange}
                          disabled={status === 'loading'}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                        <div className="flex flex-col items-center gap-1.5">
                          <Upload className="w-6 h-6 text-industrial-orange animate-pulse" />
                          <span className="text-xs text-slate-500 dark:text-slate-400">
                            {resumeFile ? resumeFile.name : 'Click or drag file here to upload'}
                          </span>
                          <span className="text-[10px] text-slate-400 font-mono">Max size: 5MB (PDF/DOCX)</span>
                        </div>
                      </div>
                    </div>

                    {status === 'error' && (
                      <div className="p-3.5 bg-red-500/10 rounded-xl border border-red-500/30 text-red-500 text-xs font-semibold flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    <div className="flex items-center justify-end gap-3 mt-4 border-t border-slate-200 dark:border-white/5 pt-4">
                      <button
                        type="button"
                        onClick={() => setActiveJob(null)}
                        disabled={status === 'loading'}
                        className="px-5 py-2.5 rounded-xl border border-slate-205 dark:border-white/5 text-slate-600 dark:text-slate-400 text-xs font-bold hover:bg-slate-100 dark:hover:bg-white/5 transition-colors cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={status === 'loading'}
                        className="px-6 py-2.5 bg-industrial-orange hover:bg-industrial-orange-light text-white text-xs font-bold rounded-xl shadow-3d-orange flex items-center gap-2 cursor-pointer disabled:opacity-50"
                      >
                        {status === 'loading' ? 'Submitting Application...' : 'Submit Application'}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
