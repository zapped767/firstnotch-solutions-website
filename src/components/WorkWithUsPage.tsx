
'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Footer from '@/components/FirstNotchFooter';
import WorkWithUsArcHero from "../components/services/WorkWithUsArcHero";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Copy,
  GraduationCap,
  HeartHandshake,
  Mail,
  MapPin,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Wallet,
  X,
} from 'lucide-react';

const CAREERS_EMAIL = 'hr@firstnotch-solutions.com';

// ======================================================
// FIRSTNOTCH WORK WITH US — CONTENT
// ======================================================

const benefits = [
  {
    title: 'EPF contributions',
    Icon: ShieldCheck,
    body: 'EPF contributions start once you pass your probation period.',
  },
  {
    title: 'Structured breaks',
    Icon: Clock3,
    body: 'Each shift has fixed break times.',
  },
  {
    title: 'Training',
    Icon: GraduationCap,
    body: 'Ongoing training and career development programmes help you build new skills.',
  },
];

const culture = [
  {
    title: 'Your ideas are welcome',
    body: 'Staff are encouraged to suggest better ways of working, and good work is recognised.',
    Icon: Sparkles,
  },
  {
    title: 'Room to grow',
    body: 'As you gain experience you can learn new skills and take on new kinds of work.',
    Icon: TrendingUp,
  },
  {
    title: 'A mixed team',
    body: 'Colleagues come from different backgrounds and speak English, Sinhala, Tamil and Hindi.',
    Icon: Users,
  },
  {
    title: 'Respect and teamwork',
    body: 'People are expected to treat each other with respect. The team also takes part in social responsibility projects.',
    Icon: HeartHandshake,
  },
];

type Category = 'Marketing' | 'Sales' | 'HR';

type Role = {
  slug: string; title: string; category: Category; summary: string;
  experience: string; hours: string; location: string; department: string;
  overview: string[]; sections: { heading: string; items: string[] }[];
};

