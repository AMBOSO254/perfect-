import { OpportunitySectionId, SuccessStory } from '../types/wellness';

export interface OpportunitySubNavItem {
  id: OpportunitySectionId;
  label: string;
  shortLabel: string;
  description: string;
}

export const OPPORTUNITY_SUB_NAV: OpportunitySubNavItem[] = [
  {
    id: 'explore',
    label: 'Explore the Opportunity',
    shortLabel: 'Explore',
    description: 'Entrepreneurship rooted in real wellness demand.',
  },
  {
    id: 'become-ibo',
    label: 'Become an IBO',
    shortLabel: 'Become an IBO',
    description: 'Step into Independent Business Ownership with structure.',
  },
  {
    id: 'how-it-works',
    label: 'How the Business Works',
    shortLabel: 'How It Works',
    description: 'Interactive 8-stage pathway from discovery to leadership.',
  },
  {
    id: 'leadership',
    label: 'Leadership and Mentorship',
    shortLabel: 'Leadership',
    description: 'Hands-on training, digital marketing, and team coaching.',
  },
  {
    id: 'stories',
    label: 'Success Stories',
    shortLabel: 'Success Stories',
    description: 'Real people, real journeys, real individually reported milestones.',
  },
  {
    id: 'join',
    label: 'Join the Business',
    shortLabel: 'Join',
    description: 'Connect with a consultant to review starter details.',
  },
];

export const INCOME_DISCLAIMER =
  'Income & Results Notice: OQATA Wellness Solutions is a legitimate product-driven wellness business, not a get-rich-quick scheme. There are no guaranteed earnings, salaries, or automatic payouts. Individual results vary widely based on personal effort, time invested, consistency, skill development, customer retention, and market conditions. All figures and milestones shown in leader stories represent individually reported historical achievements, not typical or guaranteed outcomes.';

export interface OpportunityPillar {
  title: string;
  description: string;
  tag: string;
  iconKey:
    | 'heart'
    | 'briefcase'
    | 'trending'
    | 'megaphone'
    | 'award'
    | 'users'
    | 'compass'
    | 'shield';
}

export const OPPORTUNITY_PILLARS: OpportunityPillar[] = [
  {
    title: 'Entrepreneurship Through Wellness',
    description:
      'Build a business around daily health solutions people already understand and need—organic nutrition, targeted organ care, and guided lifestyle wellness.',
    tag: 'Real Product Demand',
    iconKey: 'heart',
  },
  {
    title: 'Independent Business Owner (IBO)',
    description:
      'Operate your own independent wellness distribution business alongside your current job, studies, or family schedule—at a pace you control.',
    tag: 'Flexible Ownership',
    iconKey: 'briefcase',
  },
  {
    title: 'Additional Income Opportunities',
    description:
      'Earn according to verified company compensation guidelines through direct product sales, repeat customer orders, and team leadership development.',
    tag: 'Performance-Based',
    iconKey: 'trending',
  },
  {
    title: 'Digital Marketing & Sales Skills',
    description:
      'Gain practical experience in WhatsApp consultation, ethical social media education, customer follow-up, and simple presentation skills.',
    tag: 'Transferable Skills',
    iconKey: 'megaphone',
  },
  {
    title: 'Developing Leadership Skills',
    description:
      'Grow from an individual learner into a confident communicator, trainer, and team builder capable of mentoring others across borders.',
    tag: 'Personal Growth',
    iconKey: 'award',
  },
  {
    title: 'Mentorship & Structured Training',
    description:
      'Never figure it out alone. Plug into regular coaching sessions, product education calls, team rallies, and peer accountability.',
    tag: 'Guided Onboarding',
    iconKey: 'shield',
  },
  {
    title: 'Building a Customer Network',
    description:
      'Focus on education-first relationships—helping families choose natural wellness formulas and supporting them long-term for genuine repeat demand.',
    tag: 'Retention First',
    iconKey: 'users',
  },
  {
    title: 'Working Toward Financial Independence',
    description:
      'Build a tangible long-term asset through consistent daily habits, disciplined goal-setting, and community impact—step by step.',
    tag: 'Long-Term Vision',
    iconKey: 'compass',
  },
];

export interface IboJourneyStage {
  step: number;
  title: string;
  subtitle: string;
  description: string;
  whatYouDo: string[];
  outcome: string;
  timeframeHint: string;
}

