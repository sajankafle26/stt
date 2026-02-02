"use client";

import React, { useEffect, useMemo, useState } from "react";
import type { Course, UpcomingBatch, SyllabusModule } from "@/types";
import { apiService } from "@/services/apiService";

// Font Awesome 6 (react-icons/fa6)
import {
  FaArrowLeftLong,
  FaArrowRightLong,
  FaBolt,
  FaBriefcase,
  FaBuilding,
  FaCertificate,
  FaCheck,
  FaChevronDown,
  FaCircleCheck,
  FaCircleChevronDown,
  FaCreditCard,
  FaGithub,
  FaGlobe,
  FaHandshake,
  FaHeadset,
  FaListCheck,
  FaLinkedinIn,
  FaMicrochip,
  FaPaperPlane,
  FaRocket,
  FaScroll,
  FaServer,
  FaSpinner,
  FaUsers,
  FaClock,
  FaLink,
} from "react-icons/fa6";
import Image from "next/image";

/* -------------------------------------------------------------------------- */
/*                                  Helpers                                   */
/* -------------------------------------------------------------------------- */

// Build a safe image src for next/image (supports absolute or relative paths)
const toHeroImageSrc = (src?: string) => {
  if (!src)
    return "https://images.unsplash.com/photo-1529101091764-c3526daf38fe?auto=format&fit=crop&q=70&w=1200";
  if (/^https?:\/\//.test(src)) return src; // absolute
  if (src.startsWith("/")) return src; // already rooted
  return `/${src}`; // public/
};

// Extract hours (first number) from strings like "2 Hours per day"
const toHoursLabel = (duration: string) => {
  const m = duration?.match(/^\s*([\d.]+)/);
  return m ? `${m[1]} Hrs` : duration || "N/A";
};

// Curriculum helpers (accept legacy string[] or structured items)
type ReadingLink = { label: string; url?: string };
type MixedCurriculumItem =
  | string
  | {
      id: string;
      title: string;
      objectives?: string[];
      keyTopics?: string[];
      activities?: string[];
      deliverables?: string[];
      tools?: string[];
      duration?: string;
      prerequisites?: string[];
      reading?: ReadingLink[];
    };

const isCurriculumItem = (
  v: MixedCurriculumItem
): v is Exclude<MixedCurriculumItem, string> =>
  !!v && typeof v === "object" && "title" in v;

const getCurriculumTitle = (v: MixedCurriculumItem) =>
  isCurriculumItem(v) ? v.title : v;

const getModuleItems = (mod: SyllabusModule | any): string[] => {
  if (Array.isArray(mod?.topics)) return mod.topics as string[];
  if (Array.isArray(mod?.lessons)) {
    return mod.lessons.map((l: any) =>
      l?.duration ? `${l.title} • ${l.duration}` : l.title
    );
  }
  return [];
};

/* -------------------------------------------------------------------------- */
/*                              Syllabus Accordion                            */
/* -------------------------------------------------------------------------- */

interface SyllabusAccordionItemProps {
  module: SyllabusModule;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}

const SyllabusAccordionItem: React.FC<SyllabusAccordionItemProps> = ({
  module,
  index,
  isOpen,
  onToggle,
}) => {
  const items = useMemo(() => getModuleItems(module), [module]);

  return (
    <div
      className={`border rounded-[2.5rem] transition-all duration-500 overflow-hidden ${
        isOpen
          ? "bg-slate-50 border-sangalo-200 shadow-xl shadow-sangalo-900/5"
          : "bg-white border-slate-100 hover:border-slate-200"
      }`}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-8 text-left group"
        aria-expanded={isOpen}
        aria-controls={`syllabus-panel-${index}`}
      >
        <div className="flex items-center gap-6">
          <div
            className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black transition-all duration-500 text-lg ${
              isOpen
                ? "bg-sangalo-900 text-white shadow-xl rotate-6"
                : "bg-slate-100 text-slate-400 group-hover:bg-sangalo-50 group-hover:text-sangalo-900"
            }`}
          >
            {index < 9 ? `0${index + 1}` : index + 1}
          </div>
          <div>
            <h4
              className={`text-xl md:text-2xl font-black tracking-tight transition-colors ${
                isOpen ? "text-sangalo-900" : "text-slate-800"
              }`}
            >
              {module.title}
            </h4>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">
              Module {index + 1} Breakdown
            </p>
          </div>
        </div>

        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-500 ${
            isOpen
              ? "bg-sangalo-900 border-sangalo-900 text-white"
              : "bg-white border-slate-200 text-slate-400"
          }`}
        >
          <FaCircleChevronDown
            className={`text-xs transition-transform duration-500 ${
              isOpen ? "rotate-180" : ""
            }`}
            aria-hidden
          />
        </div>
      </button>

      <div
        id={`syllabus-panel-${index}`}
        className={`transition-all duration-500 ease-in-out ${
          isOpen ? "max-h-[1000px] opacity-100 pb-10 px-8" : "max-h-0 opacity-0"
        }`}
      >
        <div className="pl-[5rem] grid sm:grid-cols-2 gap-x-12 gap-y-5">
          {items.map((topic, i) => (
            <div
              key={i}
              className="flex items-start gap-4 text-slate-600 font-semibold group/topic"
            >
              <div className="w-6 h-6 rounded-full bg-sangalo-100/50 flex items-center justify-center shrink-0 mt-0.5 group-hover/topic:bg-sangalo-900 group-hover/topic:text-white transition-all">
                <FaCheck className="text-[10px]" aria-hidden />
              </div>
              <span className="text-sm md:text-base leading-snug">{topic}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*                          Curriculum Accordion (Title + Content)            */
/* -------------------------------------------------------------------------- */

const SectionList = ({
  label,
  items,
  icon,
}: {
  label: string;
  items?: string[];
  icon?: React.ReactNode;
}) => {
  if (!items || items.length === 0) return null;
  return (
    <div className="space-y-3">
      <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
        {icon}
        {label}
      </div>
      <ul className="grid sm:grid-cols-2 gap-3">
        {items.map((t, i) => (
          <li key={i} className="flex items-start gap-3 text-slate-700 font-semibold">
            <span className="w-5 h-5 rounded-full bg-sangalo-100 text-sangalo-900 flex items-center justify-center mt-0.5">
              <FaCheck className="text-[10px]" aria-hidden />
            </span>
            <span className="text-sm leading-snug">{t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

const ReadingList = ({ items }: { items?: ReadingLink[] }) => {
  if (!items || items.length === 0) return null;
  return (
    <div className="space-y-3">
      <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
        <FaLink /> Recommended Reading
      </div>
      <ul className="space-y-2">
        {items.map((r, i) => (
          <li key={i}>
            {r.url ? (
              <a
                href={r.url}
                target="_blank"
                rel="noreferrer"
                className="text-sangalo-900 font-bold hover:underline"
              >
                {r.label}
              </a>
            ) : (
              <span className="text-slate-700 font-semibold">{r.label}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

const CurriculumAccordion = ({
  curriculum,
  title = "Curriculum Modules",
  subtitle = "Roadmap to Expertise",
  defaultOpenIndex = 0,
}: {
  curriculum?: MixedCurriculumItem[];
  title?: string;
  subtitle?: string;
  defaultOpenIndex?: number | null;
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);
  const items = curriculum ?? [];

  if (!items || items.length === 0) {
    return (
      <div className="bg-white rounded-[3rem] p-12 border border-slate-100 text-center shadow-sm">
        <div className="w-24 h-24 bg-sangalo-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <FaListCheck className="text-4xl text-sangalo-900" aria-hidden />
        </div>
        <h4 className="text-2xl font-black text-slate-800">Curriculum</h4>
        <p className="text-slate-500 font-semibold mt-2">
          The curriculum will be published soon.
        </p>
      </div>
    );
  }

  return (
    <section className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          {subtitle && (
            <div className="inline-flex items-center gap-3 bg-sangalo-50 text-sangalo-900 px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border border-sangalo-200">
              {subtitle}
            </div>
          )}
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">
            {title}
          </h2>
        </div>
      </div>

      <div className="space-y-4">
        {items.map((raw, i) => {
          const name = getCurriculumTitle(raw);
          const isOpen = openIndex === i;

          return (
            <div
              key={i}
              className={`rounded-[2rem] border transition-all ${
                isOpen ? "bg-slate-50 border-sangalo-200" : "bg-white border-slate-200"
              }`}
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left"
                aria-expanded={isOpen}
                aria-controls={`curriculum-panel-${i}`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-xs transition-all ${
                      isOpen
                        ? "bg-sangalo-900 text-white rotate-6"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {i + 1}
                  </div>
                  <h4
                    className={`text-lg md:text-xl font-black tracking-tight ${
                      isOpen ? "text-sangalo-900" : "text-slate-800"
                    }`}
                  >
                    {name}
                  </h4>
                </div>
                <div
                  className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all ${
                    isOpen
                      ? "bg-sangalo-900 text-white border-sangalo-900"
                      : "bg-white text-slate-500 border-slate-200"
                  }`}
                >
                  <FaChevronDown
                    className={`text-xs transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden
                  />
                </div>
              </button>

              <div
                id={`curriculum-panel-${i}`}
                className={`transition-all overflow-hidden ${
                  isOpen ? "max-h-[1200px] opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-6 pb-6 pt-0 space-y-8">
                  {!isCurriculumItem(raw) ? (
                    <p className="text-slate-600 font-semibold leading-relaxed">
                      {raw}
                    </p>
                  ) : (
                    <>
                      {(raw.duration ||
                        (raw.prerequisites && raw.prerequisites.length > 0)) && (
                        <div className="flex flex-wrap items-center gap-3">
                          {raw.duration && (
                            <span className="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-widest bg-slate-100 text-slate-700 px-3 py-1.5 rounded-lg">
                              <FaClock /> {raw.duration}
                            </span>
                          )}
                          {raw.prerequisites && raw.prerequisites.length > 0 && (
                            <span className="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-widest bg-slate-100 text-slate-700 px-3 py-1.5 rounded-lg">
                              Prereq: {raw.prerequisites.join(", ")}
                            </span>
                          )}
                        </div>
                      )}

                      <div className="grid gap-8">
                        <SectionList label="Objectives" items={raw.objectives} />
                        <SectionList label="Key Topics" items={raw.keyTopics} />
                        <SectionList label="Activities" items={raw.activities} />
                        <SectionList label="Deliverables" items={raw.deliverables} />
                        <SectionList label="Tools" items={raw.tools} />
                        <ReadingList items={raw.reading} />
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

/* -------------------------------------------------------------------------- */
/*                             Main Course Details                            */
/* -------------------------------------------------------------------------- */

interface CourseDetailsProps {
  course: Course;
  onBack: () => void;
  onNavigate?: (target: string) => void;
}

const CourseDetails = ({ course, onBack }: CourseDetailsProps) => {
  const [batches, setBatches] = useState<UpcomingBatch[]>([]);
  const [openAccordion, setOpenAccordion] = useState<number | null>(0);
  const [formData, setFormData] = useState({
    studentName: "",
    email: "",
    phone: "",
    preferredBatch: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Normalize instructor fields (supports {avatar,title,links} and legacy {image,role})
  const instructor = course.instructor as any;
  const instructorName: string = instructor?.name ?? "Program Mentor";
  const instructorAvatar: string =
    instructor?.avatar ?? instructor?.image ?? "https://i.pravatar.cc/150?u=mentor";
  const instructorTitle: string = instructor?.title ?? instructor?.role ?? "Instructor";
  const instructorBio: string =
    instructor?.bio ?? "Mentoring driven learners to industry readiness.";
  const instructorLinkedIn: string | undefined = instructor?.links?.linkedin;
  const instructorPortfolio: string | undefined =
    instructor?.links?.portfolio || instructor?.links?.twitter;

  const heroStats: { label: string; val: string; Icon: React.ElementType }[] = [
    { label: "Intensity", val: "Industrial", Icon: FaBolt },
    { label: "Lab Time", val: toHoursLabel(course.duration), Icon: FaMicrochip },
    { label: "Mentorship", val: "1:8 Ratio", Icon: FaUsers },
    { label: "Placement", val: "Direct Hire", Icon: FaBriefcase },
  ];

  useEffect(() => {
    const fetchBatches = async () => {
      try {
        const allBatches = await apiService.getBatches();
        setBatches(
          (allBatches || []).filter(
            (b) => b.courseId === course.id || b.courseTitle === course.title
          )
        );
      } catch {
        setBatches([]);
      }
    };
    fetchBatches();
    window.scrollTo(0, 0);
  }, [course]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await apiService.submitEnrollment({
        ...formData,
        courseId: course.id,
        courseTitle: course.title,
      });
      setSuccess(true);
    } catch (err) {
      alert("Failed to submit enrollment. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <div className="flex-grow flex items-center justify-center p-6">
          <div className="max-w-md w-full text-center space-y-8 animate-in zoom-in">
            <div className="relative">
              <div className="absolute inset-0 bg-green-400 blur-3xl opacity-20 animate-pulse" />
              <div className="w-28 h-28 bg-green-500 text-white rounded-[2.5rem] flex items-center justify-center text-5xl mx-auto shadow-4xl relative z-10 border-4 border-white">
                <FaCheck aria-hidden />
              </div>
            </div>
            <div className="space-y-2">
              <h2 className="text-4xl font-black text-slate-900 tracking-tight">
                Application Sent!
              </h2>
              <p className="text-slate-500 font-semibold px-6">
                We've reserved a tentative spot for you. Our counselor will call
                you within 24 hours to confirm.
              </p>
            </div>
            <button
              onClick={onBack}
              className="bg-sangalo-900 text-white px-12 py-5 rounded-2xl font-black uppercase tracking-widest text-xs shadow-2xl shadow-sangalo-900/30 hover:-translate-y-1 transition-all"
            >
              Return to Catalog
            </button>
          </div>
        </div>
      </div>
    );
  }

  const overviewItems: {
    title: string;
    desc: string;
    Icon: React.ElementType;
  }[] = [
    {
      title: "Industrial Lab sessions",
      desc: "Real-world office experience instead of boring classrooms.",
      Icon: FaBuilding,
    },
    {
      title: "Live Project Shadowing",
      desc: "Work alongside senior architects on live enterprise apps.",
      Icon: FaUsers,
    },
    {
      title: "Career Prep",
      desc: "Optimization of GitHub, LinkedIn, and mock interview drills.",
      Icon: FaRocket,
    },
    {
      title: "Direct Hiring",
      desc: "Top 20% performers are directly hired by our software house.",
      Icon: FaHandshake,
    },
  ];

  const outcomes: {
    label: string;
    desc: string;
    Icon: React.ElementType;
  }[] = [
    { label: "Industrial Lab", desc: "Real-world office environment.", Icon: FaBuilding },
    { label: "Cloud Access", desc: "Enterprise cloud resources.", Icon: FaServer },
    { label: "Certification", desc: "Industry recognized credentials.", Icon: FaCertificate },
    { label: "Global Job Sync", desc: "International interview prep.", Icon: FaGlobe },
  ];

  const heroImageSrc = toHeroImageSrc(course.image);

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-32">
      {/* ===================== Enhanced Cinematic Hero ===================== */}
   {/* ===================== Enhanced Cinematic Hero (Improved Readability) ===================== */}
<header className="relative h-[420px] md:h-[300px] overflow-hidden">
  <Image
    src={heroImageSrc}
    alt={course.title}
    title={course.title}
    fill
    priority
    sizes="100vw"
    className="object-cover"
    placeholder="blur"
    blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIwIiBoZWlnaHQ9IjE4MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCBmaWxsPSIjZWVlIiB3aWR0aD0iMzIwIiBoZWlnaHQ9IjE4MCIvPjwvc3ZnPg=="
  />

  {/* Layer 1: Gentle global darken */}
  <div className="absolute inset-0 pointer-events-none bg-black/30" />

  {/* Layer 2: Vertical gradient for top/bottom clarity */}
  <div
    aria-hidden
    className="absolute inset-0 pointer-events-none"
    style={{
      background:
        "linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.25) 30%, rgba(0,0,0,0.35) 100%)",
    }}
  />

  {/* Layer 3: Side-to-center soft fade to ensure center text area is clear */}
  <div
    aria-hidden
    className="absolute inset-0 pointer-events-none"
    style={{
      background:
        "linear-gradient(90deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.15) 30%, rgba(0,0,0,0.15) 70%, rgba(0,0,0,0.35) 100%)",
    }}
  />

  {/* Content overlay */}
  <div className="absolute inset-x-0 bottom-10 px-6">
    <div className="max-w-[1400px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
        {/* Text block wrapped with subtle blur + translucent card */}
        <div className="space-y-4 backdrop-blur-[2px]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-black uppercase tracking-widest bg-white/90 text-slate-900 px-3 py-1.5 rounded-full">
              {course.category} Track
            </span>
            <span className="text-[10px] font-black uppercase tracking-widest bg-sangalo-900 text-white px-3 py-1.5 rounded-full">
              {course.module}
            </span>
            <span className="text-[10px] font-black uppercase tracking-widest bg-white/90 text-slate-900 px-3 py-1.5 rounded-full">
              {course.duration}
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-[1.05] text-balance hero-text-shadow">
            {course.title}
          </h1>

          <p className="text-white/90 text-base md:text-lg font-medium max-w-2xl hero-text-shadow">
            {course.description}
          </p>
        </div>

        {/* Price Box with slight elevation */}
        <div className="bg-white/95 backdrop-blur px-6 py-5 rounded-2xl border shadow-md self-start md:self-end">
          <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">
            Program Fee
          </div>
          <div className="text-3xl font-black text-sangalo-900">
            Rs. {course.price?.toLocaleString("en-NP")}
          </div>
        </div>
      </div>
    </div>
  </div>
</header>
{/* =================== /Enhanced Cinematic Hero ====================== */}
      {/* =================== /Enhanced Cinematic Hero ====================== */}

      <div className="max-w-[1400px] mx-auto px-6 grid lg:grid-cols-12 gap-16 mt-24">
        {/* Left Column: Details, Curriculum, Syllabus */}
        <div className="lg:col-span-8 space-y-24">
          {/* Overview Section */}
          <section id="overview" className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-3 bg-sangalo-50 text-sangalo-900 px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border border-sangalo-200">
                <FaCircleCheck /> Strategic Learning Outcomes
              </div>
              <h2 className="text-4xl font-black text-slate-900 tracking-tight">
                What you will learn
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-8">
              {[
                {
                  title: "Industrial Lab sessions",
                  desc: "Real-world office experience instead of boring classrooms.",
                  Icon: FaBuilding,
                },
                {
                  title: "Live Project Shadowing",
                  desc: "Work alongside senior architects on live enterprise apps.",
                  Icon: FaUsers,
                },
                {
                  title: "Career Prep",
                  desc: "Optimization of GitHub, LinkedIn, and mock interview drills.",
                  Icon: FaRocket,
                },
                {
                  title: "Direct Hiring",
                  desc: "Top 20% performers are directly hired by our software house.",
                  Icon: FaHandshake,
                },
              ].map((item, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="w-14 h-14 rounded-[1.5rem] bg-white border border-slate-100 flex items-center justify-center shrink-0 shadow-sm text-sangalo-900 group-hover:bg-sangalo-900 group-hover:text-white transition-all duration-500">
                    <item.Icon className="text-xl" aria-hidden />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-black text-slate-900 text-lg">{item.title}</h4>
                    <p className="text-sm text-slate-500 font-medium leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Curriculum Accordion (Title + Content) */}
          <CurriculumAccordion
            title="Curriculum Modules"
            subtitle="Roadmap to Expertise"
            curriculum={course.curriculum as MixedCurriculumItem[]}
          />

          {/* Syllabus Section */}
          <section id="syllabus" className="space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-3 bg-sangalo-50 text-sangalo-900 px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border border-sangalo-200">
                  <FaScroll /> Structured Course Syllabus
                </div>
                <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
                  Weekly Breakdown
                </h2>
              </div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 border-b-2 border-slate-100 pb-1">
                Batch Cycle: 2025/26 Updated
              </p>
            </div>

            <div className="space-y-6">
              {course.syllabus && course.syllabus.length > 0 ? (
                course.syllabus.map((module, i) => (
                  <SyllabusAccordionItem
                    key={i}
                    module={module}
                    index={i}
                    isOpen={openAccordion === i}
                    onToggle={() => setOpenAccordion(openAccordion === i ? null : i)}
                  />
                ))
              ) : (
                <div className="space-y-10">
                  <div className="bg-white rounded-[3.5rem] p-12 md:p-16 border border-slate-100 text-center space-y-8 shadow-sm">
                    <div className="w-24 h-24 bg-sangalo-50 rounded-full flex items-center justify-center mx-auto mb-4">
                      <FaListCheck className="text-4xl text-sangalo-900" aria-hidden />
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-2xl font-black text-slate-800 tracking-tight">
                        Dynamic Learning Path
                      </h4>
                      <p className="text-slate-500 font-semibold max-w-lg mx-auto leading-relaxed">
                        This specialized track follows our proprietary Agile Curriculum model,
                        adapting to current industry trends in real time.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {course.syllabus && course.syllabus.length > 5 && (
              <div className="text-center pt-8">
                <p className="text-slate-400 font-bold text-sm">
                  And {course.syllabus.length - 5} more specialized advanced modules...
                </p>
              </div>
            )}
          </section>

          {/* Instructor Card */}
          {course.instructor && (
            <section className="relative overflow-hidden group">
              <div className="absolute inset-0 bg-sangalo-950 rounded-[4rem] group-hover:scale-[1.01] transition-transform duration-500" />
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-sangalo-900/40 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />

              <div className="relative z-10 p-12 md:p-16 flex flex-col md:flex-row items-center gap-12 lg:gap-16">
                <div className="shrink-0 relative">
                  <div className="absolute inset-0 bg-white/20 blur-3xl rounded-[3rem] animate-pulse" />
                  <img
                    src={instructorAvatar}
                    className="w-56 h-56 md:w-72 md:h-72 rounded-[3.5rem] object-cover border-[8px] border-white/10 shadow-4xl relative z-10"
                    alt={instructorName}
                  />
                  <div className="absolute -bottom-6 -right-6 bg-white text-sangalo-900 px-8 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-2xl z-20">
                    {instructorTitle}
                  </div>
                </div>

                <div className="space-y-8 text-center md:text-left flex-grow">
                  <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 text-sangalo-400 text-[10px] font-black uppercase tracking-[0.4em]">
                      <span className="w-2 h-2 rounded-full bg-sangalo-400" /> Lead Program
                      Mentor
                    </div>
                    <h3 className="text-5xl font-black text-white tracking-tighter">
                      {instructorName}
                    </h3>
                    <p className="text-xl text-indigo-300 font-bold uppercase tracking-tight">
                      {instructorTitle}
                    </p>
                  </div>

                  <p className="text-xl text-blue-50/70 font-medium leading-relaxed max-w-2xl italic border-l-4 border-sangalo-800 pl-8">
                    "{instructorBio}"
                  </p>

                  <div className="flex flex-wrap justify-center md:justify-start gap-5 pt-4">
                    <button className="bg-white text-sangalo-900 px-10 py-4.5 rounded-[1.8rem] font-black text-[11px] uppercase tracking-widest shadow-xl hover:bg-sangalo-50 transition-all active:scale-95">
                      Request Consultation
                    </button>
                    <div className="flex gap-4">
                      {instructorLinkedIn && (
                        <a
                          href={instructorLinkedIn}
                          target="_blank"
                          rel="noreferrer"
                          className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center hover:bg-white/20 transition-all text-white border border-white/5"
                          aria-label="Mentor LinkedIn"
                        >
                          <FaLinkedinIn className="text-lg" />
                        </a>
                      )}
                      {instructorPortfolio && (
                        <a
                          href={instructorPortfolio}
                          target="_blank"
                          rel="noreferrer"
                          className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center hover:bg-white/20 transition-all text-white border border-white/5"
                          aria-label="Mentor Portfolio"
                        >
                          <FaGithub className="text-lg" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Outcomes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {outcomes.map((o, i) => (
              <div
                key={i}
                className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-700 group"
              >
                <div className="w-14 h-14 bg-slate-50 text-sangalo-900 rounded-2xl flex items-center justify-center text-2xl mb-8 group-hover:bg-sangalo-900 group-hover:text-white transition-all duration-500 shadow-inner">
                  <o.Icon aria-hidden />
                </div>
                <h4 className="font-black text-slate-900 mb-3 text-lg">{o.label}</h4>
                <p className="text-xs text-slate-500 font-bold leading-relaxed">
                  {o.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Sticky Form */}
        <div className="lg:col-span-4">
          <div className="sticky top-32 space-y-10">
            <div className="bg-white rounded-[4rem] p-10 md:p-14 shadow-4xl border border-white relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-48 h-48 bg-sangalo-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none group-hover:scale-150 transition-transform duration-1000" />

              <div className="relative z-10 space-y-12">
                <div className="space-y-4 text-center">
                  <h3 className="text-3xl font-black text-slate-900 tracking-tight">
                    Reserve Your Lab Slot
                  </h3>
                  <p className="text-slate-400 font-bold text-sm">
                    Limited seats: 8 students per batch maximum.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">
                      Candidate Full Name
                    </label>
                    <input
                      required
                      type="text"
                      value={formData.studentName}
                      onChange={(e) =>
                        setFormData({ ...formData, studentName: e.target.value })
                      }
                      className="w-full px-8 py-5.5 bg-slate-50 border-none rounded-[2rem] outline-none focus:ring-4 focus:ring-sangalo-900/5 font-black text-slate-800 transition-all"
                      placeholder="John Doe"
                    />
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">
                      Direct Contact Information
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        required
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full px-6 py-5 bg-slate-50 border-none rounded-[1.8rem] outline-none focus:ring-4 focus:ring-sangalo-900/5 font-bold text-slate-800 transition-all text-sm"
                        placeholder="Email"
                      />
                      <input
                        required
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full px-6 py-5 bg-slate-50 border-none rounded-[1.8rem] outline-none focus:ring-4 focus:ring-sangalo-900/5 font-bold text-slate-800 transition-all text-sm"
                        placeholder="Phone"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">
                      Module Preference Slot
                    </label>
                    <div className="relative">
                      <select
                        required
                        value={formData.preferredBatch}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            preferredBatch: e.target.value,
                          })
                        }
                        className="w-full px-8 py-5.5 bg-slate-50 border-none rounded-[2rem] outline-none focus:ring-4 focus:ring-sangalo-900/5 font-black text-slate-800 transition-all appearance-none cursor-pointer"
                      >
                        <option value="">Select Session Slot</option>
                        {batches.length > 0 ? (
                          batches.map((b) => (
                            <option key={b.id} value={b.time}>
                              {b.time} (Starts {b.startDate})
                            </option>
                          ))
                        ) : (
                          <option value="Waitlist">Join Priority Waitlist</option>
                        )}
                        <option value="Flexible">I'm flexible with timings</option>
                      </select>
                      <FaChevronDown className="absolute right-8 top-1/2 -translate-y-1/2 text-slate-300 pointer-events-none text-xs" />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">
                      Educational Background
                    </label>
                    <textarea
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="w-full px-8 py-6 bg-slate-50 border-none rounded-[2rem] outline-none focus:ring-4 focus:ring-sangalo-900/5 font-bold text-slate-800 transition-all resize-none text-sm"
                      rows={3}
                      placeholder="Briefly describe your current skills or goals..."
                    />
                  </div>

                  <button
                    disabled={loading}
                    type="submit"
                    className="w-full relative group/btn bg-sangalo-900 text-white py-6.5 rounded-[2.5rem] font-black uppercase tracking-[0.25em] text-xs shadow-4xl shadow-sangalo-900/30 active:scale-95 transition-all overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-4">
                      {loading ? <FaSpinner className="animate-spin" /> : <FaPaperPlane />}
                      {loading ? "Submitting..." : "Confirm Registration"}
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-sangalo-800 to-indigo-700 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500" />
                  </button>
                </form>

                <div className="pt-10 border-t border-slate-100 flex items-center justify-center gap-12">
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-2xl font-black text-slate-900">8</span>
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                      Max Batch
                    </span>
                  </div>
                  <div className="w-px h-12 bg-slate-100" />
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-2xl font-black text-sangalo-600">Free</span>
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                      Demo Lab
                    </span>
                  </div>
                </div>
              </div>

              {/* Support/Consultation Card */}
              <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-sm flex items-center gap-8 group hover:border-sangalo-200 transition-colors cursor-pointer">
                <div className="w-16 h-16 bg-sangalo-50 text-sangalo-900 rounded-[1.8rem] flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-500">
                  <FaHeadset />
                </div>
                <div>
                  <h4 className="font-black text-slate-900 leading-tight text-xl">
                    Need Guidance?
                  </h4>
                  <p className="text-[11px] text-slate-500 font-bold uppercase tracking-widest mt-1.5 flex items-center gap-2">
                    Talk to an Architect{" "}
                    <FaArrowRightLong className="text-sangalo-900 group-hover:translate-x-2 transition-transform" />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* /Right Column */}
      </div>
    </div>
  );
};

export default CourseDetails;