const roles: Role[] = [
  {
    "slug": "bpo-manager-business-development",
    "title": "BPO Manager (Business Development)",
    "category": "Sales",
    "summary": "Drive BPO revenue growth, acquire new clients and close high-value deals.",
    "experience": "5+ years",
    "hours": "10 AM – 7 PM",
    "location": "Colombo 04",
    "department": "",
    "overview": [
      "We are seeking a results-driven and highly motivated BPO Manager – Business Development to drive new business acquisition and revenue growth for our BPO services. The ideal candidate is a proactive sales hunter with a proven track record of generating new business opportunities from scratch, building strong client relationships, and closing high-value deals.",
      "This role involves identifying and targeting prospective clients, generating leads through multiple channels, managing the sales pipeline, delivering compelling proposals and presentations, negotiating contracts, and securing new business partnerships. The successful candidate will focus on expanding the company's client portfolio and achieving ambitious growth targets within local and international markets."
    ],
    "sections": [
      {
        "heading": "Business Development & Lead Generation",
        "items": [
          "Identify, research, and target potential clients requiring BPO services.",
          "Generate qualified leads through cold calling, email outreach, LinkedIn networking, referrals, and industry events.",
          "Build and maintain a robust sales pipeline of prospective clients.",
          "Develop and execute strategic plans to achieve business growth and revenue targets.",
          "Continuously monitor market trends, competitor activities, and emerging opportunities."
        ]
      },
      {
        "heading": "Client Acquisition & Sales",
        "items": [
          "Initiate and manage sales conversations with CEOs, business owners, directors, and decision-makers.",
          "Conduct discovery meetings to understand client needs and business challenges.",
          "Present BPO service offerings and customized solutions to prospective clients.",
          "Prepare and deliver compelling proposals, business presentations, and commercial quotations.",
          "Lead contract negotiations and successfully close deals.",
          "Achieve monthly, quarterly, and annual sales KPIs and revenue targets."
        ]
      },
      {
        "heading": "Relationship Management",
        "items": [
          "Build long-term relationships with new clients and stakeholders.",
          "Ensure a seamless transition from sales to operations during client onboarding.",
          "Maintain regular communication with clients to identify opportunities for additional business.",
          "Represent the company professionally at industry events, conferences, and networking activities."
        ]
      },
      {
        "heading": "Sales Management & Reporting",
        "items": [
          "Maintain accurate records of sales activities, pipeline progress, and forecasts using CRM systems.",
          "Track and report key sales metrics, conversion rates, and revenue performance.",
          "Prepare regular business development reports for management.",
          "Collaborate with marketing and operations teams to develop effective growth strategies."
        ]
      },
      {
        "heading": "Required Qualifications",
        "items": [
          "Bachelor’s degree in business administration, Marketing, Sales, Management, or a related field.",
          "Minimum 5+ years of experience in Business Development, Sales, or Client Acquisition within the BPO, outsourcing, IT services, or related industry.",
          "Proven experience in generating new business and closing high-value deals.",
          "Strong understanding of BPO services and outsourcing business models.",
          "Demonstrated success in meeting or exceeding sales targets."
        ]
      },
      {
        "heading": "Required Skills & Competencies",
        "items": [
          "Strong hunter mentality with a passion for generating new business.",
          "Excellent prospecting, lead generation, and pipeline management skills.",
          "Exceptional communication, presentation, and negotiation abilities.",
          "Ability to engage and influence C-level executives and business owners.",
          "Strong commercial acumen and strategic thinking.",
          "Proficiency in CRM systems and Microsoft Office applications.",
          "Self-motivated, target-oriented, and results-driven.",
          "Excellent networking and relationship-building capabilities.",
          "Ability to work independently and manage multiple opportunities simultaneously."
        ]
      }
    ]
  },
  {
    "slug": "social-media-content-creator",
    "title": "Social Media Content Creator",
    "category": "Marketing",
    "summary": "Create engaging graphics, videos and social content for company and client brands.",
    "experience": "1+ year",
    "hours": "10 AM – 7 PM",
    "location": "Colombo office",
    "department": "",
    "overview": [
      "We are seeking a creative and passionate Social Media Content Creator to develop engaging, innovative, and high-quality content that strengthens the online presence of both our company and our clients. This role is responsible for planning, creating, and managing content across various social media platforms, including Facebook, Instagram, LinkedIn, TikTok, and other digital channels.",
      "The ideal candidate should possess strong content creation skills, a keen eye for design, and experience in creating videos, reels, graphics, and compelling captions that resonate with target audiences. Staying up to date with social media trends, platform updates, and audience behaviour is essential to ensure content remains relevant and impactful.",
      "This position focuses on creating content for company and client brands and is not an influencer or personal-branding role."
    ],
    "sections": [
      {
        "heading": "Content Creation & Management",
        "items": [
          "Create engaging content for social media platforms including Facebook, Instagram, LinkedIn, TikTok, and other relevant channels.",
          "Develop creative content concepts aligned with brand objectives and marketing campaigns.",
          "Design and produce graphics, videos, reels, stories, and other visual content.",
          "Write compelling captions, copy, and social media content tailored to different audiences and platforms.",
          "Ensure all content maintains brand consistency and quality standards."
        ]
      },
      {
        "heading": "Content Planning & Strategy",
        "items": [
          "Develop and maintain monthly content calendars for company and client accounts.",
          "Plan content campaigns that support brand awareness, audience engagement, and lead generation objectives.",
          "Research industry trends, competitor activities, and audience preferences to generate fresh content ideas.",
          "Identify opportunities to capitalize on trending topics and digital marketing trends."
        ]
      },
      {
        "heading": "Social Media Management",
        "items": [
          "Schedule and publish content across social media platforms.",
          "Monitor content performance and audience engagement.",
          "Respond to comments, messages, and inquiries when required.",
          "Track key performance metrics and provide regular content performance reports."
        ]
      },
      {
        "heading": "Collaboration & Brand Development",
        "items": [
          "Work closely with the marketing team to align content with business goals and campaign objectives.",
          "Coordinate with designers, videographers, and other stakeholders when needed.",
          "Support branding initiatives for both internal and client projects.",
          "Contribute innovative ideas to enhance social media performance and audience growth."
        ]
      },
      {
        "heading": "Required Qualifications",
        "items": [
          "Diploma or Bachelor's Degree in Marketing, Digital Marketing, Mass Communication, Multimedia, Graphic Design, or a related field.",
          "Minimum 1 year of experience in social media content creation, digital marketing, or a similar role.",
          "Experience managing content across multiple social media platforms.",
          "Portfolio showcasing social media content, graphic design, and/or video editing work."
        ]
      },
      {
        "heading": "Required Skills & Competencies",
        "items": [
          "Strong creative thinking and storytelling abilities.",
          "Excellent written and verbal communication skills.",
          "Proficiency in graphic design tools such as Canva, Adobe Photoshop, Illustrator, or similar software.",
          "Experience with video editing tools such as CapCut, Adobe Premiere Pro, After Effects or similar platforms.",
          "Knowledge of current social media trends, algorithms, and best practices.",
          "Strong understanding of Facebook, Instagram, LinkedIn, TikTok, and other social media platforms.",
          "Ability to manage multiple brands and projects simultaneously.",
          "Strong attention to detail and organizational skills.",
          "Ability to work independently and collaboratively within a team environment."
        ]
      },
      {
        "heading": "Preferred Qualifications",
        "items": [
          "Experience working with agency clients or managing multiple brand accounts.",
          "Knowledge of social media analytics and performance reporting.",
          "Basic photography, videography, and content production skills.",
          "Familiarity with paid social media campaigns and digital advertising."
        ]
      }
    ]
  },
  {
    "slug": "business-development-executive",
    "title": "Business Development Executive",
    "category": "Sales",
    "summary": "Build international client relationships and convert new sales opportunities into partnerships.",
    "experience": "1–3 years / eligible fresh graduates",
    "hours": "11 AM – 8 PM",
    "location": "Colombo office",
    "department": "Retention",
    "overview": [
      "We are seeking a dynamic and motivated Business Development Executive to support the growth of our business by building strong relationships with international clients and identifying new sales opportunities. As the bridge between our company and prospective clients, you will play a key role in understanding client needs, nurturing relationships, managing accounts, and converting opportunities into successful business partnerships.",
      "This position is ideal for an ambitious individual with excellent communication and interpersonal skills, a proactive mindset, and a strong desire to learn and grow in a fast-paced, client-focused environment."
    ],
    "sections": [
      {
        "heading": "Business Development & Sales",
        "items": [
          "Identify and pursue new business opportunities in international markets.",
          "Generate and qualify leads through prospecting, networking, referrals, email outreach, LinkedIn, and other sales channels.",
          "Engage with prospective clients to understand their business requirements and present suitable solutions.",
          "Assist in preparing proposals, quotations, presentations, and sales documentation.",
          "Support negotiations and contribute to closing new business deals.",
          "Achieve individual sales targets and contribute to overall business growth objectives."
        ]
      },
      {
        "heading": "Client Relationship Management",
        "items": [
          "Build and maintain strong relationships with existing and prospective clients.",
          "Act as a key point of contact for client inquiries and communication.",
          "Understand client needs and ensure appropriate solutions are delivered.",
          "Maintain regular follow-ups to strengthen client relationships and identify future opportunities.",
          "Ensure a positive client experience throughout the sales and onboarding process."
        ]
      },
      {
        "heading": "Account Management & Coordination",
        "items": [
          "Manage assigned client accounts and ensure smooth communication between clients and internal teams.",
          "Coordinate with operations and other departments to ensure service delivery meets client expectations.",
          "Monitor client satisfaction and proactively address concerns or issues.",
          "Identify opportunities for account growth and upselling additional services."
        ]
      },
      {
        "heading": "Market Research & Reporting",
        "items": [
          "Conduct market research to identify industry trends, competitor activities, and potential business opportunities.",
          "Maintain accurate records of client interactions, sales activities, and pipeline updates in CRM systems.",
          "Prepare regular sales reports and updates for management.",
          "Track and report on key business development metrics and performance indicators."
        ]
      },
      {
        "heading": "Required Qualifications",
        "items": [
          "Bachelor's Degree or Diploma in Business Administration, Marketing, Management, International Business, or a related field.",
          "1-3 years of experience in Business Development, Sales, Client Relations, or a similar role.",
          "Experience working with international clients is an advantage.",
          "Fresh graduates with exceptional communication skills and a strong interest in sales are encouraged to apply."
        ]
      },
      {
        "heading": "Required Skills & Competencies",
        "items": [
          "Excellent verbal and written communication skills in English.",
          "Strong relationship-building and interpersonal skills.",
          "Confidence in interacting with international clients and business professionals.",
          "Strong negotiation and persuasion abilities.",
          "Proactive, self-motivated, and goal-oriented mindset.",
          "Ability to identify opportunities and convert them into business outcomes.",
          "Strong organizational and time-management skills.",
          "Ability to work independently as well as collaboratively within a team.",
          "Proficiency in Microsoft Office and CRM systems is an advantage.",
          "Willingness to learn and adapt in a fast-paced business environment."
        ]
      }
    ]
  },
  {
    "slug": "senior-hr-executive",
    "title": "Senior HR Executive",
    "category": "HR",
    "summary": "Manage recruitment, employee relations, HR operations and compliance.",
    "experience": "2–4 years",
    "hours": "10 AM – 7 PM",
    "location": "Colombo office",
    "department": "",
    "overview": [],
    "sections": [
      {
        "heading": "Key responsibilities",
        "items": [
          "Manage end-to-end recruitment: job postings, screening, interviews, offers and onboarding",
          "Maintain employee records and HR documentation",
          "Administer payroll inputs, leave, attendance and benefits",
          "Handle employee relations, grievances and disciplinary processes",
          "Ensure compliance with Sri Lankan labour laws and company policies",
          "Coordinate performance appraisals and training programmes",
          "Support employee engagement and retention initiatives",
          "Prepare HR reports and analytics for management"
        ]
      },
      {
        "heading": "Requirements",
        "items": [
          "Degree or HND in HR Management, Business or a related field",
          "2-4 years of HR experience, ideally in a similar role",
          "Sound knowledge of Sri Lankan labour legislation",
          "Strong communication, negotiation and conflict-resolution skills",
          "Proficiency in MS Office and HRIS tools",
          "High level of confidentiality and professionalism"
        ]
      },
      {
        "heading": "Preferred",
        "items": [
          "Professional HR qualification (e.g. CIPM)",
          "Experience in a fast-paced or growing company"
        ]
      }
    ]
  }
];

// Animated illustrations for the four career cards.
const ROLE_GIFS: Record<string, string> = {
  'bpo-manager-business-development':
  'https://res.cloudinary.com/firstnotchsolutions/image/upload/v1796878751/Animated_Businessman_Superhero_Cape_Loop.gif',
    
  'social-media-content-creator':
    'https://res.cloudinary.com/firstnotchsolutions/image/upload/v1796879330/Animated_Office_Worker_Typing_at_Desk.gif',
  'business-development-executive':
    'https://res.cloudinary.com/firstnotchsolutions/image/upload/v1796878807/Animated_Businessman_Pointing_Gesture.gif',
  'senior-hr-executive':
    'https://res.cloudinary.com/firstnotchsolutions/image/upload/v1796878751/Flying_Business_Superhero_Animation.gif',
};

