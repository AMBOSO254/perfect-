import {
  CertificationSeal,
  HealthProtocol,
  MasterclassVideo,
  PartnerItem,
  ProgramConfig,
  TestimonialItem,
} from '../types/wellness';

export const WHATSAPP_NUMBER = '254722353225';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

const IMG_HERO = '/src/assets/images/hero_botanical_backdrop_1797500572992.jpg';
const IMG_FOUNDER = '/src/assets/images/founder_eunice_portrait_1797500575233.jpg';
const IMG_CAPSULES = '/src/assets/images/product_botanical_capsules_1797500574954.jpg';
const IMG_BREW = '/src/assets/images/product_herbal_brew_1797500574613.jpg';
const IMG_SOFTGELS = '/src/assets/images/product_cellular_softgels_1797500575006.jpg';

export const HERO_BACKDROP_IMAGE = IMG_HERO;
export const FOUNDER_PORTRAIT_IMAGE = IMG_FOUNDER;

export const ACTIVE_COUNTRIES = [
  'Kenya',
  'Nigeria',
  'Cameroon',
  'Ghana',
  'Zimbabwe',
  'Zambia',
  'Uganda',
];

export const PARTNERS: PartnerItem[] = [
  { name: 'Oqata Global Botanicals', region: 'Pan-African Supply', specialty: 'Organic Extracts' },
  { name: 'Nairobi Cellular Labs', region: 'Kenya', specialty: 'Purity & Potency QA' },
  { name: 'West Coast Nutraceuticals', region: 'Nigeria & Ghana', specialty: 'Cold-Chain Fulfillment' },
  { name: 'Southern Ridge Herbals', region: 'Zimbabwe & Zambia', specialty: 'Wild-Harvested Roots' },
  { name: 'Kampala Bio-Nutrition', region: 'Uganda', specialty: 'Gut Microbiome Research' },
  { name: 'Douala Botanical Exchange', region: 'Cameroon', specialty: 'Rainforest Adaptogens' },
  { name: 'Global ISO BioStandards', region: 'International', specialty: 'Batch COA Verification' },
];

export const MASTERCLASS_VIDEOS: MasterclassVideo[] = [
  {
    id: 'throat-irritation-acid-reflux',
    topicBadge: 'Digestive Health 01',
    title: 'Throat Irritation & Hidden Acid Reflux',
    duration: '01:15',
    description:
      'Persistent throat clearing, hoarseness, or soreness can sometimes be an early sign of acid reflux. Learn the subtle signals and simple daily wellness habits that help soothe digestive irritation.',
    benefits: [
      'Recognize throat-related acid reflux signals early',
      'Calm upper digestive irritation with simple meal-timing habits',
      'Support esophageal comfort and balanced stomach acidity',
    ],
    posterImage: IMG_CAPSULES,
    embedType: 'tiktok',
    embedUrl:
      'https://www.tiktok.com/@perfecthealthsolutionske/video/7638512650061712660?is_from_webapp=1&sender_device=pc&web_id=7717284884033979922',
    whatsappPrompt:
      'Hello Perfect Health Solutions! I watched your video on throat irritation and acid reflux and would like digestive health guidance.',
  },
  {
    id: 'acid-reflux-gerd-warning-signs',
    topicBadge: 'Digestive Health 02',
    title: 'Early Signs Acid Reflux Is Getting Serious (GERD)',
    duration: '01:30',
    description:
      'Ignoring recurring heartburn, sour regurgitation, or nighttime discomfort can gradually irritate your throat and esophagus. Discover why early intervention protects long-term gut health.',
    benefits: [
      'Spot escalating GERD red flags before throat irritation worsens',
      'Ease post-meal burning and nighttime acid discomfort naturally',
      'Pair soothing botanical support with restorative eating rhythms',
    ],
    posterImage: IMG_BREW,
    embedType: 'tiktok',
    embedUrl:
      'https://www.tiktok.com/@perfecthealthsolutionske/video/7618610206955556117?is_from_webapp=1&sender_device=pc&web_id=7717284884033979922',
    whatsappPrompt:
      'Hello Perfect Health Solutions! I watched your video on serious acid reflux signs and would like help addressing my symptoms early.',
  },
  {
    id: 'overeating-vs-binge-eating',
    topicBadge: 'Nutrition & Habits 03',
    title: 'Overeating vs. Binge Eating: Know the Difference',
    duration: '01:20',
    description:
      'Occasional festive indulgence is very different from recurring binge eating patterns. Understand the blood-sugar, emotional, and digestive triggers behind each so you can nourish your body calmly.',
    benefits: [
      'Distinguish occasional overeating from recurring binge triggers',
      'Prevent heavy post-meal bloating and digestive stagnation',
      'Rebuild steady satiety and balanced appetite cues naturally',
    ],
    posterImage: IMG_SOFTGELS,
    embedType: 'tiktok',
    embedUrl:
      'https://www.tiktok.com/@perfecthealthsolutionske/video/7719999279196032276?is_from_webapp=1&sender_device=pc&web_id=7717284884033979922',
    whatsappPrompt:
      'Hello Perfect Health Solutions! I watched your video on Overeating vs. Binge Eating and would love guidance on mindful nutrition and digestive balance.',
  },
];

