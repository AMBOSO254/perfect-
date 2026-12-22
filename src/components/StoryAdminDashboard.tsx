import React, { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  CheckCircle2,
  Edit3,
  Eye,
  EyeOff,
  FileSpreadsheet,
  FileText,
  Film,
  ImagePlus,
  KeyRound,
  Lock,
  Plus,
  RotateCcw,
  Save,
  ShieldCheck,
  Star,
  Trash2,
  UploadCloud,
  X,
} from 'lucide-react';
import {
  StoryHighlightStat,
  StoryMediaItem,
  StoryMediaType,
  SuccessStory,
} from '../types/wellness';
import {
  createEmptyStory,
  deleteMediaBlob,
  getAdminPin,
  resetStoriesToDefault,
  saveMediaFile,
  saveStories,
  setAdminPin,
} from '../utils/storyStorage';
import { ResolvedImage } from './ResolvedMedia';
import { SuccessStoryViewer } from './SuccessStoryViewer';

interface StoryAdminDashboardProps {
  stories: SuccessStory[];
  onStoriesChange: (stories: SuccessStory[]) => void;
  onBackToOpportunity: () => void;
  initialEditStoryId?: string | null;
  initialCreateNew?: boolean;
}

function inferMediaType(file: File): StoryMediaType {
  const lower = file.name.toLowerCase();
  if (file.type.startsWith('video/') || lower.endsWith('.mp4') || lower.endsWith('.webm') || lower.endsWith('.mov')) {
    return 'video';
  }
  if (file.type === 'application/pdf' || lower.endsWith('.pdf')) {
    return 'pdf';
  }
  if (lower.endsWith('.pptx') || lower.endsWith('.ppt')) {
    return 'pptx';
  }
  return 'photo';
}