export const IBO_JOURNEY_STAGES: IboJourneyStage[] = [
  {
    step: 1,
    title: 'Discover the Opportunity',
    subtitle: 'Learn honestly before you decide',
    description:
      'Attend an information briefing or review our wellness catalogue and leader stories. Ask real questions about products, expectations, effort required, and local availability.',
    whatYouDo: [
      'Explore Perfect Health Solutions & OQATA wellness formulas',
      'Read verified leader journeys and income disclaimers',
      'Speak directly with an active consultant on WhatsApp',
    ],
    outcome: 'Clarity on whether wellness entrepreneurship fits your goals and schedule.',
    timeframeHint: 'Day 1',
  },
  {
    step: 2,
    title: 'Understand the Business Model',
    subtitle: 'No hype—just how value is created',
    description:
      'Review how product retail margins, repeat customer orders, team volume bonuses, and leadership ranks work under official company compensation guidelines.',
    whatYouDo: [
      'Walk through the official OQATA presentation guide',
      'Understand Starter vs. Deluxe IBO registration options',
      'Align expectations around effort, consistency, and ethics',
    ],
    outcome: 'A clear, realistic roadmap with transparent compensation rules.',
    timeframeHint: 'Week 1',
  },
  {
    step: 3,
    title: 'Register as an IBO',
    subtitle: 'Activate your Independent Business Owner ID',
    description:
      'Complete official registration through your mentor to receive your personal distributor number, back-office dashboard access, and initial wellness product package.',
    whatYouDo: [
      'Receive your official IBO Distributor ID & portal login',
      'Select a starter product pack suited to your budget & market',
      'Experience the wellness products personally for authentic advocacy',
    ],
    outcome: 'Officially launched Independent Business Owner ready for onboarding.',
    timeframeHint: 'Week 1',
  },
  {
    step: 4,
    title: 'Receive Training & Mentorship',
    subtitle: 'Learn directly from active field leaders',
    description:
      'Join structured onboarding workshops covering product literacy, ethical wellness recommendations, goal setting, and simple daily income-producing activities.',
    whatYouDo: [
      'Complete product knowledge & safety standard briefings',
      'Join weekly mentorship sessions with team leaders',
      'Shadow live consultations and opportunity presentations',
    ],
    outcome: 'Confidence to educate customers responsibly without guesswork.',
    timeframeHint: 'Weeks 1–3',
  },
  {
    step: 5,
    title: 'Develop Marketing Skills',
    subtitle: 'Modern digital & offline outreach',
    description:
      'Learn how to turn everyday conversations and social platforms—WhatsApp, TikTok, Facebook, and community groups—into helpful, educational health dialogues.',
    whatYouDo: [
      'Share clear, non-exaggerated educational wellness content',
      'Practice listening-first customer discovery conversations',
      'Master ethical follow-up systems without being pushy',
    ],
    outcome: 'Repeatable daily lead and customer conversation skills.',
    timeframeHint: 'Months 1–2',
  },
  {
    step: 6,
    title: 'Build a Customer Network',
    subtitle: 'Serve people well so they return',
    description:
      'Convert interested learners into loyal wellness clients by guiding them on proper product use, nutrition habits, and check-ins—building sustainable repeat business.',
    whatYouDo: [
      'Deliver supplements smoothly across active delivery hubs',
      'Follow up with customers on their wellness progress',
      'Encourage satisfied customers to refer friends & family',
    ],
    outcome: 'A grounded base of real product users driving genuine sales.',
    timeframeHint: 'Months 2–4',
  },
  {
    step: 7,
    title: 'Develop Leadership Capabilities',
    subtitle: 'Help new IBOs succeed too',
    description:
      'When customers or peers ask how to earn alongside wellness, guide them through the same ethical onboarding process you completed—developing real leadership skills.',
    whatYouDo: [
      'Coach newly registered IBOs through their first 30 days',
      'Host small local study groups or online zoom briefings',
      'Track team growth and celebrate small wins consistently',
    ],
    outcome: 'Duplicable team culture built on mentorship and accountability.',
    timeframeHint: 'Months 4–12',
  },
  {
    step: 8,
    title: 'Grow the Business',
    subtitle: 'Expand across cities and borders',
    description:
      'Leverage pan-African distribution hubs—including Kenya, Uganda, Nigeria, Ghana, Cameroon, Zambia, Zimbabwe, and neighboring regions—to scale a resilient wellness enterprise.',
    whatYouDo: [
      'Collaborate at regional rallies & annual recognition events',
      'Develop independent leaders who can train their own teams',
      'Reinvest time and discipline toward long-term financial goals',
    ],
    outcome: 'A mature, scalable wellness business built on real impact and teamwork.',
    timeframeHint: 'Year 1+',
  },
];