const categories: Array<'All' | Category> = ['All', 'Sales', 'Marketing', 'HR'];

const faqs = [
  {
    q: 'Do I need experience?',
    a: 'Experience requirements vary by role. Fresh graduates with exceptional communication skills and a strong interest in sales are encouraged to apply for the Business Development Executive role.',
  },
  {
    q: 'What are the working hours?',
    a: 'The listed roles work Monday to Friday. Business Development Executive hours are 11am to 8pm; the other listed roles work 10am to 7pm.',
  },
  {
    q: 'Is the work in the office or from home?',
    a: 'All roles are office based. Working from home is not offered.',
  },
  {
    q: 'How long is probation?',
    a: 'The probation period has not yet been confirmed for this page. Ask our careers team for the current duration.',
  },
  {
    q: 'Which languages do I need?',
    a: 'Good English is needed for every role. Sinhala, Tamil or Hindi is useful for some client accounts.',
  },
];

const applySteps = [
  {
    title: 'Choose a role',
    body: 'Pick the open role that fits you best from the list above.',
  },
  {
    title: 'Send your CV',
    body: 'Email your CV to hr@firstnotch-solutions.com with the job title in the subject line.',
  },
  {
    title: 'Hear back',
    body: 'Shortlisted applicants are contacted to book the first test. The response timeframe is to be confirmed.',
  },
];

const quizQuestions: {
  title: string;
  choices: {
    label: string;
    category: Category;
  }[];
}[] = [
  {
    title: 'What do you enjoy most?',
    choices: [
      { label: 'Supporting employees', category: 'HR' },
      { label: 'Creating content', category: 'Marketing' },
      { label: 'Meeting new people', category: 'Sales' },
    ],
  },
  {
    title: 'What kind of task sounds interesting?',
    choices: [
      { label: 'Coordinating recruitment', category: 'HR' },
      { label: 'Planning a campaign', category: 'Marketing' },
      { label: 'Introducing a service', category: 'Sales' },
    ],
  },
  {
    title: 'Which skill would you like to build?',
    choices: [
      { label: 'People management', category: 'HR' },
      { label: 'Digital creativity', category: 'Marketing' },
      { label: 'Client relationships', category: 'Sales' },
    ],
  },
];