export const CORE_VALUES = [
  {
    number: '01',
    title: 'Integrity First',
    description:
      'Every formulation we recommend is verified for purity, potency, and transparent sourcing—never compromises or synthetic fillers.',
  },
  {
    number: '02',
    title: 'Education Before Promotion',
    description:
      'We teach you why a symptom occurs at the cellular and organ level before suggesting any botanical protocol.',
  },
  {
    number: '03',
    title: 'People-Centered Service',
    description:
      'Real human support over WhatsApp across seven African nations—tailored to your local diet, lifestyle, and goals.',
  },
  {
    number: '04',
    title: 'Empowerment Through Knowledge',
    description:
      'When you understand your digestion, cortisol curve, and metabolic rhythm, sustainable health becomes second nature.',
  },
  {
    number: '05',
    title: 'Continuous Growth & Learning',
    description:
      'Bridging ancestral African botanical wisdom with modern clinical nutritional biochemistry and quality testing.',
  },
];

export const CERTIFICATIONS: CertificationSeal[] = [
  {
    id: 'FDA',
    code: 'FDA',
    title: 'FDA Approved Facilities',
    subtitle: 'Food & Drug Administration',
    description:
      'Manufactured in FDA-registered and compliant nutraceutical facilities operating under strict federal oversight and batch traceability.',
  },
  {
    id: 'ISO22000',
    code: 'ISO 9001',
    title: 'ISO 9001 & 22000 Certified',
    subtitle: 'Quality & Food Safety Management',
    description:
      'Internationally audited quality and food-safety management across raw botanical harvesting, extraction, encapsulation, and cold-chain storage.',
  },
  {
    id: 'GMP',
    code: 'GMP',
    title: 'GMP Certified',
    subtitle: 'Good Manufacturing Practice',
    description:
      'Every batch adheres to pharmaceutical-grade Good Manufacturing Practices ensuring exact milligram potency and zero cross-contamination.',
  },
  {
    id: 'HACCP',
    code: 'HACCP',
    title: 'HACCP Certified',
    subtitle: 'Hazard Analysis Control',
    description:
      'Systematic preventive biological, chemical, and physical hazard controls validated at every processing checkpoint.',
  },
  {
    id: 'NSF',
    code: 'NSF',
    title: 'NSF Certified',
    subtitle: 'Independent Lab Testing',
    description:
      'Verified by independent third-party laboratories for heavy-metal absence, microbial purity, and label-claim accuracy.',
  },
  {
    id: 'HALAL_KOSHER',
    code: 'HALAL · KOSHER',
    title: 'HALAL & KOSHER Certified',
    subtitle: 'Ethical & Pure Sourcing',
    description:
      'Clean plant-derived capsules and pure botanical extracts certified free of prohibited animal derivatives or synthetic solvents.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'Chidinma Okafor',
    country: 'Nigeria',
    city: 'Lagos',
    program: 'Organ Detox & Liver Care Cycle',
    quote:
      'For years I battled afternoon sluggishness and stubborn bloating after meals. The Perfect Health Solutions team walked me through the 21-day Organ Detox with Liver Care and Colon Detox, and by week two my digestion felt completely renewed.',
    achievement: 'Cleared chronic bloating in 21 days',
  },
  {
    name: 'Wanjiku Kamau',
    country: 'Kenya',
    city: 'Nairobi',
    program: 'Trimtone System & Meal Protocol',
    quote:
      'What stood out was how Perfect Health Solutions educated me on insulin timing rather than pushing starvation diets. Pairing Trimtone Tea and Trimtone Enhancer with their local Kenyan meal plan gave me steady energy and dropped 6 kg comfortably.',
    achievement: 'Steady energy & 6 kg natural release',
  },
  {
    name: 'Tatenda Moyo',
    country: 'Zimbabwe',
    city: 'Harare',
    program: 'Guided Meditation & Muscle Bone Care',
    quote:
      'High-pressure executive work left me waking up at 3 AM every night. Combining the Guided Breathwork Lab with Muscle Bone Care completely transformed my deep sleep and morning focus.',
    achievement: 'Restored 7.5 hrs uninterrupted sleep',
  },
];

