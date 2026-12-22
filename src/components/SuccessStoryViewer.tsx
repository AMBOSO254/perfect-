import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Award,
  Briefcase,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Compass,
  Download,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  Globe2,
  MessageCircle,
  Mountain,
  Play,
  Quote,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { StoryMediaItem, SuccessStory } from '../types/wellness';
import { buildWhatsAppUrl } from '../data/programsAndContent';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { ResolvedImage, useResolvedMediaUrl } from './ResolvedMedia';

interface SuccessStoryViewerProps {
  story: SuccessStory | null;
  onClose: () => void;
  onEdit?: (story: SuccessStory) => void;
}

const DocumentCard: React.FC<{ item: StoryMediaItem }> = ({ item }) => {
  const resolved = useResolvedMediaUrl(item.url);
  const isPdf = item.type === 'pdf';
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-[#FCF8EE] border border-[#0D4F2C]/12 p-4">
      <div className="flex items-center gap-3 min-w-0">
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
            isPdf
              ? 'bg-[#E3007B]/12 text-[#E3007B]'
              : 'bg-[#CBB049]/20 text-[#0D4F2C]'
          }`}
        >
          {isPdf ? (
            <FileText className="w-5 h-5" />
          ) : (
            <FileSpreadsheet className="w-5 h-5" />
          )}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-bold text-[#0D4F2C] truncate">{item.name}</p>
          <p className="text-xs text-[#0D4F2C]/70 truncate">
            {item.caption || (isPdf ? 'PDF Presentation' : 'PowerPoint Deck')}
          </p>
        </div>
      </div>
      {resolved && (
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={resolved}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0D4F2C] hover:bg-[#093a20] text-white px-3.5 py-1.5 text-xs font-semibold transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Open</span>
          </a>
          <a
            href={resolved}
            download={item.name}
            className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#0D4F2C]/15 hover:border-[#0D4F2C] text-[#0D4F2C] px-3 py-1.5 text-xs font-semibold transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
          </a>
        </div>
      )}
    </div>
  );
};

const VideoCard: React.FC<{ item: StoryMediaItem }> = ({ item }) => {
  const resolved = useResolvedMediaUrl(item.url);
  return (
    <div className="rounded-2xl overflow-hidden bg-slate-950 border border-[#0D4F2C]/15">
      {resolved ? (
        <video
          src={resolved}
          controls
          playsInline
          className="w-full aspect-video object-contain bg-black"
        />
      ) : (
        <div className="aspect-video flex items-center justify-center text-white/60 gap-2">
          <Play className="w-5 h-5" />
          <span className="text-xs">Loading video...</span>
        </div>
      )}
      <div className="bg-white p-3.5">
        <p className="text-xs font-bold text-[#0D4F2C]">{item.name}</p>
        {item.caption && (
          <p className="text-[11px] text-[#0D4F2C]/70 mt-0.5">{item.caption}</p>
        )}
      </div>
    </div>
  );
};

export const SuccessStoryViewer: React.FC<SuccessStoryViewerProps> = ({
  story,
  onClose,
  onEdit,
}) => {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (!story) return;
    setLightboxIdx(null);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxIdx !== null) {
          setLightboxIdx(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [story, lightboxIdx, onClose]);

  if (!story) return null;

  const sortedMedia = [...story.media].sort((a, b) => a.order - b.order);
  const visualMedia = sortedMedia.filter(
    (m) => m.type === 'photo' || m.type === 'certificate' || m.type === 'recognition'
  );
  const videoMedia = sortedMedia.filter((m) => m.type === 'video');
  const documentMedia = sortedMedia.filter(
    (m) => m.type === 'pdf' || m.type === 'pptx'
  );

  const chapterBlocks = [
    {
      title: 'Before Joining OQATA',
      body: story.beforeJoining,
      icon: Briefcase,
    },
    {
      title: 'How the Journey Started',
      body: story.businessJourney,
      icon: Compass,
    },
    {
      title: 'Challenges & Personal Development',
      body: story.challenges,
      icon: Mountain,
    },
    {
      title: 'Reported Business Milestones',
      body: story.achievements,
      icon: Sparkles,
    },
    {
      title: 'Leadership & Mentorship',
      body: story.leadershipExperience,
      icon: Users,
    },
    {
      title: 'Company Recognition',
      body: story.recognition,
      icon: Award,
    },
    {
      title: 'Lifestyle Experiences',
      body: story.lifestyleChanges,
      icon: Globe2,
    },
    {
      title: 'Future Aspirations',
      body: story.futureGoals,
      icon: Compass,
    },
  ].filter((c) => c.body && c.body.trim().length > 0);

  const whatsappUrl = buildWhatsAppUrl(
    `Hello Perfect Health Solutions! I just read ${story.fullName}'s story ("${story.storyTitle}") and would love to learn honestly how the OQATA Independent Business Owner opportunity works.`
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`${story.fullName} — ${story.storyTitle}`}
    >
      <div className="min-h-full flex items-start justify-center p-2 sm:p-6">
        <div className="relative w-full max-w-5xl rounded-3xl bg-white shadow-2xl overflow-hidden my-2 sm:my-6">
          {/* Top Action Bar */}
          <div className="sticky top-0 z-20 flex items-center justify-between gap-3 bg-[#FCF8EE]/95 backdrop-blur-md border-b border-[#0D4F2C]/12 px-4 sm:px-6 py-3">
            <div className="min-w-0">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#E3007B]">
                IBO Success Journey
                {story.status === 'draft' ? ' · Draft Preview' : ''}
              </p>
              <p className="text-sm font-extrabold text-[#0D4F2C] truncate">
                {story.fullName}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {onEdit && (
                <button
                  type="button"
                  onClick={() => onEdit(story)}
                  className="rounded-full bg-[#0D4F2C]/10 hover:bg-[#0D4F2C]/18 text-[#0D4F2C] px-3.5 py-1.5 text-xs font-semibold cursor-pointer"
                >
                  Edit Story
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#0D4F2C] text-white hover:bg-[#093a20] transition-colors cursor-pointer"
                aria-label="Close story viewer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Hero Banner */}
          <div className="relative bg-[#0D4F2C] text-white overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-center space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  {story.country && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/12 px-3 py-1 font-mono text-[11px] font-semibold">
                      <Globe2 className="w-3 h-3 text-[#A2D824]" />
                      {story.country}
                    </span>
                  )}
                  {story.yearJoined && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/12 px-3 py-1 font-mono text-[11px] font-semibold">
                      <Calendar className="w-3 h-3 text-[#A2D824]" />
                      Joined {story.yearJoined}
                    </span>
                  )}
                  {story.featured && (
                    <span className="rounded-full bg-[#E3007B] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider">
                      Featured Leader
                    </span>
                  )}
                </div>

                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                  {story.storyTitle}
                </h2>

                <div>
                  <p className="text-lg font-bold text-[#A2D824]">
                    {story.fullName}
                    {story.age ? `, ${story.age}` : ''}
                  </p>
                  {story.profession && (
                    <p className="text-xs sm:text-sm text-white/80">
                      {story.profession}
                    </p>
                  )}
                </div>

                {story.personalIntroduction && (
                  <p className="text-sm text-white/88 leading-relaxed">
                    {story.personalIntroduction}
                  </p>
                )}

                {story.presentationPdfUrl && (
                  <div className="pt-1">
                    <a
                      href={story.presentationPdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-white text-[#0D4F2C] hover:bg-[#FCF8EE] px-4 py-2 text-xs font-bold transition-colors"
                    >
                      <FileText className="w-3.5 h-3.5 text-[#E3007B]" />
                      <span>
                        {story.presentationLabel || 'View Full Presentation PDF'}
                      </span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                )}
              </div>

              <div className="lg:col-span-6 relative min-h-[260px] lg:min-h-[360px] bg-slate-900">
                <ResolvedImage
                  src={story.profilePhoto}
                  alt={story.fullName}
                  className="w-full h-full object-cover object-top"
                  fallbackLabel={story.fullName}
                />
              </div>
            </div>
          </div>

          {/* Content Body */}
          <div className="p-5 sm:p-10 space-y-8">
            {/* Highlight Stats */}
            {story.highlights.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {story.highlights.map((stat, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl bg-[#FCF8EE] border border-[#0D4F2C]/12 p-4"
                  >
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0D4F2C]/65">
                      {stat.label}
                    </p>
                    <p className="text-lg sm:text-xl font-extrabold text-[#0D4F2C] mt-1">
                      {stat.value}
                    </p>
                    {stat.note && (
                      <p className="text-[11px] text-[#0D4F2C]/70 mt-1 leading-snug">
                        {stat.note}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Compliance Disclaimer */}
            <div className="flex items-start gap-3 rounded-2xl bg-[#CBB049]/15 border border-[#CBB049]/40 p-4">
              <AlertCircle className="w-5 h-5 text-[#0D4F2C] shrink-0 mt-0.5" />
              <p className="text-xs text-[#0D4F2C]/90 leading-relaxed">
                <strong className="font-bold">Transparency Note:</strong>{' '}
                {story.disclaimer}
              </p>
            </div>

            {/* Structured Story Chapters */}
            {chapterBlocks.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                {chapterBlocks.map((chapter) => {
                  const Icon = chapter.icon;
                  return (
                    <div
                      key={chapter.title}
                      className="rounded-2xl bg-white border border-[#0D4F2C]/12 p-5 shadow-xs space-y-2"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-xl bg-[#0D4F2C]/8 text-[#0D4F2C] flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <h3 className="text-sm sm:text-base font-extrabold text-[#0D4F2C]">
                          {chapter.title}
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-[#0D4F2C]/82 leading-relaxed whitespace-pre-line">
                        {chapter.body}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Personal Advice / Testimony Quote */}
            {story.personalTestimony && (
              <div className="rounded-3xl bg-gradient-to-br from-[#0D4F2C] to-[#13693b] text-white p-6 sm:p-8 relative overflow-hidden">
                <Quote className="w-10 h-10 text-[#A2D824]/35 mb-3" />
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#A2D824] mb-2">
                  Personal Advice &amp; Testimony
                </p>
                <p className="text-sm sm:text-lg font-medium leading-relaxed text-white/95">
                  &ldquo;{story.personalTestimony}&rdquo;
                </p>
                <p className="mt-4 font-mono text-xs text-white/75">
                  — {story.fullName}
                  {story.country ? `, ${story.country}` : ''}
                </p>
              </div>
            )}

            {/* Optional Before & After Comparison */}
            {story.beforeAfter?.enabled && (
              <BeforeAfterSlider
                comparison={story.beforeAfter}
                personName={story.fullName}
              />
            )}

            {/* Interactive Photo & Recognition Gallery */}
            {visualMedia.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#E3007B]">
                      Interactive Gallery
                    </p>
                    <h3 className="text-xl font-extrabold text-[#0D4F2C]">
                      Photos, Certificates &amp; Recognition
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-[#0D4F2C]/60">
                    {visualMedia.length} items · Click to enlarge
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {visualMedia.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setLightboxIdx(idx)}
                      className="group text-left rounded-2xl overflow-hidden bg-[#FCF8EE] border border-[#0D4F2C]/12 hover:border-[#E3007B]/50 hover:shadow-lg transition-all cursor-pointer flex flex-col"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                        <ResolvedImage
                          src={item.url}
                          alt={item.caption || item.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <span className="absolute top-2 left-2 rounded-full bg-[#0D4F2C]/85 text-white px-2.5 py-0.5 font-mono text-[10px] font-semibold capitalize">
                          {item.type}
                        </span>
                      </div>
                      <div className="p-3.5 flex-1">
                        <p className="text-xs font-bold text-[#0D4F2C] line-clamp-1">
                          {item.name}
                        </p>
                        {item.caption && (
                          <p className="text-[11px] text-[#0D4F2C]/72 mt-1 line-clamp-2 leading-snug">
                            {item.caption}
                          </p>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Video Testimonials */}
            {videoMedia.length > 0 && (
              <div className="space-y-4">
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#E3007B]">
                    Video Media
                  </p>
                  <h3 className="text-xl font-extrabold text-[#0D4F2C]">
                    Video Testimonials &amp; Clips
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {videoMedia.map((vid) => (
                    <VideoCard key={vid.id} item={vid} />
                  ))}
                </div>
              </div>
            )}

            {/* Documents (PDFs & PPTX) */}
            {documentMedia.length > 0 && (
              <div className="space-y-3">
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#E3007B]">
                    Attached Presentations
                  </p>
                  <h3 className="text-xl font-extrabold text-[#0D4F2C]">
                    Supporting PDFs &amp; Slide Decks
                  </h3>
                </div>
                <div className="space-y-2.5">
                  {documentMedia.map((doc) => (
                    <DocumentCard key={doc.id} item={doc} />
                  ))}
                </div>
              </div>
            )}

            {/* CTA Footer inside Viewer */}
            <div className="rounded-3xl bg-[#FCF8EE] border border-[#0D4F2C]/12 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h4 className="text-base sm:text-lg font-extrabold text-[#0D4F2C]">
                  Curious how this business model works for you?
                </h4>
                <p className="text-xs sm:text-sm text-[#0D4F2C]/75 mt-0.5">
                  Have an honest, no-pressure conversation about training, starter requirements, and realistic expectations.
                </p>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1fb957] text-white px-5 py-3 text-xs font-bold whitespace-nowrap shrink-0 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Ask About Becoming an IBO</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxIdx !== null && visualMedia[lightboxIdx] && (
        <div
          className="fixed inset-0 z-[60] bg-black/92 flex flex-col items-center justify-center p-4"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
            aria-label="Close lightbox"
          >
            <X className="w-5 h-5" />
          </button>

          {visualMedia.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx(
                    (lightboxIdx - 1 + visualMedia.length) % visualMedia.length
                  );
                }}
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((lightboxIdx + 1) % visualMedia.length);
                }}
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <div
            className="max-w-5xl w-full max-h-[82vh] flex flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full max-h-[72vh] rounded-2xl overflow-hidden bg-black flex items-center justify-center">
              <ResolvedImage
                src={visualMedia[lightboxIdx].url}
                alt={visualMedia[lightboxIdx].caption || visualMedia[lightboxIdx].name}
                className="max-h-[72vh] w-auto object-contain"
              />
            </div>
            <div className="text-center text-white max-w-2xl">
              <p className="text-sm font-bold">{visualMedia[lightboxIdx].name}</p>
              {visualMedia[lightboxIdx].caption && (
                <p className="text-xs text-white/80 mt-0.5">
                  {visualMedia[lightboxIdx].caption}
                </p>
              )}
              <p className="font-mono text-[10px] text-white/55 mt-1">
                {lightboxIdx + 1} / {visualMedia.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