export const StoryAdminDashboard: React.FC<StoryAdminDashboardProps> = ({
  stories,
  onStoriesChange,
  onBackToOpportunity,
  initialEditStoryId = null,
  initialCreateNew = false,
}) => {
  const [unlocked, setUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [showPinSettings, setShowPinSettings] = useState(false);
  const [newPinInput, setNewPinInput] = useState('');

  const [editingStory, setEditingStory] = useState<SuccessStory | null>(() => {
    if (initialCreateNew) {
      return createEmptyStory(stories.length + 1);
    }
    if (initialEditStoryId) {
      return stories.find((s) => s.id === initialEditStoryId) ?? null;
    }
    return null;
  });

  const [previewStory, setPreviewStory] = useState<SuccessStory | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadingCount, setUploadingCount] = useState(0);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [milestonesText, setMilestonesText] = useState<string>('');
  const [defaultUploadType, setDefaultUploadType] = useState<StoryMediaType>('photo');

  const multiFileInputRef = useRef<HTMLInputElement | null>(null);
  const profilePhotoInputRef = useRef<HTMLInputElement | null>(null);
  const beforePhotoInputRef = useRef<HTMLInputElement | null>(null);
  const afterPhotoInputRef = useRef<HTMLInputElement | null>(null);

  const notify = (msg: string) => {
    setStatusMessage(msg);
    window.setTimeout(() => setStatusMessage(null), 3500);
  };

  const openEditor = (story: SuccessStory) => {
    setEditingStory({
      ...story,
      highlights: story.highlights ? [...story.highlights] : [],
      media: story.media ? [...story.media] : [],
      beforeAfter: story.beforeAfter ?? {
        enabled: false,
        beforeImage: '',
        afterImage: '',
        beforeLabel: 'Before Joining',
        afterLabel: 'Journey Milestone',
        beforeDescription: '',
        afterDescription: '',
        transformationStory: '',
        milestones: [],
      },
    });
    setMilestonesText((story.beforeAfter?.milestones ?? []).join('\n'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === getAdminPin()) {
      setUnlocked(true);
      setPinError('');
    } else {
      setPinError('Incorrect admin passcode. Please try again.');
    }
  };

  const commitStories = (next: SuccessStory[], message?: string) => {
    const sorted = [...next]
      .sort((a, b) => a.order - b.order)
      .map((s, idx) => ({ ...s, order: idx + 1 }));
    saveStories(sorted);
    onStoriesChange(sorted);
    if (message) notify(message);
  };

  const handleSaveEditor = (targetStatus?: 'published' | 'draft') => {
    if (!editingStory) return;
    if (!editingStory.fullName.trim()) {
      notify('Please enter the person’s full name before saving.');
      return;
    }

    const cleanedMilestones = milestonesText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const savedStory: SuccessStory = {
      ...editingStory,
      fullName: editingStory.fullName.trim(),
      storyTitle: editingStory.storyTitle.trim() || `${editingStory.fullName.trim()}’s Journey`,
      status: targetStatus ?? (editingStory.status === 'slot' ? 'draft' : editingStory.status),
      beforeAfter: editingStory.beforeAfter
        ? {
            ...editingStory.beforeAfter,
            milestones: cleanedMilestones,
          }
        : undefined,
      updatedAt: new Date().toISOString(),
    };

    const exists = stories.some((s) => s.id === savedStory.id);
    const updatedList = exists
      ? stories.map((s) => (s.id === savedStory.id ? savedStory : s))
      : [...stories, savedStory];

    commitStories(
      updatedList,
      savedStory.status === 'published'
        ? `Published "${savedStory.fullName}" live to Success Stories.`
        : `Saved "${savedStory.fullName}" as a draft.`
    );
    setEditingStory(null);
  };

  const handleTogglePublish = (story: SuccessStory) => {
    if (story.status === 'slot') {
      openEditor(story);
      return;
    }
    const nextStatus = story.status === 'published' ? 'draft' : 'published';
    commitStories(
      stories.map((s) =>
        s.id === story.id
          ? { ...s, status: nextStatus, updatedAt: new Date().toISOString() }
          : s
      ),
      nextStatus === 'published'
        ? `"${story.fullName}" is now published.`
        : `"${story.fullName}" moved back to draft.`
    );
  };

  const handleToggleFeatured = (story: SuccessStory) => {
    commitStories(
      stories.map((s) =>
        s.id === story.id ? { ...s, featured: !s.featured } : s
      ),
      !story.featured
        ? `"${story.fullName}" marked as featured.`
        : `"${story.fullName}" removed from featured.`
    );
  };

  const handleReorder = (storyId: string, direction: 'up' | 'down') => {
    const ordered = [...stories].sort((a, b) => a.order - b.order);
    const idx = ordered.findIndex((s) => s.id === storyId);
    const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (idx < 0 || swapIdx < 0 || swapIdx >= ordered.length) return;
    const temp = ordered[idx];
    ordered[idx] = ordered[swapIdx];
    ordered[swapIdx] = temp;
    commitStories(
      ordered.map((s, i) => ({ ...s, order: i + 1 })),
      'Story order updated.'
    );
  };

  const handleDeleteStory = async (story: SuccessStory) => {
    if (story.profilePhoto.startsWith('idb://')) {
      await deleteMediaBlob(story.profilePhoto);
    }
    for (const m of story.media) {
      if (m.url.startsWith('idb://')) {
        await deleteMediaBlob(m.url);
      }
    }
    const next = stories.filter((s) => s.id !== story.id);
    commitStories(next, `Deleted "${story.fullName}".`);
    setConfirmDeleteId(null);
  };

  const handleProfilePhotoUpload = async (file: File | undefined) => {
    if (!file || !editingStory) return;
    setUploadingCount((c) => c + 1);
    try {
      const url = await saveMediaFile(file);
      setEditingStory((prev) => (prev ? { ...prev, profilePhoto: url } : null));
      notify('Profile photo uploaded.');
    } finally {
      setUploadingCount((c) => Math.max(0, c - 1));
    }
  };

  const handleBeforeAfterUpload = async (
    side: 'before' | 'after',
    file: File | undefined
  ) => {
    if (!file || !editingStory) return;
    setUploadingCount((c) => c + 1);
    try {
      const url = await saveMediaFile(file);
      setEditingStory((prev) => {
        if (!prev) return null;
        const current = prev.beforeAfter ?? {
          enabled: true,
          beforeImage: '',
          afterImage: '',
          beforeLabel: 'Before Joining',
          afterLabel: 'Journey Milestone',
          beforeDescription: '',
          afterDescription: '',
          transformationStory: '',
          milestones: [],
        };
        return {
          ...prev,
          beforeAfter: {
            ...current,
            enabled: true,
            [side === 'before' ? 'beforeImage' : 'afterImage']: url,
          },
        };
      });
      notify(`${side === 'before' ? 'Before' : 'After'} photo uploaded.`);
    } finally {
      setUploadingCount((c) => Math.max(0, c - 1));
    }
  };

  const handleUploadMediaFiles = async (files: FileList | File[]) => {
    if (!editingStory) return;
    const list = Array.from(files);
    if (list.length === 0) return;
    setUploadingCount((c) => c + list.length);
    const added: StoryMediaItem[] = [];
    try {
      for (const file of list) {
        const url = await saveMediaFile(file);
        const inferred = inferMediaType(file);
        const type: StoryMediaType =
          inferred === 'photo' ? defaultUploadType : inferred;
        added.push({
          id: `media-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          type,
          url,
          name: file.name,
          caption: '',
          order: editingStory.media.length + added.length + 1,
        });
      }
      setEditingStory((prev) =>
        prev ? { ...prev, media: [...prev.media, ...added] } : null
      );
      notify(`Uploaded ${added.length} file${added.length > 1 ? 's' : ''}.`);
    } finally {
      setUploadingCount((c) => Math.max(0, c - list.length));
    }
  };

  const handleMoveMedia = (mediaId: string, dir: 'up' | 'down') => {
    if (!editingStory) return;
    const ordered = [...editingStory.media].sort((a, b) => a.order - b.order);
    const idx = ordered.findIndex((m) => m.id === mediaId);
    const swapIdx = dir === 'up' ? idx - 1 : idx + 1;
    if (idx < 0 || swapIdx < 0 || swapIdx >= ordered.length) return;
    const tmp = ordered[idx];
    ordered[idx] = ordered[swapIdx];
    ordered[swapIdx] = tmp;
    setEditingStory({
      ...editingStory,
      media: ordered.map((m, i) => ({ ...m, order: i + 1 })),
    });
  };

  const handleRemoveMedia = async (item: StoryMediaItem) => {
    if (!editingStory) return;
    if (item.url.startsWith('idb://')) {
      await deleteMediaBlob(item.url);
    }
    setEditingStory({
      ...editingStory,
      media: editingStory.media
        .filter((m) => m.id !== item.id)
        .map((m, idx) => ({ ...m, order: idx + 1 })),
    });
  };

  const handleAddHighlight = () => {
    if (!editingStory) return;
    const next: StoryHighlightStat = { label: '', value: '', note: '' };
    setEditingStory({
      ...editingStory,
      highlights: [...editingStory.highlights, next],
    });
  };

  // Passcode Lock Screen
  if (!unlocked) {
    return (
      <div className="relative z-10 max-w-xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <button
          type="button"
          onClick={onBackToOpportunity}
          className="inline-flex items-center gap-2 text-xs font-bold text-[#0D4F2C] hover:text-[#E3007B] mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Business Opportunity</span>
        </button>

        <div className="rounded-3xl bg-white border border-[#0D4F2C]/12 shadow-xl p-7 sm:p-10 space-y-6">
          <div className="w-12 h-12 rounded-2xl bg-[#0D4F2C] text-[#A2D824] flex items-center justify-center">
            <Lock className="w-6 h-6" />
          </div>
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#E3007B]">
              Protected Admin Area
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0D4F2C] mt-1">
              Success Story Management Dashboard
            </h1>
            <p className="text-sm text-[#0D4F2C]/75 mt-2 leading-relaxed">
              Enter your administrator passcode to add, edit, upload media, reorder, publish, or manage OQATA leader success stories.
            </p>
          </div>

          <form onSubmit={handleUnlock} className="space-y-4">
            <div>
              <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#0D4F2C]/70 mb-1.5">
                Admin Passcode
              </label>
              <input
                type="password"
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  setPinError('');
                }}
                placeholder="Enter passcode"
                className="w-full rounded-xl border border-[#0D4F2C]/20 bg-[#FCF8EE] px-4 py-3 text-sm font-medium text-[#0D4F2C] focus:outline-none focus:ring-2 focus:ring-[#E3007B]"
              />
              {pinError && (
                <p className="text-xs font-semibold text-[#E3007B] mt-1.5">
                  {pinError}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0D4F2C] hover:bg-[#093a20] text-white px-5 py-3 text-sm font-bold transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-[#A2D824]" />
              <span>Unlock Story Dashboard</span>
            </button>
          </form>

          <div className="rounded-2xl bg-[#FCF8EE] border border-[#0D4F2C]/10 p-4 text-xs text-[#0D4F2C]/75 space-y-1">
            <p>
              <strong className="text-[#0D4F2C]">Default demo passcode:</strong>{' '}
              <span className="font-mono font-bold text-[#0D4F2C]">OQATA2026</span>{' '}
              (you can change this inside the dashboard).
            </p>
            <p>
              Stories and uploaded photos, videos, PDFs, and PowerPoint files are stored locally in your browser so every feature works right away without external setup.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 rounded-3xl bg-[#0D4F2C] text-white p-6 sm:p-8 shadow-xl">
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={onBackToOpportunity}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#A2D824] hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Business Opportunity</span>
          </button>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Story Management Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-white/80">
            Manage the 7 initial story positions and add unlimited new IBO journeys, galleries, videos, PDFs, and PowerPoint presentations.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => openEditor(createEmptyStory(stories.length + 1))}
            className="inline-flex items-center gap-2 rounded-full bg-[#E3007B] hover:bg-[#c8006c] text-white px-5 py-2.5 text-xs sm:text-sm font-bold shadow-lg cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>+ Add Success Story</span>
          </button>
          <button
            type="button"
            onClick={() => setShowPinSettings((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/12 hover:bg-white/20 text-white px-4 py-2.5 text-xs font-semibold cursor-pointer"
          >
            <KeyRound className="w-3.5 h-3.5" />
            <span>Passcode</span>
          </button>
          <button
            type="button"
            onClick={() => setUnlocked(false)}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white px-4 py-2.5 text-xs font-semibold cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Lock</span>
          </button>
        </div>
      </div>

      {/* Status Toast */}
      {statusMessage && (
        <div className="flex items-center gap-2.5 rounded-2xl bg-[#A2D824]/25 border border-[#0D4F2C]/20 px-4 py-3 text-xs sm:text-sm font-semibold text-[#0D4F2C]">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-[#0D4F2C]" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* Passcode Settings Drawer */}
      {showPinSettings && (
        <div className="rounded-2xl bg-white border border-[#0D4F2C]/12 p-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex-1 max-w-sm space-y-1.5">
            <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#0D4F2C]/70">
              Update Admin Passcode (min 4 characters)
            </label>
            <input
              type="text"
              value={newPinInput}
              onChange={(e) => setNewPinInput(e.target.value)}
              placeholder="New passcode"
              className="w-full rounded-xl border border-[#0D4F2C]/20 bg-[#FCF8EE] px-3.5 py-2 text-sm text-[#0D4F2C]"
            />
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (newPinInput.trim().length < 4) {
                  notify('Passcode must be at least 4 characters.');
                  return;
                }
                setAdminPin(newPinInput);
                setNewPinInput('');
                setShowPinSettings(false);
                notify('Admin passcode updated.');
              }}
              className="rounded-full bg-[#0D4F2C] text-white px-4 py-2 text-xs font-bold cursor-pointer"
            >
              Save Passcode
            </button>
            <button
              type="button"
              onClick={() => setShowPinSettings(false)}
              className="rounded-full bg-[#0D4F2C]/8 text-[#0D4F2C] px-4 py-2 text-xs font-semibold cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Full Manual Story Editor */}
      {editingStory && (
        <div className="rounded-3xl bg-white border-2 border-[#0D4F2C]/15 shadow-xl p-5 sm:p-8 space-y-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#0D4F2C]/10">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#E3007B]">
                {stories.some((s) => s.id === editingStory.id)
                  ? editingStory.status === 'slot'
                    ? `Populating Slot #${editingStory.slotNumber}`
                    : 'Editing Story'
                  : 'Creating New Story'}
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0D4F2C]">
                {editingStory.fullName || 'New IBO Success Story'}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setPreviewStory(editingStory)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FCF8EE] border border-[#0D4F2C]/20 px-4 py-2 text-xs font-bold text-[#0D4F2C] cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Preview</span>
              </button>
              <button
                type="button"
                onClick={() => handleSaveEditor('draft')}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0D4F2C]/10 hover:bg-[#0D4F2C]/18 px-4 py-2 text-xs font-bold text-[#0D4F2C] cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save Draft</span>
              </button>
              <button
                type="button"
                onClick={() => handleSaveEditor('published')}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0D4F2C] hover:bg-[#093a20] px-4 py-2 text-xs font-bold text-white cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#A2D824]" />
                <span>Publish Live</span>
              </button>
              <button
                type="button"
                onClick={() => setEditingStory(null)}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#0D4F2C]/10 text-[#0D4F2C] cursor-pointer"
                aria-label="Close editor"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Basic Profile + Photo */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 space-y-3">
              <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#0D4F2C]/70">
                Profile Photo
              </label>
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#FCF8EE] border border-dashed border-[#0D4F2C]/25 relative">
                {editingStory.profilePhoto ? (
                  <ResolvedImage
                    src={editingStory.profilePhoto}
                    alt="Profile preview"
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-[#0D4F2C]/45 gap-2 p-4 text-center">
                    <ImagePlus className="w-7 h-7" />
                    <span className="text-xs font-medium">
                      Upload a clear portrait or cover photo
                    </span>
                  </div>
                )}
              </div>
              <input
                ref={profilePhotoInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleProfilePhotoUpload(e.target.files?.[0])}
              />
              <button
                type="button"
                onClick={() => profilePhotoInputRef.current?.click()}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#FCF8EE] border border-[#0D4F2C]/20 hover:border-[#E3007B] px-4 py-2 text-xs font-bold text-[#0D4F2C] cursor-pointer"
              >
                <UploadCloud className="w-4 h-4 text-[#E3007B]" />
                <span>
                  {editingStory.profilePhoto ? 'Replace Profile Photo' : 'Upload Profile Photo'}
                </span>
              </button>
              <label className="flex items-center gap-2 pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editingStory.featured}
                  onChange={(e) =>
                    setEditingStory({ ...editingStory, featured: e.target.checked })
                  }
                  className="rounded accent-[#E3007B]"
                />
                <span className="text-xs font-semibold text-[#0D4F2C]">
                  Highlight as a Featured Success Story
                </span>
              </label>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#0D4F2C]/70 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={editingStory.fullName}
                  onChange={(e) =>
                    setEditingStory({ ...editingStory, fullName: e.target.value })
                  }
                  placeholder="e.g., Grace Mwangi"
                  className="w-full rounded-xl border border-[#0D4F2C]/20 bg-[#FCF8EE] px-3.5 py-2.5 text-sm text-[#0D4F2C]"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#0D4F2C]/70 mb-1">
                  Age (Optional)
                </label>
                <input
                  type="text"
                  value={editingStory.age ?? ''}
                  onChange={(e) =>
                    setEditingStory({ ...editingStory, age: e.target.value })
                  }
                  placeholder="e.g., 34"
                  className="w-full rounded-xl border border-[#0D4F2C]/20 bg-[#FCF8EE] px-3.5 py-2.5 text-sm text-[#0D4F2C]"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#0D4F2C]/70 mb-1">
                  Country
                </label>
                <input
                  type="text"
                  value={editingStory.country}
                  onChange={(e) =>
                    setEditingStory({ ...editingStory, country: e.target.value })
                  }
                  placeholder="e.g., Kenya"
                  className="w-full rounded-xl border border-[#0D4F2C]/20 bg-[#FCF8EE] px-3.5 py-2.5 text-sm text-[#0D4F2C]"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#0D4F2C]/70 mb-1">
                  Year Joined
                </label>
                <input
                  type="text"
                  value={editingStory.yearJoined}
                  onChange={(e) =>
                    setEditingStory({ ...editingStory, yearJoined: e.target.value })
                  }
                  placeholder="e.g., 2024"
                  className="w-full rounded-xl border border-[#0D4F2C]/20 bg-[#FCF8EE] px-3.5 py-2.5 text-sm text-[#0D4F2C]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#0D4F2C]/70 mb-1">
                  Profession / Background
                </label>
                <input
                  type="text"
                  value={editingStory.profession}
                  onChange={(e) =>
                    setEditingStory({ ...editingStory, profession: e.target.value })
                  }
                  placeholder="e.g., Nurse & Community Health Advocate"
                  className="w-full rounded-xl border border-[#0D4F2C]/20 bg-[#FCF8EE] px-3.5 py-2.5 text-sm text-[#0D4F2C]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#0D4F2C]/70 mb-1">
                  Story Title
                </label>
                <input
                  type="text"
                  value={editingStory.storyTitle}
                  onChange={(e) =>
                    setEditingStory({ ...editingStory, storyTitle: e.target.value })
                  }
                  placeholder="e.g., From Single Paycheck to Regional Wellness Leader"
                  className="w-full rounded-xl border border-[#0D4F2C]/20 bg-[#FCF8EE] px-3.5 py-2.5 text-sm text-[#0D4F2C]"
                />
              </div>
            </div>
          </div>

          {/* Story Narrative Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(
              [
                ['personalIntroduction', 'Personal Introduction', 3],
                ['beforeJoining', 'Before Joining OQATA', 3],
                ['businessJourney', 'Business Journey (How It Started)', 3],
                ['challenges', 'Challenges & Growth', 3],
                ['achievements', 'Achievements (Verified Historical Milestones)', 3],
                ['leadershipExperience', 'Leadership Experience & Mentorship', 3],
                ['recognition', 'Company Recognition & Awards', 2],
                ['lifestyleChanges', 'Lifestyle Experiences & Changes', 2],
                ['futureGoals', 'Future Goals & Aspirations', 2],
                ['personalTestimony', 'Personal Testimony / Advice', 3],
              ] as const
            ).map(([field, label, rows]) => (
              <div key={field}>
                <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#0D4F2C]/70 mb-1">
                  {label}
                </label>
                <textarea
                  rows={rows}
                  value={editingStory[field]}
                  onChange={(e) =>
                    setEditingStory({ ...editingStory, [field]: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#0D4F2C]/20 bg-[#FCF8EE] px-3.5 py-2.5 text-sm text-[#0D4F2C] focus:outline-none focus:ring-2 focus:ring-[#E3007B]"
                />
              </div>
            ))}
          </div>

          {/* Highlight Metrics */}
          <div className="rounded-2xl bg-[#FCF8EE] border border-[#0D4F2C]/12 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-extrabold text-[#0D4F2C]">
                  Key Highlight Cards (Optional)
                </h3>
                <p className="text-xs text-[#0D4F2C]/65">
                  Short milestone cards displayed at the top of the story view. Label any figures as individually reported.
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddHighlight}
                className="inline-flex items-center gap-1 rounded-full bg-[#0D4F2C] text-white px-3.5 py-1.5 text-xs font-bold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Stat</span>
              </button>
            </div>
            {editingStory.highlights.map((h, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center"
              >
                <input
                  type="text"
                  value={h.label}
                  onChange={(e) => {
                    const copy = [...editingStory.highlights];
                    copy[idx] = { ...copy[idx], label: e.target.value };
                    setEditingStory({ ...editingStory, highlights: copy });
                  }}
                  placeholder="Label (e.g., Team Size)"
                  className="sm:col-span-4 rounded-lg border border-[#0D4F2C]/15 bg-white px-3 py-2 text-xs text-[#0D4F2C]"
                />
                <input
                  type="text"
                  value={h.value}
                  onChange={(e) => {
                    const copy = [...editingStory.highlights];
                    copy[idx] = { ...copy[idx], value: e.target.value };
                    setEditingStory({ ...editingStory, highlights: copy });
                  }}
                  placeholder="Value (e.g., 120 Members)"
                  className="sm:col-span-3 rounded-lg border border-[#0D4F2C]/15 bg-white px-3 py-2 text-xs text-[#0D4F2C]"
                />
                <input
                  type="text"
                  value={h.note ?? ''}
                  onChange={(e) => {
                    const copy = [...editingStory.highlights];
                    copy[idx] = { ...copy[idx], note: e.target.value };
                    setEditingStory({ ...editingStory, highlights: copy });
                  }}
                  placeholder="Compliance note"
                  className="sm:col-span-4 rounded-lg border border-[#0D4F2C]/15 bg-white px-3 py-2 text-xs text-[#0D4F2C]"
                />
                <button
                  type="button"
                  onClick={() =>
                    setEditingStory({
                      ...editingStory,
                      highlights: editingStory.highlights.filter((_, i) => i !== idx),
                    })
                  }
                  className="sm:col-span-1 inline-flex items-center justify-center p-2 rounded-lg text-[#E3007B] hover:bg-[#E3007B]/10 cursor-pointer"
                  aria-label="Remove highlight"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          {/* Drag-and-Drop Multi-Media Uploader */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-extrabold text-[#0D4F2C]">
                  Upload Media, Certificates, Videos, PDFs &amp; PowerPoint Decks
                </h3>
                <p className="text-xs text-[#0D4F2C]/70">
                  Drag and drop multiple files, add captions, tag media type, and reorder display sequence.
                </p>
              </div>
              <select
                value={defaultUploadType}
                onChange={(e) =>
                  setDefaultUploadType(e.target.value as StoryMediaType)
                }
                aria-label="Default image tag"
                className="rounded-full border border-[#0D4F2C]/20 bg-[#FCF8EE] px-3 py-1.5 text-xs font-semibold text-[#0D4F2C]"
              >
                <option value="photo">Tag new images as: Story Photo</option>
                <option value="certificate">Tag new images as: Certificate</option>
                <option value="recognition">Tag new images as: Recognition</option>
              </select>
            </div>

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                if (e.dataTransfer.files?.length) {
                  handleUploadMediaFiles(e.dataTransfer.files);
                }
              }}
              onClick={() => multiFileInputRef.current?.click()}
              className={`rounded-2xl border-2 border-dashed p-8 text-center transition-colors cursor-pointer ${
                isDragging
                  ? 'border-[#E3007B] bg-[#E3007B]/5'
                  : 'border-[#0D4F2C]/25 bg-[#FCF8EE] hover:border-[#E3007B]'
              }`}
            >
              <UploadCloud className="w-8 h-8 mx-auto text-[#E3007B] mb-2" />
              <p className="text-sm font-bold text-[#0D4F2C]">
                {uploadingCount > 0
                  ? `Uploading ${uploadingCount} file(s)...`
                  : 'Drag & drop photos, videos, PDFs, or .pptx files here'}
              </p>
              <p className="text-xs text-[#0D4F2C]/65 mt-1">
                or click to browse from your device (JPG, PNG, MP4, WebM, PDF, PPTX)
              </p>
              <input
                ref={multiFileInputRef}
                type="file"
                multiple
                accept="image/*,video/*,.pdf,.pptx,.ppt"
                className="hidden"
                onChange={(e) => {
                  if (e.target.files?.length) {
                    handleUploadMediaFiles(e.target.files);
                    e.target.value = '';
                  }
                }}
              />
            </div>

            {editingStory.media.length > 0 && (
              <div className="space-y-2.5">
                {[...editingStory.media]
                  .sort((a, b) => a.order - b.order)
                  .map((m, idx, arr) => (
                    <div
                      key={m.id}
                      className="flex flex-col sm:flex-row sm:items-center gap-3 rounded-2xl bg-[#FCF8EE] border border-[#0D4F2C]/12 p-3"
                    >
                      <div className="w-20 h-14 rounded-xl overflow-hidden bg-slate-900 shrink-0 flex items-center justify-center text-white">
                        {m.type === 'video' ? (
                          <Film className="w-5 h-5 text-[#A2D824]" />
                        ) : m.type === 'pdf' ? (
                          <FileText className="w-5 h-5 text-[#E3007B]" />
                        ) : m.type === 'pptx' ? (
                          <FileSpreadsheet className="w-5 h-5 text-[#CBB049]" />
                        ) : (
                          <ResolvedImage
                            src={m.url}
                            alt={m.name}
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>

                      <div className="flex-1 grid grid-cols-1 sm:grid-cols-12 gap-2">
                        <input
                          type="text"
                          value={m.name}
                          onChange={(e) =>
                            setEditingStory({
                              ...editingStory,
                              media: editingStory.media.map((item) =>
                                item.id === m.id
                                  ? { ...item, name: e.target.value }
                                  : item
                              ),
                            })
                          }
                          placeholder="Title"
                          className="sm:col-span-4 rounded-lg border border-[#0D4F2C]/15 bg-white px-2.5 py-1.5 text-xs text-[#0D4F2C]"
                        />
                        <input
                          type="text"
                          value={m.caption}
                          onChange={(e) =>
                            setEditingStory({
                              ...editingStory,
                              media: editingStory.media.map((item) =>
                                item.id === m.id
                                  ? { ...item, caption: e.target.value }
                                  : item
                              ),
                            })
                          }
                          placeholder="Caption"
                          className="sm:col-span-5 rounded-lg border border-[#0D4F2C]/15 bg-white px-2.5 py-1.5 text-xs text-[#0D4F2C]"
                        />
                        <select
                          value={m.type}
                          onChange={(e) =>
                            setEditingStory({
                              ...editingStory,
                              media: editingStory.media.map((item) =>
                                item.id === m.id
                                  ? {
                                      ...item,
                                      type: e.target.value as StoryMediaType,
                                    }
                                  : item
                              ),
                            })
                          }
                          className="sm:col-span-3 rounded-lg border border-[#0D4F2C]/15 bg-white px-2 py-1.5 text-xs text-[#0D4F2C]"
                        >
                          <option value="photo">Photo</option>
                          <option value="certificate">Certificate</option>
                          <option value="recognition">Recognition</option>
                          <option value="video">Video</option>
                          <option value="pdf">PDF Document</option>
                          <option value="pptx">PowerPoint (.pptx)</option>
                        </select>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => handleMoveMedia(m.id, 'up')}
                          className="p-1.5 rounded-lg bg-white border border-[#0D4F2C]/15 disabled:opacity-35 cursor-pointer"
                          aria-label="Move media up"
                        >
                          <ArrowUp className="w-3.5 h-3.5 text-[#0D4F2C]" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === arr.length - 1}
                          onClick={() => handleMoveMedia(m.id, 'down')}
                          className="p-1.5 rounded-lg bg-white border border-[#0D4F2C]/15 disabled:opacity-35 cursor-pointer"
                          aria-label="Move media down"
                        >
                          <ArrowDown className="w-3.5 h-3.5 text-[#0D4F2C]" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemoveMedia(m)}
                          className="p-1.5 rounded-lg bg-[#E3007B]/10 text-[#E3007B] hover:bg-[#E3007B]/20 cursor-pointer"
                          aria-label="Remove media"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>

          {/* Optional Before & After Storytelling */}
          <div className="rounded-2xl bg-[#FCF8EE] border border-[#0D4F2C]/12 p-5 space-y-4">
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(editingStory.beforeAfter?.enabled)}
                onChange={(e) =>
                  setEditingStory({
                    ...editingStory,
                    beforeAfter: {
                      enabled: e.target.checked,
                      beforeImage: editingStory.beforeAfter?.beforeImage ?? '',
                      afterImage: editingStory.beforeAfter?.afterImage ?? '',
                      beforeLabel:
                        editingStory.beforeAfter?.beforeLabel ?? 'Before Joining',
                      afterLabel:
                        editingStory.beforeAfter?.afterLabel ?? 'Journey Milestone',
                      beforeDescription:
                        editingStory.beforeAfter?.beforeDescription ?? '',
                      afterDescription:
                        editingStory.beforeAfter?.afterDescription ?? '',
                      transformationStory:
                        editingStory.beforeAfter?.transformationStory ?? '',
                      milestones: editingStory.beforeAfter?.milestones ?? [],
                    },
                  })
                }
                className="rounded accent-[#E3007B]"
              />
              <span className="text-sm font-extrabold text-[#0D4F2C]">
                Enable Optional Before-and-After Comparison Slider
              </span>
            </label>

            {editingStory.beforeAfter?.enabled && (
              <div className="space-y-4 pt-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="aspect-[16/10] rounded-xl overflow-hidden bg-white border border-dashed border-[#0D4F2C]/25">
                      {editingStory.beforeAfter.beforeImage ? (
                        <ResolvedImage
                          src={editingStory.beforeAfter.beforeImage}
                          alt="Before preview"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-xs text-[#0D4F2C]/45">
                          No Before photo selected
                        </div>
                      )}
                    </div>
                    <input
                      ref={beforePhotoInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleBeforeAfterUpload('before', e.target.files?.[0])
                      }
                    />
                    <button
                      type="button"
                      onClick={() => beforePhotoInputRef.current?.click()}
                      className="w-full rounded-full bg-white border border-[#0D4F2C]/20 py-1.5 text-xs font-bold text-[#0D4F2C] cursor-pointer"
                    >
                      Upload Before Photo
                    </button>
                    <input
                      type="text"
                      value={editingStory.beforeAfter.beforeLabel}
                      onChange={(e) =>
                        setEditingStory({
                          ...editingStory,
                          beforeAfter: {
                            ...editingStory.beforeAfter!,
                            beforeLabel: e.target.value,
                          },
                        })
                      }
                      placeholder="Before Label"
                      className="w-full rounded-lg border border-[#0D4F2C]/15 bg-white px-3 py-1.5 text-xs"
                    />
                    <textarea
                      rows={2}
                      value={editingStory.beforeAfter.beforeDescription}
                      onChange={(e) =>
                        setEditingStory({
                          ...editingStory,
                          beforeAfter: {
                            ...editingStory.beforeAfter!,
                            beforeDescription: e.target.value,
                          },
                        })
                      }
                      placeholder="Before description"
                      className="w-full rounded-lg border border-[#0D4F2C]/15 bg-white px-3 py-1.5 text-xs"
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="aspect-[16/10] rounded-xl overflow-hidden bg-white border border-dashed border-[#0D4F2C]/25">
                      {editingStory.beforeAfter.afterImage ? (
                        <ResolvedImage
                          src={editingStory.beforeAfter.afterImage}
                          alt="After preview"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-xs text-[#0D4F2C]/45">
                          No After photo selected
                        </div>
                      )}
                    </div>
                    <input
                      ref={afterPhotoInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleBeforeAfterUpload('after', e.target.files?.[0])
                      }
                    />
                    <button
                      type="button"
                      onClick={() => afterPhotoInputRef.current?.click()}
                      className="w-full rounded-full bg-white border border-[#0D4F2C]/20 py-1.5 text-xs font-bold text-[#0D4F2C] cursor-pointer"
                    >
                      Upload After Photo
                    </button>
                    <input
                      type="text"
                      value={editingStory.beforeAfter.afterLabel}
                      onChange={(e) =>
                        setEditingStory({
                          ...editingStory,
                          beforeAfter: {
                            ...editingStory.beforeAfter!,
                            afterLabel: e.target.value,
                          },
                        })
                      }
                      placeholder="After Label"
                      className="w-full rounded-lg border border-[#0D4F2C]/15 bg-white px-3 py-1.5 text-xs"
                    />
                    <textarea
                      rows={2}
                      value={editingStory.beforeAfter.afterDescription}
                      onChange={(e) =>
                        setEditingStory({
                          ...editingStory,
                          beforeAfter: {
                            ...editingStory.beforeAfter!,
                            afterDescription: e.target.value,
                          },
                        })
                      }
                      placeholder="After description"
                      className="w-full rounded-lg border border-[#0D4F2C]/15 bg-white px-3 py-1.5 text-xs"
                    />
                  </div>
                </div>

                <textarea
                  rows={2}
                  value={editingStory.beforeAfter.transformationStory}
                  onChange={(e) =>
                    setEditingStory({
                      ...editingStory,
                      beforeAfter: {
                        ...editingStory.beforeAfter!,
                        transformationStory: e.target.value,
                      },
                    })
                  }
                  placeholder="Transformation story summary"
                  className="w-full rounded-lg border border-[#0D4F2C]/15 bg-white px-3 py-2 text-xs"
                />
                <textarea
                  rows={3}
                  value={milestonesText}
                  onChange={(e) => setMilestonesText(e.target.value)}
                  placeholder="Supporting milestones (one per line)"
                  className="w-full rounded-lg border border-[#0D4F2C]/15 bg-white px-3 py-2 text-xs"
                />
              </div>
            )}
          </div>

          {/* Compliance Disclaimer */}
          <div>
            <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#0D4F2C]/70 mb-1">
              Transparency / Earnings Disclaimer
            </label>
            <textarea
              rows={2}
              value={editingStory.disclaimer}
              onChange={(e) =>
                setEditingStory({ ...editingStory, disclaimer: e.target.value })
              }
              className="w-full rounded-xl border border-[#0D4F2C]/20 bg-[#FCF8EE] px-3.5 py-2 text-xs text-[#0D4F2C]"
            />
          </div>
        </div>
      )}

      {/* Stories Directory */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className="text-lg font-extrabold text-[#0D4F2C]">
            All Story Positions ({stories.length})
          </h2>
          <div className="flex items-center gap-2">
            {confirmReset ? (
              <div className="inline-flex items-center gap-2 rounded-full bg-[#E3007B]/10 px-3 py-1.5 text-xs">
                <span className="font-semibold text-[#E3007B]">
                  Reset to default 7 positions?
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const defaults = resetStoriesToDefault();
                    onStoriesChange(defaults);
                    setEditingStory(null);
                    setConfirmReset(false);
                    notify('Stories restored to initial 7 positions.');
                  }}
                  className="font-bold text-[#E3007B] underline cursor-pointer"
                >
                  Yes, Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="text-[#0D4F2C]/70 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D4F2C]/65 hover:text-[#E3007B] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restore Defaults</span>
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {[...stories]
            .sort((a, b) => a.order - b.order)
            .map((story, idx, arr) => (
              <div
                key={story.id}
                className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 rounded-2xl bg-white border border-[#0D4F2C]/12 p-4 shadow-xs"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex flex-col items-center gap-1 shrink-0">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => handleReorder(story.id, 'up')}
                      className="p-1 rounded bg-[#FCF8EE] disabled:opacity-30 cursor-pointer"
                      aria-label="Move story up"
                    >
                      <ArrowUp className="w-3.5 h-3.5 text-[#0D4F2C]" />
                    </button>
                    <span className="font-mono text-[10px] font-bold text-[#0D4F2C]/55">
                      #{idx + 1}
                    </span>
                    <button
                      type="button"
                      disabled={idx === arr.length - 1}
                      onClick={() => handleReorder(story.id, 'down')}
                      className="p-1 rounded bg-[#FCF8EE] disabled:opacity-30 cursor-pointer"
                      aria-label="Move story down"
                    >
                      <ArrowDown className="w-3.5 h-3.5 text-[#0D4F2C]" />
                    </button>
                  </div>

                  <div className="w-20 h-16 rounded-xl overflow-hidden bg-[#FCF8EE] border border-[#0D4F2C]/10 shrink-0">
                    {story.profilePhoto ? (
                      <ResolvedImage
                        src={story.profilePhoto}
                        alt={story.fullName}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center font-mono text-[10px] text-[#0D4F2C]/45">
                        Open
                      </div>
                    )}
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
                      <span
                        className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${
                          story.status === 'published'
                            ? 'bg-[#A2D824]/30 text-[#0D4F2C]'
                            : story.status === 'draft'
                            ? 'bg-[#CBB049]/25 text-[#0D4F2C]'
                            : 'bg-[#0D4F2C]/8 text-[#0D4F2C]/65'
                        }`}
                      >
                        {story.status === 'slot' ? 'Available Slot' : story.status}
                      </span>
                      {story.featured && (
                        <span className="rounded-full bg-[#E3007B] text-white px-2 py-0.5 font-mono text-[10px] font-bold uppercase">
                          Featured
                        </span>
                      )}
                      {story.media.length > 0 && (
                        <span className="font-mono text-[10px] text-[#0D4F2C]/55">
                          {story.media.length} media
                        </span>
                      )}
                    </div>
                    <p className="text-sm sm:text-base font-extrabold text-[#0D4F2C] truncate">
                      {story.fullName}
                    </p>
                    <p className="text-xs text-[#0D4F2C]/70 truncate">
                      {story.storyTitle}
                      {story.country ? ` · ${story.country}` : ''}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {story.status !== 'slot' && (
                    <>
                      <button
                        type="button"
                        onClick={() => setPreviewStory(story)}
                        className="inline-flex items-center gap-1 rounded-full bg-[#FCF8EE] hover:bg-[#0D4F2C]/8 border border-[#0D4F2C]/15 px-3 py-1.5 text-xs font-semibold text-[#0D4F2C] cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Preview</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleToggleFeatured(story)}
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold border cursor-pointer ${
                          story.featured
                            ? 'bg-[#E3007B]/10 border-[#E3007B]/30 text-[#E3007B]'
                            : 'bg-white border-[#0D4F2C]/15 text-[#0D4F2C]/75'
                        }`}
                      >
                        <Star className="w-3.5 h-3.5" />
                        <span>{story.featured ? 'Featured' : 'Feature'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleTogglePublish(story)}
                        className="inline-flex items-center gap-1 rounded-full bg-white border border-[#0D4F2C]/15 hover:border-[#0D4F2C] px-3 py-1.5 text-xs font-semibold text-[#0D4F2C] cursor-pointer"
                      >
                        {story.status === 'published' ? (
                          <>
                            <EyeOff className="w-3.5 h-3.5" />
                            <span>Unpublish</span>
                          </>
                        ) : (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#0D4F2C]" />
                            <span>Publish</span>
                          </>
                        )}
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => openEditor(story)}
                    className="inline-flex items-center gap-1 rounded-full bg-[#0D4F2C] hover:bg-[#093a20] text-white px-3.5 py-1.5 text-xs font-bold cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>{story.status === 'slot' ? 'Populate Slot' : 'Edit'}</span>
                  </button>
                  {confirmDeleteId === story.id ? (
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-[#E3007B]/10 px-3 py-1 text-xs">
                      <button
                        type="button"
                        onClick={() => handleDeleteStory(story)}
                        className="font-bold text-[#E3007B] cursor-pointer"
                      >
                        Confirm
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="text-[#0D4F2C]/65 cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(story.id)}
                      className="p-1.5 rounded-full text-[#E3007B] hover:bg-[#E3007B]/10 cursor-pointer"
                      aria-label={`Delete ${story.fullName}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* Preview Modal */}
      <SuccessStoryViewer
        story={previewStory}
        onClose={() => setPreviewStory(null)}
        onEdit={(s) => {
          setPreviewStory(null);
          openEditor(s);
        }}
      />
    </div>
  );
};