export const PROGRAM_DETAILS: Record<'meditation' | 'nutrition' | 'business', ProgramConfig> = {
  meditation: {
    id: 'meditation',
    eyebrow: 'Nervous System & Mind Protection',
    title: 'Custom Guided Meditation Lab',
    subtitle:
      'Structured vagus-nerve breathwork, somatic down-regulation, and cortisol-reset audio rituals crafted to shift your biology out of survival mode.',
    durationBadge: '14-Day Cortisol Reset · 12 Mins Daily',
    clinicalNoteTitle: 'Why Nervous System Calm Drives Cellular Healing',
    clinicalNoteBody:
      'When your sympathetic nervous system stays locked in fight-or-flight, digestive enzyme secretion drops by up to 40% and liver detoxification slows. Our guided breathwork sessions stimulate vagal tone, preparing your gut and endocrine system to actually absorb nutrition.',
    videoTitle: 'Parasympathetic Breath & Vagus Reset Demo',
    videoDuration: '01:55',
    videoPoster: IMG_FOUNDER,
    milestones: [
      {
        step: '01',
        title: 'Morning Alpha-Wave Grounding',
        detail:
          'Start with 5 minutes of rhythmic nasal box-breathing before checking screens to anchor steady morning cortisol.',
      },
      {
        step: '02',
        title: 'Pre-Meal Digestive Prime',
        detail:
          'A 90-second physiological sigh sequence before lunch switches on saliva, stomach acid, and pancreatic enzyme flow.',
      },
      {
        step: '03',
        title: 'Evening Somatic Release & Mineral Pairing',
        detail:
          'Guided progressive body-scan paired with Muscle Bone Care magnesium support for uninterrupted slow-wave sleep.',
      },
    ],
    outcomes: [
      {
        value: '78%',
        label: 'Faster Sleep Onset',
        context: 'Reported within first 10 evenings',
      },
      {
        value: '12 min',
        label: 'Daily Time Investment',
        context: 'Audio sessions accessible offline',
      },
    ],
    whatsappMessage:
      'Hello Perfect Health Solutions! I would like to enroll in the Custom Guided Meditation Lab and receive my 14-day cortisol reset plan.',
    ctaLabel: 'Enroll in Meditation Lab on WhatsApp',
  },
  nutrition: {
    id: 'nutrition',
    eyebrow: 'Metabolic & Whole-Food Architecture',
    title: 'Personalized Meal Plans',
    subtitle:
      'Culturally grounded African and contemporary whole-food meal blueprints tailored to balance blood sugar, cool gut inflammation, and nourish hormone synthesis.',
    durationBadge: '4-Week Metabolic Blueprint · Local Groceries',
    clinicalNoteTitle: 'Real Food Synergy With Clinical Botanicals',
    clinicalNoteBody:
      'Supplements work exponentially better when paired with anti-inflammatory whole foods available right in your local market—from sukuma wiki, moringa, and avocado to wild hibiscus, millet, and clean fermented greens. No imported fad ingredients required.',
    videoTitle: 'Blood-Sugar Plate Architecture Walkthrough',
    videoDuration: '02:20',
    videoPoster: IMG_BREW,
    milestones: [
      {
        step: '01',
        title: 'Metabolic & Digestive Assessment',
        detail:
          'Review your energy patterns, cravings, digestive comfort, and local grocery staples directly with our wellness specialist.',
      },
      {
        step: '02',
        title: 'Anti-Inflammatory Plate Sequencing',
        detail:
          'Learn the fiber-first, protein-second, healthy-fat rule that flattens glucose spikes and stops afternoon fatigue.',
      },
      {
        step: '03',
        title: 'Targeted Botanical Pairing',
        detail:
          'Sync Trimtone Tea, Total Vitality Blend, or Liver Care precisely with your meal windows for effortless momentum.',
      },
    ],
    outcomes: [
      {
        value: '28 Days',
        label: 'Structured Meal Cycles',
        context: 'Adaptable to KE, NG, GH, ZW & UG kitchens',
      },
      {
        value: '0 Crash',
        label: 'Sustainable Energy',
        context: 'Zero starvation or extreme fasting',
      },
    ],
    whatsappMessage:
      'Hello Perfect Health Solutions! I want to start a Personalized Meal Plan tailored to my wellness goals and local foods.',
    ctaLabel: 'Request Personalized Meal Plan',
  },
  business: {
    id: 'business',
    eyebrow: 'Flagship Cellular Renewal Protocol',
    title: 'Organ Detox & Purifying Cycle',
    subtitle:
      'A systematic 21-day liver, colon, lymphatic, and microbiome purification program engineered to clear stagnation, reset sluggish metabolism, and restore clarity.',
    durationBadge: '21-Day Guided Organ Detox · Complete Protocol',
    clinicalNoteTitle: 'Drainage Before Deep Detoxification',
    clinicalNoteBody:
      'Attempting an aggressive detox when your colon and bile ducts are sluggish simply recirculates toxins. Our 3-step Organ Detox opens elimination pathways first with gentle soluble fiber and hydration, then nourishes Phase I & II liver enzymes for safe cellular clearance.',
    videoTitle: 'Inside the 21-Day Organ Detox Cycle',
    videoDuration: '02:32',
    videoPoster: IMG_HERO,
    milestones: [
      {
        step: '01',
        title: 'Days 1–7: Colon Sweep & Hydration Reset',
        detail:
          'Gentle bowel clearing using Colon Detox fiber, mineral-rich warm broths, and morning lemon-ginger infusions.',
      },
      {
        step: '02',
        title: 'Days 8–14: Hepatic & Lymphatic Activation',
        detail:
          'Targeted Liver Care silymarin support and Trimtone Tea to optimize bile flow, clear skin, and lift brain fog.',
      },
      {
        step: '03',
        title: 'Days 15–21: Microbiome Rebuild & Vitality Lock',
        detail:
          'Repopulate beneficial flora and replenish cellular minerals with Total Vitality Blend and Super Omega-3.',
      },
    ],
    outcomes: [
      {
        value: '21 Days',
        label: 'Full Organ Renewal',
        context: 'With daily WhatsApp check-in guidance',
      },
      {
        value: '7 Nations',
        label: 'Direct Kit Delivery',
        context: 'KE, NG, CM, GH, ZW, ZM & UG',
      },
    ],
    whatsappMessage:
      'Hello Perfect Health Solutions! I want to enroll in the 21-Day Organ Detox & Purifying Program. Please share how to get started in my city.',
    ctaLabel: 'Enroll in Organ Detox Program',
  },
};