export interface LeadershipModule {
  title: string;
  audience: string;
  description: string;
  topics: string[];
}

export const LEADERSHIP_MODULES: LeadershipModule[] = [
  {
    title: 'New IBO Launchpad',
    audience: 'First 30 Days',
    description:
      'Foundational onboarding so every new Independent Business Owner starts with clear expectations, product familiarity, and realistic daily habits.',
    topics: [
      'Official back-office dashboard walkthrough',
      'Core organic supplement education & certifications',
      'Ethical consultation and compliance guidelines',
    ],
  },
  {
    title: 'Digital Marketing & Storytelling',
    audience: 'Active Builders',
    description:
      'Practical workshops showing how leaders share authentic wellness education on WhatsApp, TikTok, and community channels without spam.',
    topics: [
      'Creating helpful short-form educational videos',
      'Managing WhatsApp customer inquiries smoothly',
      'Following up respectfully for long-term trust',
    ],
  },
  {
    title: 'Pan-African Leadership & Team Coaching',
    audience: 'Growing Team Leaders',
    description:
      'For IBOs mentoring others across borders—focused on public speaking, training duplication, regional coordination, and steady accountability.',
    topics: [
      'Hosting local & online opportunity briefings',
      'Coaching new leaders through early challenges',
      'Building multi-country teams with integrity',
    ],
  },
];

export const COMPENSATION_FACTORS = [
  {
    title: 'Direct Retail Profit',
    description:
      'Margin earned when helping retail customers purchase wellness formulas directly through your IBO account.',
  },
  {
    title: 'Sponsor & Starter Bonuses',
    description:
      'Structured bonuses tied to verified product packs when you introduce and onboard new Independent Business Owners.',
  },
  {
    title: 'Team Volume & Leadership Ranks',
    description:
      'Long-term bonuses aligned with active, verified team product sales and company rank qualifications (such as Starter IBO, Deluxe IBO, Silver, Gold, and Ruby Global Leader).',
  },
  {
    title: 'Recognition & Incentive Qualifications',
    description:
      'Earned milestones—such as annual anniversary honors, top-sponsor plaques, travel, or vehicle award programs—subject to official published company criteria.',
  },
];

