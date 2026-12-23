import { SupplementProduct } from '../types/wellness';

export const PRODUCT_CATEGORIES = [
  'All',
  'Weight & Metabolism',
  'Vitality & Longevity',
  'Targeted Organ Care',
  'Joint & Cognitive Performance',
  'Men’s & Women’s Health',
  'Pediatric Wellness',
] as const;

export const SUPPLEMENT_PRODUCTS: SupplementProduct[] = [
  {
    id: 'muscle-bone-care',
    name: 'Muscle Bone Care',
    category: 'Joint & Cognitive Performance',
    subcategory: 'Structural & Musculoskeletal Support',
    tagline: 'Bioavailable Calcium, Magnesium & Vitamin D3 Matrix',
    description:
      'Formulated to nourish bone mineral density, smooth neuromuscular contraction, and nocturnal nervous system calm without chalky synthetic binders.',
    image: '/assets/aistudio/IMG_0921-1638x2048_440bac3b.jpg',
    badgeText: 'In Stock',
    somaticBenefits: [
      'Supports optimal bone matrix mineralization and tensile strength',
      'Reduces night-time muscle cramps and neuromuscular tension',
      'Enhances magnesium-driven deep restorative sleep architecture',
    ],
    bioIngredients: [
      'Chelated Magnesium Bisglycinate',
      'Marine Coral Calcium',
      'Plant-Sourced Vitamin D3 + K2 (MK-7)',
      'Horsetail Silica Extract',
    ],
    usageStrategy:
      'Take 2 capsules with warm water 45 minutes after your evening meal to maximize mineral absorption and nervous system relaxation.',
    safetyStandards: ['FDA', 'ISO22000', 'GMP', 'HACCP', 'NSF', 'HALAL_KOSHER'],
  },
  {
    id: 'trimtone-enhancer',
    name: 'Trimtone Enhancer',
    category: 'Weight & Metabolism',
    subcategory: 'Thermogenic Lipid & Glucose Balance',
    tagline: 'Botanical Metabolic Catalyst & Satiety Balance',
    description:
      'A gentle, non-jittery botanical metabolic formula designed to assist healthy insulin sensitivity, reduce afternoon cravings, and mobilize stubborn visceral fat stores.',
    image: '/assets/aistudio/images__24__cdf13b96.jpeg',
    badgeText: 'Direct Order',
    somaticBenefits: [
      'Promotes balanced post-meal blood glucose response',
      'Encourages clean lipid metabolism without harsh stimulants',
      'Supports steady afternoon energy and reduced sugar cravings',
    ],
    bioIngredients: [
      'Garcinia Cambogia (60% HCA)',
      'Green Coffee Bean Chlorogenic Acid',
      'Ceylon Cinnamon Bark',
      'Chromium Picolinate',
    ],
    usageStrategy:
      'Take 1–2 capsules 20 minutes before lunch and dinner alongside a full glass of mineral water.',
    safetyStandards: ['FDA', 'ISO22000', 'GMP', 'HACCP', 'NSF', 'HALAL_KOSHER'],
  },
  {
    id: 'liver-care',
    name: 'Liver Care',
    category: 'Targeted Organ Care',
    subcategory: 'Phase I & II Hepatic Detoxification',
    tagline: 'Silymarin Milk Thistle & Artichoke Cellular Shield',
    description:
      'Concentrated hepatoprotective botanicals crafted to support bile flow, cellular liver enzyme regeneration, and clean clearance of environmental and metabolic toxins.',
    image: '/assets/aistudio/Liver_care_3f8e670f.jpg',
    badgeText: 'In Stock',
    somaticBenefits: [
      'Supports healthy ALT/AST enzyme balance and bile synthesis',
      'Protects hepatocytes against oxidative stress and dietary burden',
      'Reduces sluggish digestion and post-meal heaviness',
    ],
    bioIngredients: [
      'Standardized Milk Thistle (80% Silymarin)',
      'Dandelion Root Extract',
      'Globe Artichoke Leaf',
      'N-Acetyl Cysteine (NAC) & Schisandra Berry',
    ],
    usageStrategy:
      'Take 2 capsules daily with your morning meal during any 21-day or 30-day Organ Detox cycle.',
    safetyStandards: ['FDA', 'ISO22000', 'GMP', 'HACCP', 'NSF', 'HALAL_KOSHER'],
  },
  {
    id: 'colon-detox',
    name: 'Colon Detox',
    category: 'Targeted Organ Care',
    subcategory: 'Gastrointestinal Motility & Microbiome Cleanse',
    tagline: 'Soluble Prebiotic Fiber & Soothing Gut Botanicals',
    description:
      'Gentle sweeping fiber and gut-mucosal botanicals that clear stagnant waste, calm bloating, and restore regular peristalsis without harsh laxative cramping.',
    image: '/assets/aistudio/Colon_Detox_061a08e2.jpg',
    badgeText: 'Confirmed on WhatsApp',
    somaticBenefits: [
      'Relieves persistent bloating, gas, and irregular bowel transit',
      'Feeds beneficial bifidobacteria with gentle prebiotic fibers',
      'Soothes irritated intestinal lining during digestive recovery',
    ],
    bioIngredients: [
      'Organic Psyllium Husk',
      'Aloe Ferox Inner Leaf',
      'Slippery Elm Bark',
      'Triphala & Fennel Seed',
    ],
    usageStrategy:
      'Take 2 capsules at bedtime with at least 350ml of room-temperature water, maintaining 2L daily hydration.',
    safetyStandards: ['FDA', 'ISO22000', 'GMP', 'HACCP', 'NSF', 'HALAL_KOSHER'],
  },
  {
    id: 'total-vitality-blend',
    name: 'Total Vitality Blend',
    category: 'Vitality & Longevity',
    subcategory: 'Adaptogenic Adrenal & Mitochondrial Support',
    tagline: 'Full-Spectrum Superfood Greens & Adaptogen Complex',
    description:
      'Built to rebuild depleted adrenal reserves, support oxygen transport, and deliver dense bioavailable phytonutrients for sustained daily vitality.',
    image: '/assets/aistudio/TOTAL-VITALITY-BLEND_1d273033.jpg',
    badgeText: 'In Stock',
    somaticBenefits: [
      'Restores steady cellular energy without caffeine crashes',
      'Balances cortisol stress adaptation during high-output weeks',
      'Provides daily chlorophyll, trace minerals, and natural B-vitamins',
    ],
    bioIngredients: [
      'Organic Moringa Oleifera Leaf',
      'Spirulina Platensis',
      'Ashwagandha KSM-66 Root',
      'Panax Ginseng & Cordyceps Militaris',
    ],
    usageStrategy:
      'Take 2 capsules with breakfast daily for foundational cellular resilience and stamina.',
    safetyStandards: ['FDA', 'ISO22000', 'GMP', 'HACCP', 'NSF', 'HALAL_KOSHER'],
  },
  {
    id: 'joint-flex',
    name: 'Joint Flex',
    category: 'Joint & Cognitive Performance',
    subcategory: 'Cartilage Cushioning & Inflammatory Balance',
    tagline: 'Curcuminoid, Boswellia & Collagen Matrix',
    description:
      'Targeted botanical relief for stiff knees, shoulders, and lower back joints—calming inflammatory cytokines while nourishing synovial fluid lubrication.',
    image: '/assets/aistudio/JOINTFLEX_43ca89c3.jpg',
    badgeText: 'Direct Order',
    somaticBenefits: [
      'Eases morning joint stiffness and improves range of motion',
      'Supports healthy cartilage cushioning and tendon elasticity',
      'Calms exercise-induced and age-related articular discomfort',
    ],
    bioIngredients: [
      '95% Curcuminoids with Black Pepper Piperine',
      'Boswellia Serrata Gum Resin',
      'Glucosamine & MSM',
      'Ginger Root Extract',
    ],
    usageStrategy:
      'Take 2 softgels daily with a healthy-fat meal (such as avocado or olive oil) for peak curcumin absorption.',
    safetyStandards: ['FDA', 'ISO22000', 'GMP', 'HACCP', 'NSF', 'HALAL_KOSHER'],
  },
  {
    id: 'super-omega-3',
    name: 'Super Omega-3',
    category: 'Vitality & Longevity',
    subcategory: 'Cardiovascular & Cellular Membrane Lipids',
    tagline: 'Ultra-Pure Molecularly Distilled EPA & DHA',
    description:
      'Cold-extracted marine omega-3 triglycerides tested free of heavy metals, nourishing arterial flexibility, retinal clarity, and anti-inflammatory balance.',
    image: '/assets/aistudio/IMG_0923-1229x1536_caa1eee2.jpg',
    badgeText: 'In Stock',
    somaticBenefits: [
      'Supports healthy triglyceride levels and cardiovascular circulation',
      'Lubricates brain cell membranes for sharp neural signaling',
      'Modulates systemic low-grade inflammation across tissues',
    ],
    bioIngredients: [
      'Concentrated EPA (800mg) & DHA (600mg)',
      'Cold-Pressed Flaxseed Tocopherols',
      'Natural Lemon Peel Oil (No Fishy Aftertaste)',
    ],
    usageStrategy:
      'Take 2 softgels daily with your main meal containing dietary fats.',
    safetyStandards: ['FDA', 'ISO22000', 'GMP', 'HACCP', 'NSF', 'HALAL_KOSHER'],
  },
  {
    id: 'super-focus',
    name: 'Super Focus',
    category: 'Joint & Cognitive Performance',
    subcategory: 'Nootropic Clarity & Neurotransmitter Support',
    tagline: 'Lion’s Mane, Bacopa & Ginkgo Neuro-Botanicals',
    description:
      'Clean herbal nootropic blend supporting memory recall, executive attention, and cerebral micro-circulation for demanding work and study cycles.',
    image: '/assets/aistudio/Super_focus_4a0f8437.jpg',
    badgeText: 'In Stock',
    somaticBenefits: [
      'Clears afternoon brain fog and mental fatigue',
      'Supports acetylcholine synthesis and memory retention',
      'Enhances calm sustained concentration without anxiety',
    ],
    bioIngredients: [
      'Lion’s Mane Fruiting Body Extract',
      'Bacopa Monnieri (50% Bacosides)',
      'Ginkgo Biloba Leaf',
      'L-Theanine & Rhodiola Rosea',
    ],
    usageStrategy:
      'Take 2 capsules each morning after hydration and breakfast.',
    safetyStandards: ['FDA', 'ISO22000', 'GMP', 'HACCP', 'NSF', 'HALAL_KOSHER'],
  },
  {
    id: 'resveratrol',
    name: 'Resveratrol',
    category: 'Vitality & Longevity',
    subcategory: 'Polyphenol Cellular Anti-Aging',
    tagline: 'Trans-Resveratrol, Grape Seed & CoQ10 Shield',
    description:
      'High-potency polyphenol antioxidant blend formulated to activate longevity sirtuin pathways, protect vascular endothelial cells, and combat oxidative aging.',
    image: '/assets/aistudio/IMG_0926-1638x2048_05e1af9b.jpg',
    badgeText: 'Confirmed on WhatsApp',
    somaticBenefits: [
      'Defends cellular DNA against free radical oxidative stress',
      'Supports micro-vascular circulation and skin radiance',
      'Boosts mitochondrial CoQ10 energy turnover',
    ],
    bioIngredients: [
      'Japanese Knotweed Trans-Resveratrol',
      'French Grape Seed OPCs',
      'Quercetin Dihydrate',
      'Ubiquinone CoQ10',
    ],
    usageStrategy:
      'Take 1–2 capsules daily with breakfast or midday meal.',
    safetyStandards: ['FDA', 'ISO22000', 'GMP', 'HACCP', 'NSF', 'HALAL_KOSHER'],
  },
  {
    id: 'andro-t',
    name: 'Andro-T',
    category: 'Men’s & Women’s Health',
    subcategory: 'Male Endocrine & Stamina Optimization',
    tagline: 'Tongkat Ali, Maca & Zinc Bio-Vitality Complex',
    description:
      'Targeted botanical support for male hormonal vitality, physical endurance, lean muscle recovery, and confident energy across demanding schedules.',
    image: '/assets/aistudio/Andro_T_2dcafdc3.jpg',
    badgeText: 'Direct Order',
    somaticBenefits: [
      'Supports healthy free testosterone and reproductive vitality',
      'Improves physical stamina, strength recovery, and drive',
      'Nourishes prostate wellness and stress resilience',
    ],
    bioIngredients: [
      'Tongkat Ali (Eurycoma Longifolia 100:1)',
      'Black Maca Root Extract',
      'Tribulus Terrestris & Fenugreek',
      'Chelated Zinc Picolinate',
    ],
    usageStrategy:
      'Take 2 capsules daily with food; cycle 5 days on, 2 days off for sustained responsiveness.',
    safetyStandards: ['FDA', 'ISO22000', 'GMP', 'HACCP', 'NSF', 'HALAL_KOSHER'],
  },
  {
    id: 'trimtone-tea',
    name: 'Trimtone Tea',
    category: 'Weight & Metabolism',
    subcategory: 'Botanical Slimming & Lymphatic Infusion',
    tagline: 'Oolong, Hibiscus, Ginger & Lotus Leaf Brew',
    description:
      'An aromatic daily herbal infusion engineered to gently reduce water retention, stimulate digestive warmth, and pair seamlessly with Trimtone Enhancer.',
    image: '/assets/aistudio/TRIMTONE-TEA-2_6364ad0c.jpg',
    badgeText: 'In Stock',
    somaticBenefits: [
      'Flushes excess lymphatic fluid and reduces evening puffiness',
      'Warms digestive fire and eases post-dinner fullness',
      'Delivers natural catechins for gentle fat oxidation',
    ],
    bioIngredients: [
      'Wuyi Oolong Tea Leaf',
      'Crimson Hibiscus Calyces',
      'Lotus Leaf & Dried Ginger Root',
      'Lemongrass & Senna-Free Mint',
    ],
    usageStrategy:
      'Steep 1 sachet or teaspoon in 300ml hot water for 5–7 minutes after lunch or dinner.',
    safetyStandards: ['FDA', 'ISO22000', 'GMP', 'HACCP', 'NSF', 'HALAL_KOSHER'],
  },
  {
    id: 'andro-brew',
    name: 'Andro Brew',
    category: 'Men’s & Women’s Health',
    subcategory: 'Men’s Circulation & Endurance Herbal Tea',
    tagline: 'Roasted Herbal Tonic for Stamina & Prostate Care',
    description:
      'A rich, earthy caffeine-free herbal roast crafted to support healthy nitric oxide blood flow, kidney warmth, and grounded masculine stamina.',
    image: '/assets/aistudio/IMG_0905-1536x2048_bf2fc4ab.jpg',
    imageFit: 'cover-bottom',
    badgeText: 'Direct Order',
    somaticBenefits: [
      'Supports peripheral vascular flow and physical endurance',
      'Promotes comfortable urinary and prostate function',
      'Provides sustained calm alertness without caffeine spikes',
    ],
    bioIngredients: [
      'Epimedium (Horny Goat Weed) Leaf',
      'Roasted Dandelion & Chicory Root',
      'Saw Palmetto Berry',
      'Cardamom & Clove Bud',
    ],
    usageStrategy:
      'Brew 1 cup warm in the morning or 1 hour prior to evening physical activity.',
    safetyStandards: ['FDA', 'ISO22000', 'GMP', 'HACCP', 'NSF', 'HALAL_KOSHER'],
  },
  {
    id: 'femi-brew',
    name: 'Femi Brew',
    category: 'Men’s & Women’s Health',
    subcategory: 'Female Hormonal Rhythm & Cycle Harmony',
    tagline: 'Red Raspberry Leaf, Shatavari & Rose Infusion',
    description:
      'Soothing womb-tonifying botanical tea formulated to balance monthly cycle comfort, ease PMS mood shifts, and support perimenopausal harmony.',
    image: '/assets/aistudio/FEMI-BREW_426ad6b6.jpg',
    badgeText: 'In Stock',
    somaticBenefits: [
      'Eases menstrual cramping and supports balanced cycle rhythm',
      'Nourishes feminine endocrine balance and emotional calm',
      'Supports gentle pelvic circulation and iron-rich hydration',
    ],
    bioIngredients: [
      'Organic Red Raspberry Leaf',
      'Shatavari Root & Chasteberry (Vitex)',
      'Damask Rose Petals',
      'Chamomile & Nettle Leaf',
    ],
    usageStrategy:
      'Enjoy 1–2 warm cups daily steeped for 6 minutes, especially during the luteal and menstrual phases.',
    safetyStandards: ['FDA', 'ISO22000', 'GMP', 'HACCP', 'NSF', 'HALAL_KOSHER'],
  },
  {
    id: 'immunikid-gummies',
    name: 'Immunikid Gummies',
    category: 'Pediatric Wellness',
    subcategory: 'Children’s Immune Defense & Growth',
    tagline: 'Organic Elderberry, Vitamin C & Zinc Pectin Gummies',
    description:
      'Delicious fruit-pectin gummies made without artificial dyes or high-fructose syrups, strengthening seasonal immunity and healthy growth for school-age kids.',
    image: '/assets/aistudio/immunikids_gummies_77c74cc7.jpg',
    badgeText: 'In Stock',
    somaticBenefits: [
      'Fortifies upper respiratory and seasonal immune defenses',
      'Supports healthy appetite, bone growth, and school concentration',
      'Gentle on young tummies with plant-based citrus pectin',
    ],
    bioIngredients: [
      'Black Elderberry (Sambucus Nigra)',
      'Acerola Cherry Vitamin C',
      'Chelated Zinc Citrate',
      'Plant Vitamin D3',
    ],
    usageStrategy:
      'Ages 4–8: 1 gummy daily after breakfast. Ages 9+: 2 gummies daily.',
    safetyStandards: ['FDA', 'ISO22000', 'GMP', 'HACCP', 'NSF', 'HALAL_KOSHER'],
  },
  {
    id: 'hair-skin-nails',
    name: 'Hair, Skin + Nails',
    category: 'Vitality & Longevity',
    subcategory: 'Collagen Synthesis & Keratin Beauty',
    tagline: 'Biotin, Bamboo Silica & Antioxidant Berry Gummies',
    description:
      'Inside-out structural beauty nourishment supporting thicker hair follicles, luminous skin elasticity, and resilient nail beds through clean botanical cofactors.',
    image: '/assets/aistudio/Hair_Skin_and_NIlas_04fe6857.jpg',
    badgeText: 'In Stock',
    somaticBenefits: [
      'Nourishes scalp circulation and keratin fiber strength',
      'Boosts natural collagen cross-linking for supple skin tone',
      'Reduces brittle nail splitting within 4–6 weeks of steady use',
    ],
    bioIngredients: [
      'D-Biotin (5000mcg)',
      'Organic Bamboo Extract (70% Silica)',
      'Hydrolyzed Marine Collagen Cofactors',
      'Vitamin E & Sea Buckthorn Berry',
    ],
    usageStrategy:
      'Enjoy 2 berry gummies daily with morning hydration and vitamin C-rich fruit.',
    safetyStandards: ['FDA', 'ISO22000', 'GMP', 'HACCP', 'NSF', 'HALAL_KOSHER'],
  },
];