const gmailCompose = (title?: string) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CAREERS_EMAIL)}&su=${encodeURIComponent(
    title ? `Application – ${title}` : 'General CV – FirstNotch'
  )}`;

// ======================================================
// HOMEPAGE-STYLE GSAP SCROLL TEXT REVEAL
//
// Opacity: 0.2 → 1
// Start: top 88%
// End: bottom 50%
// Scrub: true
// ======================================================

function ScrollWords({ text }: { text: string }) {
  return (
    <span
      data-wu-read
      role="text"
      aria-label={text}
    >
      {text.split(/\s+/).map((word, index) => (
        <span
          key={index}
          data-wu-word
          aria-hidden="true"
          className="inline-block"
        >
          {word}
          {'\u00a0'}
        </span>
      ))}
    </span>
  );
}

// ======================================================
// HERO — RISING WORD ANIMATION
// ======================================================

function HeroWords({ text }: { text: string }) {
  return (
    <span role="text" aria-label={text}>
      {text.split(/\s+/).map((word, index) => (
        <span
          key={index}
          aria-hidden="true"
          className="-mb-[.12em] mr-[.2em] inline-block overflow-hidden pb-[.12em] align-bottom"
        >
          <span
            data-wu-rise
            className="inline-block"
          >
            {word}
          </span>
        </span>
      ))}
    </span>
  );
}

const titleClass =
  'text-[clamp(2rem,9vw,2.45rem)] font-semibold leading-[1.08] tracking-[-.055em] sm:text-[clamp(2.65rem,5.4vw,6rem)] sm:leading-[1.09] sm:tracking-[-.065em]';

const labelClass =
  'text-[9px] font-semibold uppercase tracking-[.18em] sm:text-[11px] sm:tracking-[.2em]';

// ======================================================
// MAIN PAGE
// ======================================================

export default function WorkWithUsPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const growthRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  const [filter, setFilter] =
    useState<'All' | Category>('All');

  const [selectedRole, setSelectedRole] =
    useState<Role | null>(null);

  const [today, setToday] = useState('');
  const [officeOpen, setOfficeOpen] =
    useState<boolean | null>(null);

  const [resultBand, setResultBand] =
    useState(1);

  const [faqOpen, setFaqOpen] =
    useState<number | null>(0);

  const [copied, setCopied] = useState(false);

  const [quizStep, setQuizStep] = useState(0);

  const [quizAnswers, setQuizAnswers] =
    useState<Category[]>([]);

  const [suggested, setSuggested] =
    useState<Category | null>(null);

  const [quizHidden, setQuizHidden] =
    useState(false);

  // ====================================================
  // COLOMBO DATE AND OFFICE HOURS
  // ====================================================

  useEffect(() => {
    const update = () => {
      const parts = new Intl.DateTimeFormat(
        'en-GB',
        {
          timeZone: 'Asia/Colombo',
          weekday: 'short',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }
      ).formatToParts(new Date());

      const get = (type: string) =>
        parts.find(
          (part) => part.type === type
        )?.value ?? '';

      const day = get('weekday');

      const minutes =
        Number(get('hour')) * 60 +
        Number(get('minute'));

      setToday(day);

      setOfficeOpen(
        !['Sat', 'Sun'].includes(day) &&
          minutes >= 600 &&
          minutes < 1140
      );
    };

    update();

    const interval = window.setInterval(
      update,
      60000
    );

    return () =>
      window.clearInterval(interval);
  }, []);

  // Open a job drawer from a shared URL hash.
  useEffect(() => {
    const slug =
      window.location.hash.slice(1);

    const found = roles.find(
      (role) => role.slug === slug
    );

    if (found) {
      setSelectedRole(found);
    }
  }, []);

  // ====================================================
  // GSAP + NATIVE SCROLL
  // ====================================================

  useEffect(() => {
    const root = rootRef.current;

    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        const context = gsap.context(() => {

          // ============================================
          // EXACT HOMEPAGE SCROLL HEADING REVEAL
          // ============================================

          root
            .querySelectorAll<HTMLElement>(
              '[data-wu-read]'
            )
            .forEach((element) => {
              const words =
                element.querySelectorAll(
                  '[data-wu-word]'
                );

              if (!words.length) return;

              gsap.fromTo(
                words,
                {
                  opacity: 0.2,
                },
                {
                  opacity: 1,
                  stagger: 0.12,
                  ease: 'none',

                  scrollTrigger: {
                    trigger: element,
                    start: 'top 88%',
                    end: 'bottom 50%',
                   scrub: 0.8,
                  },
                }
              );
            });

          // ============================================
          // HERO HEADING RISE FROM BOTTOM
          // ============================================

          const heroWords = root.querySelectorAll<HTMLElement>('[data-wu-rise]');
          if (heroWords.length > 0) {
            gsap.fromTo(heroWords, { yPercent: 110, opacity: 0 }, {
              yPercent: 0, opacity: 1, duration: 1.1,
              stagger: 0.075, ease: 'power4.out', delay: 0.12,
            });
          }

          // ============================================
          // PARAGRAPHS AND CARDS FADE UP
          // ============================================

          root
            .querySelectorAll<HTMLElement>(
              '[data-wu-in]'
            )
            .forEach((element) => {
              gsap.fromTo(
                element,
                {
                  y: 32,
                  opacity: 0,
                },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.85,
                  ease: 'power3.out',

                  scrollTrigger: {
                    trigger: element,
                    start: 'top 90%',
                    once: true,
                  },
                }
              );
            });

          // ============================================
          // PAGE SCROLL PROGRESS
          // ============================================

          if (progressRef.current) {
            gsap.fromTo(
              progressRef.current,
              {
                scaleY: 0,
              },
              {
                scaleY: 1,
                ease: 'none',

                scrollTrigger: {
                  trigger: root,
                  start: 'top top',
                  end: 'bottom bottom',
                  scrub: true,
                },
              }
            );
          }

          // ============================================
          // CAREER LADDER PROGRESS LINE
          // ============================================

          if (growthRef.current) {
            gsap.fromTo(
              growthRef.current,
              {
                scaleX: 0,
              },
              {
                scaleX: 1,
                ease: 'none',

                scrollTrigger: {
                  trigger: '#wu-growth',
                  start: 'top 80%',
                  end: 'bottom 45%',
                  scrub: true,
                },
              }
            );
          }

          // ============================================
          // BENEFITS MARQUEE
          // ============================================

          if (marqueeRef.current) {
            gsap.to(marqueeRef.current, {
              xPercent: -50,
              duration: 32,
              ease: 'none',
              repeat: -1,
            });
          }
        }, root);

        return () => {
          context.revert();
        };
      }
    );

    let active = true;

    document.fonts?.ready.then(() => {
      if (active) {
        ScrollTrigger.refresh();
      }
    });

    return () => {
      active = false;
      mm.revert();
    };
  }, []);

  // ====================================================
  // ACCESSIBLE JOB DETAILS DRAWER
  // ====================================================

  useEffect(() => {
    if (!selectedRole) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow =
      'hidden';

    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeRole();
      }

      if (
        event.key === 'Tab' &&
        drawerRef.current
      ) {
        const focusable =
          Array.from(
            drawerRef.current.querySelectorAll<HTMLElement>(
              'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
            )
          );

        if (!focusable.length) return;

        const first = focusable[0];

        const last =
          focusable[focusable.length - 1];

        if (
          event.shiftKey &&
          document.activeElement === first
        ) {
          event.preventDefault();
          last.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === last
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener(
      'keydown',
      onKeyDown
    );

    let tween: gsap.core.Tween | null =
      null;

    if (
      drawerRef.current &&
      !window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
    ) {
      tween = gsap.fromTo(
        drawerRef.current,
        { xPercent: 100 },
        {
          xPercent: 0,
          duration: 0.48,
          ease: 'power3.out',
        }
      );
    }

    return () => {
      tween?.kill();

      document.body.style.overflow =
        previousOverflow;

      document.removeEventListener(
        'keydown',
        onKeyDown
      );
    };
  }, [selectedRole]);

  // ====================================================
  // JOB FILTERING
  // ====================================================

  const displayedRoles =
    filter === 'All'
      ? roles
      : roles.filter(
          (role) => role.category === filter
        );

  function openRole(role: Role) {
    window.history.replaceState(
      null,
      '',
      `#${role.slug}`
    );

    setSelectedRole(role);
  }

  function closeRole() {
    window.history.replaceState(
      null,
      '',
      '#roles'
    );

    setSelectedRole(null);
  }

  // ====================================================
  // OPTIONAL ROLE MATCHER
  // ====================================================

  function answerQuiz(category: Category) {
    const next = [
      ...quizAnswers,
      category,
    ];

    setQuizAnswers(next);

    if (
      quizStep <
      quizQuestions.length - 1
    ) {
      setQuizStep(quizStep + 1);
    } else {
      const counts: Record<
        Category,
        number
      > = {
        HR: 0,
        Marketing: 0,
        Sales: 0,
      };

      next.forEach(
        (value) => counts[value]++
      );

      const match = next.reduce(
        (best, candidate) =>
          counts[candidate] > counts[best]
            ? candidate
            : best,
        next[0]
      );

      setSuggested(match);
      setFilter('All');
    }
  }

  // ====================================================
  // COPY CAREERS EMAIL
  // ====================================================

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(
        CAREERS_EMAIL
      );

      setCopied(true);
    } catch {
      setCopied(false);
      window.location.href = gmailCompose();
    }
  }

  useEffect(() => {
    const media = window.matchMedia('(max-width: 639px)');
    if (!media.matches) return;

    const scrollers = Array.from(
      document.querySelectorAll<HTMLElement>('[data-mobile-auto-scroll]')
    );

    const timers = scrollers.map((scroller) =>
      window.setInterval(() => {
        const card = scroller.querySelector<HTMLElement>('[data-mobile-card]');
        if (!card) return;

        const step = card.offsetWidth + 12;
        const nearEnd =
          scroller.scrollLeft + scroller.clientWidth >=
          scroller.scrollWidth - step * 0.6;

        scroller.scrollTo({
          left: nearEnd ? 0 : scroller.scrollLeft + step,
          behavior: 'smooth',
        });
      }, 3200)
    );

    return () =>
      timers.forEach((timer) => window.clearInterval(timer));
  }, []);

  return (
    <div
      ref={rootRef}
      className="overflow-x-clip bg-white font-sans text-[#17191C]"
    >
      {/* PAGE SCROLL INDICATOR */}

      <div
        ref={progressRef}
        aria-hidden="true"
        className="pointer-events-none fixed right-0 top-0 z-[130] h-full w-[3px] origin-top scale-y-0 bg-[#B12025]"
      />

{/* ==============================================
    21ST.DEV ARC SPREAD HERO
============================================== */}

<WorkWithUsArcHero />
     

      {/* ==============================================
          BENEFITS
      ============================================== */}

      <section
        id="benefits"
        className="scroll-mt-[110px] bg-white px-5 py-[52px] sm:px-8 sm:py-[105px] lg:px-14 lg:py-[135px]"
      >
        <div className="mx-auto max-w-[1440px]">
          <p
            data-wu-in
            className={`${labelClass} text-[#B12025]`}
          >
            01 / WHAT YOU GET
          </p>

          <h2
            className={`${titleClass} mt-5 max-w-[1080px]`}
          >
            <ScrollWords
              text="A place to learn, earn and grow."
            />
          </h2>

          <div data-mobile-auto-scroll className="mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mt-12 md:grid md:overflow-visible md:pb-0 lg:grid-cols-12">
            {/* SALARY CARD */}

            <article
              data-wu-in
              data-mobile-card className="flex min-h-[235px] w-[82vw] shrink-0 snap-start flex-col rounded-[22px] bg-[#B12025] p-5 text-white sm:min-h-[345px] sm:w-auto sm:rounded-[29px] sm:p-10 lg:col-span-7"
            >
              <Wallet
                size={30}
                strokeWidth={1.5}
              />

              <div className="mt-auto pt-10">
                <h3 className="text-[30px] font-semibold tracking-[-.04em]">
                  Salary and incentives
                </h3>

                <p className="mt-3 max-w-[500px] text-[14px] leading-7 text-white/90">
                  A competitive salary, plus
                  monthly incentives based
                  on your results.
                </p>

                <label
                  htmlFor="wu-incentives"
                  className="mt-7 block text-[12px] font-semibold"
                >
                  Example results level:{' '}
                  {
                    ['Good', 'Great', 'Top'][
                      resultBand
                    ]
                  }
                </label>

                <input
                  id="wu-incentives"
                  type="range"
                  min={0}
                  max={2}
                  step={1}
                  value={resultBand}
                  onChange={(event) =>
                    setResultBand(
                      Number(event.target.value)
                    )
                  }
                  className="mt-4 w-full accent-white"
                />

                <p className="mt-3 text-[10px] text-white/75">
                  Illustrative levels only;
                  incentive amounts and
                  eligibility are confirmed
                  by HR.
                </p>
              </div>
            </article>

            {benefits.map(
              ({ title, Icon, body }, index) => (
                <article
                  data-wu-in
                  key={title}
                  data-mobile-card className={`flex min-h-[205px] w-[78vw] shrink-0 snap-start flex-col rounded-[22px] border border-[#B12025]/15 bg-[#fff9f9] p-5 sm:min-h-[245px] sm:w-auto sm:rounded-[29px] sm:p-8 ${
                    index === 0
                      ? 'lg:col-span-5'
                      : 'lg:col-span-6'
                  }`}
                >
                  <Icon
                    size={27}
                    className="text-[#B12025]"
                    strokeWidth={1.5}
                  />

                  <div className="mt-auto pt-8">
                    <h3 className="text-[23px] font-semibold tracking-[-.035em]">
                      {title}
                    </h3>

                    <p className="mt-3 text-[13px] leading-7 text-[#17191C]/70">
                      {body}
                    </p>
                  </div>
                </article>
              )
            )}

            <article
              data-wu-in
              data-mobile-card className="flex min-h-[205px] w-[78vw] shrink-0 snap-start flex-col rounded-[22px] border border-[#B12025]/15 bg-white p-5 sm:min-h-[245px] sm:w-auto sm:rounded-[29px] sm:p-8 lg:col-span-6"
            >
              <CheckCircle2
                size={28}
                className="text-[#B12025]"
              />

              <div className="mt-auto pt-8">
                <h3 className="text-[23px] font-semibold">
                  Relaxed dress code
                </h3>

                <p className="mt-3 text-[13px] leading-7 text-[#17191C]/70">
                  Smart casual Monday to
                  Thursday, black and white
                  on Wednesdays, and casual
                  Fridays and Poya days.
                </p>
              </div>
            </article>
          </div>

          {/* DRESS CODE WEEK STRIP */}

          <div className="mt-5 rounded-[22px] border border-[#B12025]/15 bg-[#fff9f9] p-4 sm:mt-8 sm:rounded-[28px] sm:p-9">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-[21px] font-semibold">
                Your workweek, your style
              </h3>

              <span className="text-[11px] text-[#B12025]">
                Colombo time · Poya days: casual
              </span>
            </div>

            <div
  data-mobile-auto-scroll
  className="mt-5 flex snap-x snap-mandatory gap-2 overflow-x-auto pb-2 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mt-7 sm:grid sm:grid-cols-5 sm:overflow-visible sm:pb-0 sm:gap-3"
>
              {[
                ['Mon', 'Smart casual'],
                ['Tue', 'Smart casual'],
                ['Wed', 'Black & white'],
                ['Thu', 'Smart casual'],
                ['Fri', 'Casual'],
              ].map(([day, mode]) => (
                <div
  key={day}
  data-mobile-card
  className={`w-[78px] shrink-0 snap-start rounded-[17px] border p-3 text-center sm:w-auto sm:shrink sm:p-5 ${
    today === day
      ? 'border-[#B12025] bg-[#B12025] text-white'
      : 'border-[#B12025]/15 bg-white'
  }`}
>
                  <p className="text-[12px] font-semibold">
                    {day}
                  </p>

                  <p className="mt-4 text-[10px] leading-5 sm:text-[12px]">
                    {mode}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==============================================
          COMPANY CULTURE
      ============================================== */}

      <section
        id="culture"
        className="bg-[#fff9f9] py-[52px] sm:py-[100px] lg:py-[135px]"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <p
            data-wu-in
            className={`${labelClass} text-[#B12025]`}
          >
            02 / WORKING AT FIRSTNOTCH
          </p>

          <h2
            className={`${titleClass} mt-5 max-w-[1150px]`}
          >
            <ScrollWords
              text="Good work is noticed. Good ideas are welcome."
            />
          </h2>

          <p
            data-wu-in
            className="mt-4 max-w-[700px] text-[11px] leading-6 text-[#17191C]/65 sm:mt-6 sm:text-[14px] sm:leading-8"
          >
            Colleagues from different
            backgrounds work together,
            learn from each other and
            take on new challenges.
          </p>
        </div>

        <div data-mobile-auto-scroll className="mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mt-10 sm:gap-4 sm:px-8 sm:pb-5 lg:px-14">
          {culture.map(
            ({ title, body, Icon }, index) => (
              <article
                key={title}
                data-mobile-card className={`flex min-h-[225px] w-[78vw] shrink-0 snap-start flex-col rounded-[22px] border p-5 sm:min-h-[325px] sm:w-[440px] sm:rounded-[27px] sm:p-8 ${
                  index === 0
                    ? 'border-[#B12025] bg-[#B12025] text-white'
                    : 'border-[#B12025]/15 bg-white'
                }`}
              >
                <Icon
                  size={29}
                  strokeWidth={1.5}
                  className={
                    index === 0
                      ? 'text-white'
                      : 'text-[#B12025]'
                  }
                />

                <div className="mt-auto pt-12">
                  <h3 className="text-[21px] font-semibold tracking-[-.035em] sm:text-[27px] sm:tracking-[-.04em]">
                    {title}
                  </h3>

                  <p
                    className={`mt-4 text-[13px] leading-7 ${
                      index === 0
                        ? 'text-white/85'
                        : 'text-[#17191C]/70'
                    }`}
                  >
                    {body}
                  </p>

                  {title === 'A mixed team' && (
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {[
                        'English',
                        'සිංහල',
                        'தமிழ்',
                        'हिन्दी',
                      ].map((language) => (
                        <span
                          key={language}
                          className="rounded-full bg-[#fff1f1] px-3 py-1.5 text-[11px] text-[#B12025]"
                        >
                          {language}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            )
          )}
        </div>

        <p className="px-5 text-[11px] text-[#B12025] sm:px-8 lg:px-14">
          Swipe horizontally to explore our culture →
        </p>
      </section>

      {/* ==============================================
          JOB OPENINGS
      ============================================== */}

      <section
        id="roles"
       className="scroll-mt-[110px] bg-[#17191C] px-5 py-[38px] text-white sm:px-8 sm:py-[110px] lg:px-14 lg:py-[140px]"
      >
        <div className="mx-auto max-w-[1440px]">
          <p
            data-wu-in
            className={`${labelClass} text-[#F5B0B2]`}
          >
            03 / OPEN ROLES
          </p>

         <h2
  className="mt-3 max-w-[1050px] text-[26px] font-semibold leading-[1.08] tracking-[-.05em] sm:mt-5 sm:text-[clamp(2.65rem,5.4vw,6rem)] sm:leading-[1.09] sm:tracking-[-.065em]"
>
            <ScrollWords
              text="Find a role where you can do your best work."
            />
          </h2>

          <p
            data-wu-in
           className="mt-3 max-w-[760px] text-[9px] leading-[1.7] text-white/70 sm:mt-6 sm:text-[14px] sm:leading-8"
          >
            Explore opportunities across business development, marketing and human resources. All listed roles are full-time and onsite. Review the requirements before applying.
          </p>

          {/* JOB FILTERS */}

          <div
            role="group"
            aria-label="Filter job categories"
            className="mt-6 flex flex-wrap gap-2 sm:mt-9"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={
                  filter === category
                }
                onClick={() =>
                  setFilter(category)
                }
                className={`rounded-full border px-5 py-3 text-[12px] font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
                  filter === category
                    ? 'border-white bg-white text-[#17191C]'
                    : 'border-white/25 text-white hover:border-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* ROLE CARDS */}

          <div data-mobile-auto-scroll className="mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mt-10 md:grid md:overflow-visible md:pb-0 md:grid-cols-2">
            {displayedRoles.map((role) => (
              <article
                key={role.slug}
                id={role.slug}
               data-mobile-card className={`group relative isolate min-h-[185px] w-[78vw] shrink-0 snap-start scroll-mt-[130px] overflow-hidden rounded-[20px] border p-4 sm:min-h-[315px] sm:w-auto sm:rounded-[28px] sm:p-10 ${
                  suggested === role.category
                    ? 'border-white bg-[#B12025]'
                    : 'border-white/20 bg-[#25282C]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[13px] text-white/55">
                    {String(roles.indexOf(role) + 1).padStart(2, '0')}/{String(roles.length).padStart(2, '0')}
                  </span>

                  <span className="rounded-full border border-white/25 px-3 py-1.5 text-[10px]">
                    {role.category}
                  </span>
                </div>

                <div className="mt-7 sm:mt-14">
                <h3 className="text-[18px] font-semibold leading-[1.18] tracking-[-.035em] sm:text-[clamp(1.65rem,2.5vw,2.65rem)] sm:tracking-[-.045em]">
                    {role.title}
                  </h3>

                  <div className="relative z-10 pr-[100px] sm:pr-[120px] xl:pr-[180px]">
                 <p className="mt-3 max-w-[510px] text-[9px] leading-[1.65] text-white/75 sm:mt-4 sm:text-[13px] sm:leading-7">
                    {role.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2 text-[11px] text-white/90">
                    {[role.experience, role.hours, ...(role.department ? [role.department] : [])].map(item => <span key={item} className="rounded-full border border-white/20 px-3 py-1.5">{item}</span>)}
                  </div>

                  <p className="mt-3 text-[8px] text-white/60 sm:mt-4 sm:text-[11px]">
                    Full time · {role.location} · Onsite
                  </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    openRole(role)
                  }
                className="relative z-10 mt-5 inline-flex items-center gap-1.5 border-b border-white/40 pb-1.5 text-[9px] font-semibold transition group-hover:border-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:mt-8 sm:gap-2 sm:pb-2 sm:text-[12px]"
                >
                  View role & apply
                  <ArrowUpRight size={17} />
                </button>

                {/* ROLE ANIMATION — bottom-right corner */}
                {ROLE_GIFS[role.slug] && (
                  <div aria-hidden="true" className="pointer-events-none absolute bottom-2 right-2 z-0 h-[100px] w-[100px] sm:bottom-4 sm:right-4 sm:h-[120px] sm:w-[120px] xl:h-[180px] xl:w-[180px] motion-reduce:hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={ROLE_GIFS[role.slug]}
                      alt=""
                      width={180}
                      height={180}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain object-bottom"
                    />
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-[3px] w-0 bg-white transition-all duration-500 group-hover:w-full"
                />
              </article>
            ))}
          </div>

          {/* GENERAL CV */}

          <div className="mt-5 flex flex-wrap items-center justify-between gap-5 rounded-[25px] border border-dashed border-white/35 p-7 sm:p-9">
            <div>
              <h3 className="text-[23px] font-semibold">
                No role that fits?
              </h3>

              <p className="mt-2 text-[13px] leading-7 text-white/70">
                Send your CV anyway and say
                what kind of work you are
                looking for.
              </p>
            </div>

            <a
              target="_blank" rel="noopener noreferrer" href={gmailCompose()}
              className="inline-flex items-center gap-2 rounded-full bg-[#B12025] px-6 py-4 text-[12px] font-semibold text-white"
            >
              Send a general CV
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* ==============================================
          OPTIONAL ROLE MATCHER
      ============================================== */}

      <section
        id="wu-matcher"
        className="hidden bg-white px-5 py-[100px] sm:block sm:px-8 lg:px-14 lg:py-[130px]"
      >
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
          <div>
            <p
              data-wu-in
              className={`${labelClass} text-[#B12025]`}
            >
              04 / OPTIONAL ROLE MATCHER
            </p>

            <h2 className={`${titleClass} mt-5`}>
              <ScrollWords
                text="Which role fits you?"
              />
            </h2>

            <p className="mt-6 text-[14px] leading-8 text-[#17191C]/65">
              Three quick questions can suggest
              a starting point. This is not an
              assessment or hiring decision;
              every role stays available to explore.
            </p>
          </div>

          <div className="rounded-[29px] border border-[#B12025]/15 bg-[#fff9f9] p-7 sm:p-10">
            {quizHidden ? (
              <div>
                <h3 className="text-[21px] font-semibold">
                  All roles are open to explore.
                </h3>

                <button
                  type="button"
                  onClick={() => {
                    setQuizHidden(false);
                    setQuizStep(0);
                    setQuizAnswers([]);
                    setSuggested(null);
                  }}
                  className="mt-5 text-[12px] font-semibold text-[#B12025] underline"
                >
                  Try the role matcher
                </button>
              </div>
            ) : suggested ? (
              <div aria-live="polite">
                <span className="text-[12px] font-semibold uppercase tracking-[.15em] text-[#B12025]">
                  Suggested area
                </span>

                <h3 className="mt-4 text-[33px] font-semibold tracking-[-.05em]">
                  {suggested}
                </h3>

                <p className="mt-3 text-[13px] leading-7 text-[#17191C]/70">
                  Explore the highlighted role
                  above. You can still apply
                  for any position.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setQuizAnswers([]);
                      setQuizStep(0);
                      setSuggested(null);
                    }}
                    className="rounded-full border border-[#B12025]/20 px-5 py-3 text-[12px] font-semibold"
                  >
                    Try again
                  </button>

                  <a
                    href="#roles"
                    className="rounded-full bg-[#B12025] px-5 py-3 text-[12px] font-semibold text-white"
                  >
                    See suggested role
                  </a>
                </div>
              </div>
            ) : (
              <>
                <p className="text-[11px] font-semibold text-[#B12025]">
                  QUESTION {quizStep + 1} / 3
                </p>

                <div className="mt-4 flex gap-2">
                  {[0, 1, 2].map((index) => (
                    <span
                      key={index}
                      className={`h-1 flex-1 rounded-full ${
                        index <= quizStep
                          ? 'bg-[#B12025]'
                          : 'bg-[#B12025]/15'
                      }`}
                    />
                  ))}
                </div>

                <h3 className="mt-7 text-[24px] font-semibold">
                  {quizQuestions[quizStep].title}
                </h3>

                <div className="mt-6 grid gap-2 sm:grid-cols-2">
                  {quizQuestions[
                    quizStep
                  ].choices.map((choice) => (
                    <button
                      key={choice.label}
                      type="button"
                      onClick={() =>
                        answerQuiz(
                          choice.category
                        )
                      }
                      className="rounded-[14px] border border-[#B12025]/20 bg-white p-4 text-left text-[12px] font-semibold hover:border-[#B12025] hover:bg-[#fff2f2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#B12025]"
                    >
                      {choice.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setQuizHidden(true)
                  }
                  className="mt-6 text-[11px] text-[#17191C]/60 underline"
                >
                  Skip this quiz
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ==============================================
          CAREER GROWTH
      ============================================== */}

      <section
        id="wu-growth"
        className="bg-[#fff9f9] px-5 py-[36px] sm:px-8 sm:py-[110px] lg:px-14 lg:py-[145px]"
      >
        <div className="mx-auto max-w-[1400px]">
          <p
            data-wu-in
            className={`${labelClass} text-[#B12025]`}
          >
            05 / ROOM TO GROW
          </p>

          <h2
            className="mt-3 max-w-[1050px] text-[26px] font-semibold leading-[1.08] tracking-[-.05em] sm:mt-5 sm:text-[clamp(2.65rem,5.4vw,6rem)] sm:leading-[1.09] sm:tracking-[-.065em]"
          >
            <ScrollWords
              text="One role can open the door to the next."
            />
          </h2>

        <blockquote className="mt-5 max-w-[1050px] border-l-[3px] border-[#B12025] pl-3 text-[16px] font-medium leading-[1.35] tracking-[-.025em] text-[#17191C] sm:mt-10 sm:border-l-[5px] sm:pl-7 sm:text-[clamp(1.55rem,3.15vw,3.25rem)] sm:leading-[1.42] sm:tracking-[-.04em]">
            <ScrollWords
              text="I joined to answer calls. Within a year I was helping to train new starters on my team."
            />

           <footer className="mt-4 text-[9px] font-semibold not-italic tracking-normal text-[#B12025] sm:mt-6 sm:text-[12px]">
              Customer Support Executive, FirstNotch
            </footer>
          </blockquote>

          {/* CAREER PROGRESSION */}

          <div data-mobile-auto-scroll className="relative mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mt-16 md:grid md:overflow-visible md:pb-0 md:grid-cols-3">
            <div className="absolute left-0 right-0 top-[34px] hidden h-[3px] bg-[#B12025]/15 md:block">
              <div
                ref={growthRef}
                className="h-full origin-left bg-[#B12025]"
              />
            </div>

            {[
              'Customer Support Executive',
              'Trainer / mentor',
              'Senior role',
            ].map((stage, index) => (
              <div
                key={stage}
               data-mobile-card className="relative min-h-[155px] w-[74vw] shrink-0 snap-start rounded-[18px] border border-[#B12025]/15 bg-white p-4 sm:min-h-0 sm:w-auto sm:rounded-[24px] sm:p-7"
              >
               <span className="relative z-10 flex h-[38px] w-[38px] items-center justify-center rounded-full bg-[#B12025] text-[10px] font-semibold text-white sm:h-[50px] sm:w-[50px] sm:text-[13px]">
                  0{index + 1}
                </span>

                <h3 className="mt-5 text-[16px] font-semibold sm:mt-8 sm:text-[21px]">
                  {stage}
                </h3>

              <p className="mt-2 text-[9px] leading-[1.6] text-[#17191C]/65 sm:mt-3 sm:text-[12px] sm:leading-7">
                  {index === 0
                    ? 'Start in a customer support role.'
                    : index === 1
                      ? 'Build experience and help new starters learn.'
                      : 'Senior opportunities depend on your skills and available roles.'}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-5 text-[11px] text-[#17191C]/55">
            Illustrative career path; promotions
            and specific titles are not guaranteed.
          </p>
        </div>
      </section>

      {/* ==============================================
          HIRING PROCESS
      ============================================== */}

      <section
        id="process"
        className="bg-white px-5 py-[52px] sm:px-8 sm:py-[100px] lg:px-14 lg:py-[130px]"
      >
        <div className="mx-auto max-w-[1400px]">
          <p
            data-wu-in
            className={`${labelClass} text-[#B12025]`}
          >
            06 / OUR HIRING PROCESS
          </p>

          <h2
            className={`${titleClass} mt-5 max-w-[1050px]`}
          >
            <ScrollWords
              text="Every applicant is checked before an offer."
            />
          </h2>

          <p className="mt-4 text-[11px] leading-6 text-[#17191C]/65 sm:mt-5 sm:text-[13px] sm:leading-7">
            Expect a language test and, for most
            roles, a practical task. Work history
            and references are reviewed before
            any offer. The exact order and
            timing are to be confirmed.
          </p>

          <div data-mobile-auto-scroll className="mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mt-10 md:grid md:overflow-visible md:pb-0 md:grid-cols-4">
            {[
              'Language test',
              'Practical task',
              'Work history review',
              'Reference checks',
            ].map((name, index) => (
              <div
                data-wu-in
                key={name}
                data-mobile-card className="min-h-[170px] w-[72vw] shrink-0 snap-start rounded-[22px] border border-[#B12025]/15 bg-[#fff9f9] p-5 sm:min-h-0 sm:w-auto sm:rounded-[25px] sm:p-7"
              >
                <span className="text-[55px] font-semibold tracking-[-.08em] text-[#B12025]/25">
                  0{index + 1}
                </span>

                <h3 className="mt-7 text-[19px] font-semibold">
                  {name}
                </h3>
              </div>
            ))}
          </div>

          <Link
            href="/how-we-hire"
         className="mt-8 hidden items-center gap-2 text-[13px] font-semibold text-[#B12025] hover:underline sm:inline-flex"
          >
            See how we hire
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      {/* ==============================================
          HOW TO APPLY
      ============================================== */}

      <section
        id="apply"
        className="hidden scroll-mt-[110px] bg-[#B12025] px-5 py-[105px] text-white sm:block sm:px-8 lg:px-14 lg:py-[135px]"
      >
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
          <div>
            <p
              data-wu-in
              className={`${labelClass} text-white/75`}
            >
              07 / HOW TO APPLY
            </p>

            <h2
              className={`${titleClass} mt-5`}
            >
              <ScrollWords
                text="Three clear steps. Your next move starts here."
              />
            </h2>

            <p className="mt-7 text-[14px] leading-8 text-white/80">
              Have a CV ready? Send it directly
              to our careers team. You can
              apply for a named role or send
              a general CV.
            </p>
          </div>

          <div className="space-y-3">
            {applySteps.map((step, index) => (
              <article
                data-wu-in
                key={step.title}
                className="flex gap-5 rounded-[22px] border border-white/25 bg-white/10 p-6 sm:p-8"
              >
                <span className="text-[24px] font-semibold text-white/55">
                  0{index + 1}
                </span>

                <div>
                  <h3 className="text-[21px] font-semibold">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-[13px] leading-7 text-white/85">
                    {step.body}
                  </p>

                  {index === 1 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={copyEmail}
                        className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-[12px] font-semibold text-[#B12025]"
                      >
                        <Copy size={15} />
                        {copied
                          ? 'Copied email'
                          : 'Copy careers email'}
                      </button>

                      <a
                        target="_blank" rel="noopener noreferrer" href={gmailCompose()}
                        className="inline-flex items-center gap-2 rounded-full border border-white/35 px-5 py-3 text-[12px] font-semibold text-white"
                      >
                        Open email
                        <ArrowUpRight size={15} />
                      </a>
                    </div>
                  )}
                </div>
              </article>
            ))}

            <p className="mt-5 text-[12px] text-white/80">
              No role that fits? Email your
              CV anyway and say what kind
              of work you want.
            </p>
          </div>
        </div>
      </section>

      {/* ==============================================
          APPLICANT FAQ
      ============================================== */}

      <section
        id="wu-faq"
        className="bg-white px-5 pb-[35px] pt-[28px] sm:px-8 sm:py-[105px] lg:px-14 lg:py-[135px]"
      >
        <div className="mx-auto grid max-w-[1400px] gap-6 sm:gap-12 lg:grid-cols-[.82fr_1.18fr] lg:gap-20">
          <div>
            <p
              data-wu-in
              className={`${labelClass} text-[#B12025]`}
            >
              08 / APPLICANT QUESTIONS
            </p>

            <h2
              className="mt-3 text-[26px] font-semibold leading-[1.08] tracking-[-.05em] sm:mt-5 sm:text-[clamp(2.65rem,5.4vw,6rem)] sm:leading-[1.09] sm:tracking-[-.065em]"
            >
              <ScrollWords
                text="Questions from job applicants"
              />
            </h2>

           <span className="mt-4 inline-flex rounded-full bg-[#fff3f3] px-3 py-1.5 text-[9px] font-semibold text-[#B12025] sm:mt-6 sm:px-4 sm:py-2 sm:text-[11px]">
              All positions: Colombo office-based
            </span>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <article
                key={faq.q}
                className="overflow-hidden rounded-[19px] border border-[#B12025]/15 bg-[#fff9f9]"
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={
                      faqOpen === index
                    }
                    aria-controls={`wu-faq-${index}`}
                    onClick={() =>
                      setFaqOpen(
                        faqOpen === index
                          ? null
                          : index
                      )
                    }
                    className="flex w-full items-center justify-between gap-3 p-4 text-left text-[12px] font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#B12025] sm:gap-4 sm:p-6 sm:text-[14px]"
                  >
                    <span>{faq.q}</span>

                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-[#B12025] transition-transform ${
                        faqOpen === index
                          ? 'rotate-180'
                          : ''
                      }`}
                    />
                  </button>
                </h3>

                <div
                  id={`wu-faq-${index}`}
                  className={`grid transition-[grid-template-rows] duration-300 ${
                    faqOpen === index
                      ? 'grid-rows-[1fr]'
                      : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="border-t border-[#B12025]/10 px-6 pb-6 pt-4 text-[13px] leading-7 text-[#17191C]/70">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ==============================================
          CAREERS CONTACT
      ============================================== */}

      <section
        id="careers-contact"
        className="hidden bg-[#fff9f9] px-5 py-[100px] sm:block sm:px-8 lg:px-14 lg:py-[130px]"
      >
        <div className="mx-auto max-w-[1400px] rounded-[30px] border border-[#B12025]/15 bg-white p-8 sm:p-12 lg:p-16">
          <p
            data-wu-in
            className={`${labelClass} text-[#B12025]`}
          >
            CONTACT OUR CAREERS TEAM
          </p>

          <h2
            className={`${titleClass} mt-5 max-w-[1040px]`}
          >
            <ScrollWords
              text="Your application starts with an email."
            />
          </h2>

          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            <div>
              <Mail
                size={22}
                className="text-[#B12025]"
              />

              <p className="mt-4 text-[12px] font-semibold">
                Careers email
              </p>

              <a
                target="_blank" rel="noopener noreferrer" href={gmailCompose()}
                className="mt-2 block break-all text-[14px] text-[#B12025] underline"
              >
                {CAREERS_EMAIL}
              </a>
            </div>

            <div>
              <MapPin
                size={22}
                className="text-[#B12025]"
              />

              <p className="mt-4 text-[12px] font-semibold">
                Office
              </p>

              <p className="mt-2 text-[13px] leading-7 text-[#17191C]/65">
                No 1A, 1/1 R A De Mel Mawatha
                {' '}
                Colombo 4, Sri Lanka
              </p>
            </div>

            <div>
              <Clock3
                size={22}
                className="text-[#B12025]"
              />

              <p className="mt-4 text-[12px] font-semibold">
                Office hours
              </p>

              <p className="mt-2 text-[13px] leading-7 text-[#17191C]/65">
                Monday to Friday,
                10am–7pm, Sri Lanka time
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-[#B12025]/15 pt-8">
            <a
              target="_blank" rel="noopener noreferrer" href={gmailCompose()}
              className="inline-flex items-center gap-2 rounded-full bg-[#B12025] px-6 py-4 text-[12px] font-semibold text-white"
            >
              Send your CV
              <ArrowUpRight size={17} />
            </a>

            <Link
              href="/#contact"
              className="text-[12px] font-semibold text-[#B12025] underline"
            >
              Hiring a team for your business?
              Book a discovery call
            </Link>
          </div>
        </div>
      </section>

   {/* ==============================================
    FIRSTNOTCH GLOBAL FOOTER
============================================== */}

<Footer />

    

    

      {/* ==============================================
          JOB DETAILS DRAWER
      ============================================== */}

      {selectedRole && (
        <div
          className="fixed inset-0 z-[160] flex justify-end"
          role="presentation"
        >
          <button
            type="button"
            aria-label="Close job details"
            onClick={closeRole}
            className="absolute inset-0 cursor-default bg-[#17191C]/65"
          />

          <aside
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="wu-drawer-title"
            className="relative z-10 flex h-full w-full max-w-[760px] flex-col overflow-hidden bg-white text-[#17191C] shadow-2xl"
          >
            <header className="flex shrink-0 items-center justify-between border-b border-black/10 px-6 py-4 sm:px-9">
              <span className="text-[11px] font-semibold uppercase tracking-[.18em] text-[#B12025]">FirstNotch / Careers</span>
              <button ref={closeRef} type="button" onClick={closeRole} aria-label="Close job details" className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fff0f0] text-[#B12025]"><X size={22} /></button>
            </header>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-7 sm:px-9 sm:py-9">
              <p className="text-[11px] font-semibold uppercase tracking-[.16em] text-[#B12025]">{selectedRole.category}{selectedRole.department && ` / ${selectedRole.department}`}</p>
              <h2 id="wu-drawer-title" className="mt-3 text-[32px] font-semibold leading-[1.12] tracking-[-.045em] sm:text-[46px]">{selectedRole.title}</h2>
              <p className="mt-4 text-[14px] leading-7 text-[#17191C]/75">{selectedRole.summary}</p>
              <div className="mt-6 grid grid-cols-2 gap-3 rounded-[20px] bg-[#fff5f5] p-4 sm:p-6">
                {[["Location", selectedRole.location], ["Employment", "Full time · Onsite"], ["Experience", selectedRole.experience], ["Schedule", `Mon–Fri · ${selectedRole.hours}`]].map(([label, value]) => (
                  <div key={label}><p className="text-[10px] font-semibold uppercase tracking-wider text-[#B12025]">{label}</p><p className="mt-1 text-[13px] font-medium leading-6">{value}</p></div>
                ))}
              </div>
              {selectedRole.overview.length > 0 && <section className="mt-8"><h3 className="text-[21px] font-semibold">Job overview</h3>{selectedRole.overview.map(paragraph => <p key={paragraph} className="mt-3 text-[14px] leading-7 text-[#17191C]/75">{paragraph}</p>)}</section>}
              {selectedRole.sections.map(section => <section key={section.heading} className="mt-7 border-t border-black/10 pt-6"><h3 className="text-[19px] font-semibold tracking-tight">{section.heading}</h3><ul className="mt-4 space-y-3">{section.items.map(item => <li key={item} className="flex gap-3 text-[13px] leading-6 text-[#17191C]/80"><CheckCircle2 size={16} className="mt-1 shrink-0 text-[#B12025]"/><span>{item}</span></li>)}</ul></section>)}
            </div>
            <footer className="shrink-0 border-t border-black/10 bg-white px-6 py-4 sm:px-9">
              <a target="_blank" rel="noopener noreferrer" href={gmailCompose(selectedRole.title)} className="flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#B12025] px-6 text-[13px] font-semibold text-white hover:bg-[#94191e]">Apply by email <ArrowUpRight size={17}/></a>
              <p className="mt-2 text-center text-[11px] leading-5 text-[#17191C]/65">Gmail will open in a new tab. Attach your CV before sending.</p>
            </footer>
          </aside>
        </div>
      )}
    </div>
  );
}