export const INITIAL_SUCCESS_STORIES: SuccessStory[] = [
  {
    id: 'story-jalia-lukwago',
    slotNumber: 1,
    status: 'published',
    featured: true,
    order: 1,
    fullName: 'Jalia Lukwago',
    country: 'Uganda',
    profession: 'Former Teacher & Retail Side-Hustler',
    yearJoined: '2022–2023',
    storyTitle: 'From Chalkboard to Championship',
    profilePhoto: '/assets/stories/jalia/cover.jpg',
    personalIntroduction:
      'Jalia Lukwago began her career in the classroom as a dedicated teacher in Uganda while balancing extra retail side hustles—selling clothing and trousers from the trunk of a vehicle—to pursue greater financial independence.',
    beforeJoining:
      'While passionate about teaching students, Jalia experienced the common pressure of relying on a single paycheck and juggling time-consuming side businesses to stretch household income. Her guiding conviction remained clear: “The most important thing a woman can have – next to talent, of course – is her own financial independence.”',
    businessJourney:
      'Seeking a more scalable model built around real wellness demand and mentorship, Jalia stepped into entrepreneurship with OQATA Wellness Solutions. Starting from humble networking meetings and consistent daily learning, she transitioned from individual sales into coaching and stage leadership—eventually presenting her own story, “Jalia Lukwago’s Journey to Financial Freedom,” to packed rooms of aspiring leaders.',
    challenges:
      'Building a business from scratch while transitioning out of familiar routines required persistence, continuous learning, humility, and the courage to take one step of faith before results were visible.',
    achievements:
      'Over her verified company history, Jalia received an oversized cheque recognition dated 09/11/2024 for UGX 56,791,665 (OQATA Wellness Solutions Ltd, Kampala), was recognized as March Top 2 Earner Uganda (UGX 24,593,359 / $6,707) and April Top 2 Earner Uganda (UGX 28,659,769 / $7,816), achieved 2nd Year Anniversary Top 2 Earner (Uganda), and was honored with the Trailblazer $100,000 cumulative milestone recognition and the 1st Year Anniversary $15,000 Car Award.',
    leadershipExperience:
      'Known for strong mentorship and collaborative energy, Jalia regularly trains packed audiences of IBOs and champions pan-African teamwork—celebrating teams across Uganda, Kenya, Nigeria, and neighboring markets under the motto: “Team Wins = Proven Teamwork.”',
    recognition:
      'Ruby Global Leader rank recognition (2nd Year Anniversary stage ceremony with red RUBY sash), Trailblazer $100,000 milestone stage award, 2nd Year Anniversary Top 2 Earner (Uganda), and 1st Year Anniversary Car Award ($15,000).',
    lifestyleChanges:
      'Her presentation documents international travel experiences, sightseeing, shopping milestones, pilgrimage/travel to Medinah and Mecca, and ownership of a Toyota Prado SUV carrying the personalized plate “JALIA 01.”',
    futureGoals:
      'Looking ahead with OQATA, Jalia shares aspirations focused on family security, building a dream home, giving back to communities and children (“Giving what we can”), and supporting education initiatives.',
    personalTestimony:
      'Success in affiliate marketing is not reserved for the most educated or the richest people—it is for those who are willing to learn, stay consistent, and believe in themselves. Your future can change with one decision and one step of faith. “Start where you are. Use what you have. Do what you can.” — Arthur Ashe.',
    disclaimer:
      'All earnings, cheques, rank recognitions, travel, and car award milestones shown above are Jalia Lukwago’s individually reported historical achievements documented in her 2026 presentation. They are not typical, average, or guaranteed outcomes for every IBO.',
    presentationPdfUrl: '/assets/aistudio/Jalia__Lukwago_NEW_Close__2026__e69e8244.pdf',
    presentationLabel: 'View Original Presentation PDF (36 Slides)',
    highlights: [
      {
        label: 'Oversized Cheque (09/11/2024)',
        value: 'UGX 56.79M',
        note: 'Individually reported historical event recognition',
      },
      {
        label: 'Cumulative Milestone',
        value: 'Trailblazer $100K',
        note: '2nd Year Anniversary stage honor',
      },
      {
        label: 'Leadership Rank',
        value: 'Ruby Global Leader',
        note: 'Uganda Top 2 Earner recognition',
      },
      {
        label: '1st Anniversary Incentive',
        value: '$15,000 Car Award',
        note: 'Qualification-based historical award',
      },
    ],
    media: [
      {
        id: 'jalia-m-1',
        type: 'photo',
        url: '/assets/stories/jalia/cover.jpg',
        name: 'Jalia Lukwago Cover',
        caption: 'From Chalkboard to Championship — Official story cover.',
        order: 1,
      },
      {
        id: 'jalia-m-2',
        type: 'photo',
        url: '/assets/stories/jalia/before-1.jpg',
        name: 'Teaching Classroom',
        caption: 'Jalia in the classroom as a teacher before building her wellness business.',
        order: 2,
      },
      {
        id: 'jalia-m-3',
        type: 'photo',
        url: '/assets/stories/jalia/before-2.jpg',
        name: 'Retail Side Hustle',
        caption: 'Running an extra clothing retail side hustle from the trunk of a vehicle.',
        order: 3,
      },
      {
        id: 'jalia-m-4',
        type: 'recognition',
        url: '/assets/stories/jalia/team-1.jpg',
        name: 'Leadership & Mentorship Stage',
        caption: 'Sharing “Jalia Lukwago’s Journey to Financial Freedom” with leaders taking notes.',
        order: 4,
      },
      {
        id: 'jalia-m-5',
        type: 'photo',
        url: '/assets/stories/jalia/team-3.jpg',
        name: 'Pan-African Team Celebration',
        caption: '“Team Wins = Proven Teamwork” — celebrating leaders across Africa.',
        order: 5,
      },
      {
        id: 'jalia-m-6',
        type: 'recognition',
        url: '/assets/stories/jalia/cheque.jpg',
        name: 'Oversized Cheque Presentation',
        caption: 'Stage presentation of cheque dated 09/11/2024 (UGX 56,791,665). Individually reported historical achievement.',
        order: 6,
      },
      {
        id: 'jalia-m-7',
        type: 'certificate',
        url: '/assets/stories/jalia/award-1.jpg',
        name: 'Trailblazer Stage Ceremony',
        caption: '2nd Year Anniversary Trailblazer stage honor.',
        order: 7,
      },
      {
        id: 'jalia-m-8',
        type: 'recognition',
        url: '/assets/stories/jalia/award-2.jpg',
        name: 'Ruby Global Leader Graphic',
        caption: 'Ruby Global Leader rank recognition representing Uganda.',
        order: 8,
      },
      {
        id: 'jalia-m-9',
        type: 'recognition',
        url: '/assets/stories/jalia/award-3.jpg',
        name: 'Ruby Sash Ceremony',
        caption: 'On-stage Ruby Global Leader sash presentation.',
        order: 9,
      },
      {
        id: 'jalia-m-10',
        type: 'recognition',
        url: '/assets/stories/jalia/car-1.jpg',
        name: '1st Anniversary Car Award',
        caption: '1st Year Anniversary Car Award ($15,000 qualification milestone).',
        order: 10,
      },
      {
        id: 'jalia-m-11',
        type: 'photo',
        url: '/assets/stories/jalia/car-2.jpg',
        name: 'Toyota Prado Milestone',
        caption: 'Jalia Lukwago pictured alongside her Toyota Prado SUV.',
        order: 11,
      },
      {
        id: 'jalia-m-12',
        type: 'photo',
        url: '/assets/stories/jalia/travel-2.jpg',
        name: 'Travel to Mecca',
        caption: 'Personal travel milestone — pilgrimage experience in Mecca.',
        order: 12,
      },
      {
        id: 'jalia-m-13',
        type: 'photo',
        url: '/assets/stories/jalia/giving.jpg',
        name: 'Giving Back to Community',
        caption: 'Future vision anchored in community giving and supporting children.',
        order: 13,
      },
      {
        id: 'jalia-m-14',
        type: 'pdf',
        url: '/assets/aistudio/Jalia__Lukwago_NEW_Close__2026__e69e8244.pdf',
        name: 'Jalia Lukwago Full Presentation (PDF)',
        caption: 'Complete 36-slide source presentation document.',
        order: 14,
      },
    ],
    beforeAfter: {
      enabled: true,
      beforeImage: '/assets/stories/jalia/before-1.jpg',
      afterImage: '/assets/stories/jalia/award-3.jpg',
      beforeLabel: 'Before: Classroom & Side Hustles',
      afterLabel: 'Journey Milestone: Ruby Global Leader',
      beforeDescription:
        'Teaching in Uganda while balancing extra retail side hustles from the trunk of a car to expand household income.',
      afterDescription:
        'Recognized on stage at the 2nd Year Anniversary as Ruby Global Leader, mentoring a pan-African community of IBOs.',
      transformationStory:
        'This comparison highlights Jalia’s personal evolution through mentorship, consistent wellness advocacy, and leadership development—not overnight luck or guaranteed income.',
      milestones: [
        'Moved from single-income teaching + trunk retail to structured team leadership',
        '1st Year Anniversary Car Award ($15,000 qualification milestone)',
        'Trailblazer $100,000 cumulative recognition & Ruby Global Leader sash',
        'Completed pilgrimage/travel milestones including Medinah and Mecca',
      ],
    },
    updatedAt: '2026-12-20T00:00:00.000Z',
  },
  {
    id: 'story-elias-bisimwa',
    slotNumber: 2,
    status: 'published',
    featured: true,
    order: 2,
    fullName: 'Elias Bisimwa Buzindu',
    country: 'Kenya',
    profession: 'Teacher & CEO, Dream Makers Team Africa',
    yearJoined: '2024',
    storyTitle: 'From Teacher to African Team Leader',
    profilePhoto: '/assets/stories/elias/intro-1.jpg',
    personalIntroduction:
      'Elias Bisimwa Buzindu is a teacher by profession based in Kenya, known as a passionate leader dedicated to helping others and CEO of Dream Makers Team Africa.',
    beforeJoining:
      'After completing secondary studies, Elias took field-agent work wearing Orange and Tigo vests when lacking a formal appointment in his teaching profession. Later, a friend invited him to Kenya to assist with selling women’s beauty products—sparking his determination to build a more resilient, cross-border opportunity.',
    businessJourney:
      'Joining OQATA Wellness Solutions on 7/4/2024 (Distributor #2202, Deluxe IBO), Elias began sharing the opportunity directly with friends in OQATA offices. Within 4 months, his documented distributor snapshot recorded 17 personally sponsored partners and a total downline team of 323 people spanning multiple African markets, including teams in DRC and Togo.',
    challenges:
      'Elias openly addresses the mindset barriers many aspiring entrepreneurs face: relying on a salary-only mindset, settling for mediocrity, self-doubt and fear, ignoring new opportunities, and waiting for others’ validation before taking action.',
    achievements:
      'Within 4 months (per his shared distributor dashboard screenshot), Elias recorded 17 personally sponsored IBOs, 323 total downline members, approximately USD 3,500 in cumulative commissions received, and a credit account balance screenshot of UGX 7,072,410.00. His presentation also documents team champions earning initial balances ranging from UGX 77,000 to UGX 1,746,150 as Starter and Deluxe IBOs.',
    leadershipExperience:
      'As CEO of Dream Makers Team Africa, Elias mentors cross-border teams—actively supporting the DRC Team, Togo Team, and pan-African colleagues—and was recognized as Top 10 Sponsor of the company (plaque awarded 9th November 2024 at Imperial Royale Hotel, Kampala, Uganda).',
    recognition:
      'Top 23 Winner at the Pamoja Twaweza rally, Top 10 Sponsor of the company (Kampala, 9 November 2024), Silver Business Builder, Gold Business Builder, and Top 8 Earner representing Kenya.',
    lifestyleChanges:
      'Greater confidence in public leadership, international collaboration across Kenya, Uganda, DRC, and Togo, and recognition stages shared alongside his expanding team.',
    futureGoals:
      'Personal goals include a modern family SUV and contemporary home. His broader leadership vision remains team-centered: “The vision of the OQATA Visionaries Team is to help many people achieve their dreams.”',
    personalTestimony:
      'Challenge yourself to move beyond fear, doubt, and waiting for everyone else’s permission. Stay focused, stay teachable, and keep mentoring the people who trust you. “Always believe something wonderful is about to happen.”',
    disclaimer:
      'Dashboard snapshots, team counts, UGX balances, and ~USD 3,500 cumulative commission figures represent Elias Bisimwa Buzindu’s individually reported historical snapshots from his source presentation. Individual outcomes vary and are not guaranteed.',
    presentationPdfUrl: '/assets/aistudio/Binsimwa_Story_New_1__d386ecf2.pdf',
    presentationLabel: 'View Original Presentation PDF (33 Slides)',
    highlights: [
      {
        label: 'Team Size (First 4 Months)',
        value: '323 People',
        note: '17 personally sponsored · Dashboard #2202',
      },
      {
        label: 'Reported Commissions',
        value: '~USD 3,500',
        note: 'Credit balance snapshot: UGX 7,072,410',
      },
      {
        label: 'Company Honors',
        value: 'Top 10 Sponsor',
        note: 'Top 23 Winner · Top 8 Earner (Kenya)',
      },
      {
        label: 'Cross-Border Footprint',
        value: 'Kenya, DRC & Togo',
        note: 'Dream Makers Team Africa',
      },
    ],
    media: [
      {
        id: 'elias-m-1',
        type: 'photo',
        url: '/assets/stories/elias/intro-1.jpg',
        name: 'Elias Bisimwa Cover',
        caption: 'My Story with OQATA Wellness Solutions — Elias Bisimwa (Kenya).',
        order: 1,
      },
      {
        id: 'elias-m-2',
        type: 'photo',
        url: '/assets/stories/elias/intro-2.jpg',
        name: 'Early Journey Collage',
        caption: 'From secondary studies and Orange/Tigo field agent work to moving to Kenya.',
        order: 2,
      },
      {
        id: 'elias-m-3',
        type: 'photo',
        url: '/assets/stories/elias/team-togo.jpg',
        name: 'Togo Team Collaboration',
        caption: 'Mentoring and collaborating with the Togo team holding the OQATA Presentation Guide.',
        order: 3,
      },
      {
        id: 'elias-m-4',
        type: 'photo',
        url: '/assets/stories/elias/team-drc.jpg',
        name: 'Pan-African Event Networking',
        caption: 'Connecting with cross-border leaders at a pan-African OQATA rally.',
        order: 4,
      },
      {
        id: 'elias-m-5',
        type: 'certificate',
        url: '/assets/stories/elias/milestone-1.jpg',
        name: '4-Month Distributor Dashboard',
        caption: 'Individually reported snapshot: Deluxe IBO #2202, joined 7/4/2024, 17 personally sponsored, 323 total downline, UGX 7,072,410.00 balance.',
        order: 5,
      },
      {
        id: 'elias-m-6',
        type: 'certificate',
        url: '/assets/stories/elias/milestone-2.jpg',
        name: 'Team Champions Snapshots',
        caption: 'Reported initial balances from 8 Starter & Deluxe IBO team champions (not guaranteed outcomes).',
        order: 6,
      },
      {
        id: 'elias-m-7',
        type: 'recognition',
        url: '/assets/stories/elias/plaque.jpg',
        name: 'Pamoja Twaweza Stage Recognition',
        caption: 'Celebrated alongside fellow African leaders at the Pamoja Twaweza rally.',
        order: 7,
      },
      {
        id: 'elias-m-8',
        type: 'recognition',
        url: '/assets/stories/elias/builder.jpg',
        name: 'On-Stage Recognition Handshake',
        caption: 'Elias receiving company recognition on stage.',
        order: 8,
      },
      {
        id: 'elias-m-9',
        type: 'recognition',
        url: '/assets/stories/elias/top8.jpg',
        name: 'Silver, Gold & Top 8 Earner Collage',
        caption: 'Silver Business Builder, Top 8 Earner (Kenya), and Gold Business Builder recognitions.',
        order: 9,
      },
      {
        id: 'elias-m-10',
        type: 'pdf',
        url: '/assets/aistudio/Binsimwa_Story_New_1__d386ecf2.pdf',
        name: 'Elias Bisimwa Full Presentation (PDF)',
        caption: 'Complete 33-slide source presentation document.',
        order: 10,
      },
    ],
    beforeAfter: {
      enabled: true,
      beforeImage: '/assets/stories/elias/intro-2.jpg',
      afterImage: '/assets/stories/elias/top8.jpg',
      beforeLabel: 'Before: Field Agent & Sales Hustle',
      afterLabel: 'Journey Milestone: Top 8 Earner & Team Builder',
      beforeDescription:
        'Navigating life after secondary studies, temporary field-agent vests, and relocating to Kenya to sell beauty products.',
      afterDescription:
        'Recognized as Silver & Gold Business Builder, Top 10 Sponsor, Top 23 Winner, and Top 8 Earner (Kenya) leading cross-border teams.',
      transformationStory:
        'Elias’s growth highlights how structured onboarding, consistency, and teaching others can gradually expand a local effort into cross-border African leadership.',
      milestones: [
        'Joined OQATA on 7/4/2024 as Distributor #2202 (Deluxe IBO)',
        'Built a 323-person team with 17 personally sponsored partners in 4 months',
        'Top 10 Sponsor plaque awarded 9 November 2024 (Imperial Royale Hotel, Kampala)',
        'Expanded mentorship teams across Kenya, DRC, and Togo',
      ],
    },
    updatedAt: '2026-12-20T00:00:00.000Z',
  },
  // Positions 3–7: Ready for manual upload via Admin Dashboard
  ...[3, 4, 5, 6, 7].map((slotNumber): SuccessStory => ({
    id: `story-slot-${slotNumber}`,
    slotNumber,
    status: 'slot',
    featured: false,
    order: slotNumber,
    fullName: `Success Story Position #${slotNumber}`,
    country: '',
    profession: 'Available for upload',
    yearJoined: '',
    storyTitle: 'Available for upload',
    profilePhoto: '',
    personalIntroduction: '',
    beforeJoining: '',
    businessJourney: '',
    challenges: '',
    achievements: '',
    leadershipExperience: '',
    recognition: '',
    lifestyleChanges: '',
    futureGoals: '',
    personalTestimony: '',
    disclaimer: INCOME_DISCLAIMER,
    highlights: [],
    media: [],
    updatedAt: '2026-12-20T00:00:00.000Z',
  })),
];