export const HEALTH_PROTOCOLS: HealthProtocol[] = [
  {
    id: 'weight-metabolism',
    category: 'Weight & Metabolism',
    issueTitle: 'Stubborn Weight, Sugar Cravings & Slow Metabolism',
    subtitle: 'Insulin sensitivity reset, thermogenic support, and lymphatic fluid clearance.',
    symptoms: [
      'Mid-section weight retention despite eating less',
      'Intense 3 PM sugar or carbohydrate cravings',
      'Post-meal drowsiness and puffy ankles or face',
    ],
    rootCause:
      'Repeated blood-glucose spikes elevate fasting insulin, locking fat cells in storage mode while chronic cortisol triggers visceral lipid accumulation.',
    recommendedFoods: [
      {
        name: 'Avocado & Cold-Pressed Olive Oil',
        category: 'Food',
        whyItHelps: 'Monounsaturated fats trigger CCK satiety hormones and slow carbohydrate absorption.',
      },
      {
        name: 'Green Papaya & Grapefruit',
        category: 'Fruit',
        whyItHelps: 'Rich in papain digestive enzymes and naringenin flavonoids that assist lipid metabolism.',
      },
      {
        name: 'Ceylon Cinnamon & Fenugreek',
        category: 'Spice',
        whyItHelps: 'Mimics insulin signaling at muscle cell receptors to flatten post-meal glucose surges.',
      },
      {
        name: 'Hibiscus & Green Moringa Leaf',
        category: 'Herb',
        whyItHelps: 'Supports gentle lymphatic drainage and inhibits excess carbohydrate enzyme breakdown.',
      },
    ],
    recipe: {
      name: 'Perfect Health Metabolic Green Citrus Burner',
      prepTime: '5 mins',
      ingredients: [
        '1 cup chilled brewed Trimtone Tea (or hibiscus-green tea)',
        '1/2 ripe avocado',
        '1 handful fresh spinach or moringa leaves',
        '1/2 green apple + juice of 1 fresh lime',
        '1/2 tsp grated ginger + pinch of Ceylon cinnamon',
      ],
      steps: [
        'Brew and cool the herbal tea base completely.',
        'Blend spinach, avocado, green apple, ginger, cinnamon, and lime juice with the tea until velvety smooth.',
        'Sip slowly over 15 minutes as a late-morning metabolic anchor.',
      ],
      clinicalBenefit:
        'Combines polyphenols, soluble fiber, and healthy fats to steady blood sugar for 4+ hours without cravings.',
    },
    lifestyleHabits: [
      'Walk for 12–15 minutes immediately after your largest meal to draw glucose into muscle tissue.',
      'Start breakfast with savory protein and leafy greens rather than sweet pastries or tea with sugar.',
      'Close your kitchen 3 hours before bedtime to allow overnight fat oxidation.',
    ],
    recommendedProductIds: ['trimtone-enhancer', 'trimtone-tea', 'colon-detox'],
  },
  {
    id: 'fatigue-adrenals',
    category: 'Fatigue & Adrenals',
    issueTitle: 'Chronic Fatigue, Burnout & Adrenal Exhaustion',
    subtitle: 'Mitochondrial ATP replenishment and HPA-axis cortisol rhythm repair.',
    symptoms: [
      'Waking tired even after 7–8 hours in bed',
      'Dependence on strong coffee or sweet snacks to push through',
      'Feeling wired and anxious late at night',
    ],
    rootCause:
      'Prolonged psychological or physical stress depletes cellular B-vitamins, magnesium, and iron while flattening the natural morning cortisol awakening curve.',
    recommendedFoods: [
      {
        name: 'Pasture Eggs & Pumpkin Seeds',
        category: 'Food',
        whyItHelps: 'Dense in bioavailable choline, zinc, and B-complex cofactors for neurotransmitter repair.',
      },
      {
        name: 'Baobab Fruit & Dark Berries',
        category: 'Fruit',
        whyItHelps: 'Natural vitamin C concentrates directly in the adrenal glands to regulate stress hormone output.',
      },
      {
        name: 'Moringa & Ashwagandha Root',
        category: 'Herb',
        whyItHelps: 'Adaptogenic compounds normalize erratic cortisol peaks and replenish iron stores.',
      },
      {
        name: 'Fresh Ginger & Sea Salt Electrolyte',
        category: 'Spice',
        whyItHelps: 'Supports adrenal aldosterone mineral balance and warms sluggish peripheral circulation.',
      },
    ],
    recipe: {
      name: 'Golden Adrenal Baobab Sunrise Tonic',
      prepTime: '4 mins',
      ingredients: [
        '1 tbsp pure baobab fruit powder',
        '1 cup warm coconut water or filtered water',
        '1/2 tsp fresh turmeric juice + pinch of black pepper',
        '1 tsp raw honey (optional) + squeeze of lemon',
      ],
      steps: [
        'Whisk baobab powder and turmeric into warm coconut water until fully dissolved.',
        'Add lemon juice and a pinch of mineral sea salt.',
        'Drink 20 minutes after waking, before any caffeine.',
      ],
      clinicalBenefit:
        'Delivers whole-food vitamin C, potassium, and anti-inflammatory curcuminoids directly to tired adrenal tissues.',
    },
    lifestyleHabits: [
      'Get 10 minutes of natural morning sunlight in your eyes before 9 AM to reset circadian energy.',
      'Hold caffeine until 60 minutes after waking so natural cortisol rises cleanly.',
      'Practice 5 minutes of slow nasal exhale breathing during your afternoon slump.',
    ],
    recommendedProductIds: ['total-vitality-blend', 'muscle-bone-care', 'super-omega-3'],
  },
  {
    id: 'gut-liver-detox',
    category: 'Gut & Liver Detox',
    issueTitle: 'Bloating, Acid Reflux, H. Pylori Recovery & Sluggish Liver',
    subtitle: 'Bile flow restoration, mucosal soothing, and gentle intestinal sweep.',
    symptoms: [
      'Upper abdominal burning, gas, or bloating within an hour of eating',
      'Coated tongue, bitter morning taste, or irregular bowel movements',
      'Skin breakouts and heaviness after rich or fried meals',
    ],
    rootCause:
      'Low stomach acidity, compromised mucosal lining, stagnant bile, and microbial imbalance allow fermentation and endotoxin buildup inside the digestive tract.',
    recommendedFoods: [
      {
        name: 'Steamed Okra & Fermented Cabbage',
        category: 'Food',
        whyItHelps: 'Okra mucilage coats irritated stomach walls while natural probiotics crowd out opportunistic microbes.',
      },
      {
        name: 'Ripe Pawpaw (Papaya) & Stewed Apple',
        category: 'Fruit',
        whyItHelps: 'Rich in gentle pectin and proteolytic enzymes that digest proteins cleanly without reflux.',
      },
      {
        name: 'Bitter Artichoke & Dandelion Greens',
        category: 'Herb',
        whyItHelps: 'Bitters stimulate natural bile release from the gallbladder to digest fats effortlessly.',
      },
      {
        name: 'Fennel Seed & Chamomile',
        category: 'Spice',
        whyItHelps: 'Relaxes intestinal smooth muscle spasms and disperses trapped abdominal gas.',
      },
    ],
    recipe: {
      name: 'Soothing Aloe-Pawpaw Gut Mucosal Elixir',
      prepTime: '5 mins',
      ingredients: [
        '1 cup ripe diced pawpaw (papaya)',
        '2 tbsp pure inner-leaf aloe vera juice',
        '1/2 cup warm chamomile tea (cooled)',
        '1 tsp soaked chia seeds + 1/4 tsp crushed fennel seeds',
      ],
      steps: [
        'Steep chamomile and fennel seeds, strain, and allow to cool to room temperature.',
        'Blend pawpaw, aloe juice, and herbal infusion until silky.',
        'Stir in pre-soaked chia seeds and drink slowly on an empty stomach.',
      ],
      clinicalBenefit:
        'Calms gastric irritation, feeds protective gut mucus, and promotes effortless morning bowel clearance.',
    },
    lifestyleHabits: [
      'Chew every bite 20–25 times so salivary amylase initiates digestion before food hits your stomach.',
      'Avoid drinking ice-cold liquids during meals; sip small amounts of warm herbal tea after eating.',
      'Elevate your upper torso slightly if prone to evening reflux and finish dinner 3 hours before sleep.',
    ],
    recommendedProductIds: ['liver-care', 'colon-detox', 'trimtone-tea'],
  },
  {
    id: 'cognitive-stress',
    category: 'Cognitive & Stress',
    issueTitle: 'Brain Fog, Memory Slips & High-Pressure Mental Stress',
    subtitle: 'Cerebral micro-circulation, myelin lipid care, and calm focus.',
    symptoms: [
      'Difficulty sustaining deep concentration past midday',
      'Word-finding hesitation or forgetfulness under pressure',
      'Racing thoughts at bedtime paired with physical exhaustion',
    ],
    rootCause:
      'Neuro-inflammation, erratic blood sugar delivery to neurons, and depleted omega-3 DHA cell membranes blunt synaptic speed and clarity.',
    recommendedFoods: [
      {
        name: 'Walnuts, Sardines & Flaxseed',
        category: 'Food',
        whyItHelps: 'Provides structural DHA and ALA fatty acids essential for fast myelin nerve conduction.',
      },
      {
        name: 'Blueberries & Purple Grapes',
        category: 'Fruit',
        whyItHelps: 'Anthocyanins cross the blood-brain barrier to protect hippocampal memory centers.',
      },
      {
        name: 'Rosemary & Gotu Kola',
        category: 'Herb',
        whyItHelps: 'Supports acetylcholine neurotransmitter persistence and cerebral capillary flow.',
      },
      {
        name: 'Raw Cacao & Cardamom',
        category: 'Spice',
        whyItHelps: 'Flavanols boost brain nitric oxide circulation while delivering bioavailable magnesium.',
      },
    ],
    recipe: {
      name: 'Neuro-Clarity Berry & Walnut Smoothie',
      prepTime: '5 mins',
      ingredients: [
        '3/4 cup blueberries or blackberries',
        '6 soaked walnuts',
        '1 tsp raw cacao nibs or powder',
        '1 cup unsweetened almond or coconut milk',
        'Pinch of rosemary leaf or cinnamon',
      ],
      steps: [
        'Soak walnuts for 20 minutes and rinse clean.',
        'Blend walnuts, berries, cacao, and plant milk on high until creamy.',
        'Serve immediately alongside morning sunlight exposure.',
      ],
      clinicalBenefit:
        'Feeds neurons clean ketone-friendly lipids and polyphenols for 4 hours of sharp executive focus.',
    },
    lifestyleHabits: [
      'Work in 50-minute single-task blocks followed by a 5-minute screen-free hydration break.',
      'Protect your final 45 minutes before bed from bright phone blue light.',
      'Hydrate with 500ml water immediately upon waking—even 2% dehydration drops cognitive speed.',
    ],
    recommendedProductIds: ['super-focus', 'super-omega-3', 'resveratrol'],
  },
  {
    id: 'joint-inflammatory',
    category: 'Joint & Anti-Inflammatory',
    issueTitle: 'Joint Stiffness, Knee Discomfort & Tissue Inflammation',
    subtitle: 'Synovial lubrication, cartilage nourishment, and cytokine cooling.',
    symptoms: [
      'Morning stiffness in knees, fingers, or lower back',
      'Discomfort climbing stairs or standing after long desk hours',
      'Slow muscular soreness recovery after moderate walks',
    ],
    rootCause:
      'Pro-inflammatory omega-6 excess, uric acid accumulation, and depleted collagen/mineral stores erode protective synovial cushioning.',
    recommendedFoods: [
      {
        name: 'Bone Broth & Chia Seeds',
        category: 'Food',
        whyItHelps: 'Supplies glycine, proline, and plant omega-3s needed to rebuild cartilage matrices.',
      },
      {
        name: 'Fresh Pineapple Core & Tart Cherries',
        category: 'Fruit',
        whyItHelps: 'Bromelain enzymes and cherry polyphenols naturally clear inflammatory prostaglandins.',
      },
      {
        name: 'Boswellia & Nettle Leaf',
        category: 'Herb',
        whyItHelps: 'Inhibits 5-LOX inflammatory enzymes without irritating the stomach lining.',
      },
      {
        name: 'Turmeric Root + Black Pepper',
        category: 'Spice',
        whyItHelps: 'Piperine boosts curcumin bioavailability by 2000% to calm swollen joint capsules.',
      },
    ],
    recipe: {
      name: 'Golden Pineapple Bromelain Joint Soother',
      prepTime: '5 mins',
      ingredients: [
        '1 cup fresh pineapple chunks (including tender core)',
        '1 inch fresh turmeric root + 1 inch fresh ginger root',
        '1/4 tsp freshly cracked black pepper',
        '1 cup coconut water + 1 tsp extra-virgin olive oil',
      ],
      steps: [
        'Peel ginger and turmeric roots roughly.',
        'Blend pineapple, roots, coconut water, olive oil, and black pepper until smooth.',
        'Drink mid-afternoon between meals so bromelain acts systemically on tissues.',
      ],
      clinicalBenefit:
        'Unlocks synergistic curcumin + bromelain + healthy lipid absorption to soothe aching joints naturally.',
    },
    lifestyleHabits: [
      'Perform 5 minutes of gentle ankle, hip, and shoulder mobility circles every morning.',
      'Swap refined seed oils (corn/soybean) for olive, coconut, or avocado oils.',
      'Prioritize 7+ hours of sleep—deep growth hormone release repairs cartilage overnight.',
    ],
    recommendedProductIds: ['joint-flex', 'muscle-bone-care', 'super-omega-3'],
  },
  {
    id: 'hormonal-vitality',
    category: 'Hormonal & Vitality',
    issueTitle: 'Hormonal Imbalance, Cycle Discomfort & Low Vitality',
    subtitle: 'Endocrine rhythm support for both women’s and men’s health.',
    symptoms: [
      'Painful or irregular monthly cycles, PMS mood swings, or hot flashes',
      'Declining physical drive, slow workout recovery, or low stamina',
      'Hair thinning, brittle nails, or dull skin elasticity',
    ],
    rootCause:
      'Estrogen-dominance congestion in the liver, chronic stress stealing progesterone/testosterone precursors, and trace-mineral (zinc/iron) deficits.',
    recommendedFoods: [
      {
        name: 'Ground Flaxseed & Wild Sesame (Simsim)',
        category: 'Food',
        whyItHelps: 'Lignans gently bind excess metabolized estrogens and supply hormone-building zinc and calcium.',
      },
      {
        name: 'Pomegranate & Avocado',
        category: 'Fruit',
        whyItHelps: 'Supports nitric oxide vascular vitality and provides cholesterol building blocks for clean hormones.',
      },
      {
        name: 'Red Raspberry Leaf & Maca Root',
        category: 'Herb',
        whyItHelps: 'Tones pelvic smooth muscle and nourishes hypothalamic-pituitary endocrine signaling.',
      },
      {
        name: 'Cardamom & Clove',
        category: 'Spice',
        whyItHelps: 'Warms pelvic micro-circulation and reduces oxidative stress on reproductive tissues.',
      },
    ],
    recipe: {
      name: 'Pomegranate Simsim Hormone Harmony Tonic',
      prepTime: '5 mins',
      ingredients: [
        '1 cup chilled brewed Femi Brew or Andro Brew herbal infusion',
        '1/2 cup pomegranate arils (or unsweetened pomegranate juice)',
        '1 tbsp toasted sesame seeds (simsim) or tahini',
        '1/2 tsp maca powder + pinch of cardamom',
      ],
      steps: [
        'Brew your chosen botanical herbal tea and let cool.',
        'Blend pomegranate, sesame/tahini, maca, cardamom, and the herbal brew until frothy.',
        'Enjoy mid-morning to nourish endocrine balance and circulation.',
      ],
      clinicalBenefit:
        'Pairs vascular antioxidants with trace-mineral-rich sesame lignans for balanced masculine or feminine vitality.',
    },
    lifestyleHabits: [
      'Replace plastic food containers for hot meals with glass or ceramic to reduce xenoestrogen exposure.',
      'Support liver estrogen clearance with 2 servings of cruciferous greens (broccoli, cabbage, sukuma) daily.',
      'Include 2 sessions of resistance training weekly to stimulate natural hormone receptor sensitivity.',
    ],
    recommendedProductIds: ['femi-brew', 'andro-t', 'andro-brew', 'hair-skin-nails'],
  },
];
