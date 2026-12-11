import type {
  CoinSkin,
  FriendRecord,
  LeaderboardEntry,
  OwnerEditableConfig,
  PersistedGameState,
  QuestItem,
  TierPack,
  UpgradeCardGroup,
  UpgradeItem,
} from '../types/game.ts';

const SIGNATURE_WINTER_SKINS: CoinSkin[] = [
  {
    id: 'frost-crimson',
    nameUz: 'Qishki Yoqut',
    nameEn: 'Frost Crimson',
    subtitleUz: 'Oddiy muzli qirrali klassik qizil ARCO',
    subtitleEn: 'Classic frost crimson ARCO with icicle rim',
    rarityUz: 'Boshlang‘ich',
    rarityEn: 'Starter',
    price: 0,
    bonusTap: 0,
    bonusPerHour: 0,
    outerRimStart: '#F2C185',
    outerRimMid: '#9B6540',
    outerRimEnd: '#2A1D1B',
    innerRingGlow: '#FF4B4B',
    faceBgStart: '#1D2432',
    faceBgEnd: '#090D16',
    emblemPrimary: '#F42C3D',
    emblemSecondary: '#8B0F1D',
    emblemHighlight: '#FF9EAA',
    accentOrnament: '#E11D48',
    icicleTint: '#E0F2FE',
    snowflakeColor: '#BAE6FD',
    auraColor: 'rgba(244, 44, 61, 0.36)',
    tapTextColor: '#FF758F',
    ornamentStyle: 'holly',
  },
  {
    id: 'glacial-sapphire',
    nameUz: 'Muzli Safir',
    nameEn: 'Glacial Sapphire',
    subtitleUz: 'Arktika olmosi va xrom hoshiya',
    subtitleEn: 'Arctic diamond core & chrome bezel',
    rarityUz: 'Noyob',
    rarityEn: 'Rare',
    price: 25000,
    bonusTap: 3,
    bonusPerHour: 3500,
    outerRimStart: '#E2E8F0',
    outerRimMid: '#64748B',
    outerRimEnd: '#1E293B',
    innerRingGlow: '#38BDF8',
    faceBgStart: '#0C2542',
    faceBgEnd: '#050E1D',
    emblemPrimary: '#0EA5E9',
    emblemSecondary: '#0369A1',
    emblemHighlight: '#BAE6FD',
    accentOrnament: '#7DD3FC',
    icicleTint: '#F0F9FF',
    snowflakeColor: '#E0F2FE',
    auraColor: 'rgba(56, 189, 248, 0.4)',
    tapTextColor: '#7DD3FC',
    ornamentStyle: 'crystal',
  },
  {
    id: 'aurora-emerald',
    nameUz: 'Shimoliy Yog‘du',
    nameEn: 'Aurora Borealis',
    subtitleUz: 'Qutb yog‘dusi va zumrad prizma',
    subtitleEn: 'Polar lights emerald prism core',
    rarityUz: 'Epik',
    rarityEn: 'Epic',
    price: 180000,
    bonusTap: 12,
    bonusPerHour: 18000,
    outerRimStart: '#A7F3D0',
    outerRimMid: '#0F766E',
    outerRimEnd: '#082F49',
    innerRingGlow: '#34D399',
    faceBgStart: '#0B2B2D',
    faceBgEnd: '#041219',
    emblemPrimary: '#10B981',
    emblemSecondary: '#047857',
    emblemHighlight: '#A7F3D0',
    accentOrnament: '#2DD4BF',
    icicleTint: '#CCFBF1',
    snowflakeColor: '#99F6E4',
    auraColor: 'rgba(16, 185, 129, 0.38)',
    tapTextColor: '#6EE7B7',
    ornamentStyle: 'aurora',
  },
  {
    id: 'imperial-snow-gold',
    nameUz: 'Oltin Qor',
    nameEn: 'Imperial Snow Gold',
    subtitleUz: '24K shampan oltini va oq emal',
    subtitleEn: '24K champagne gold & pearl frost enamel',
    rarityUz: 'Afsonaviy',
    rarityEn: 'Legendary',
    price: 1200000,
    bonusTap: 45,
    bonusPerHour: 75000,
    outerRimStart: '#FEF08A',
    outerRimMid: '#CA8A04',
    outerRimEnd: '#422006',
    innerRingGlow: '#FBBF24',
    faceBgStart: '#292012',
    faceBgEnd: '#100C06',
    emblemPrimary: '#F59E0B',
    emblemSecondary: '#B45309',
    emblemHighlight: '#FEF3C7',
    accentOrnament: '#FDE047',
    icicleTint: '#FFFBEB',
    snowflakeColor: '#FEF3C7',
    auraColor: 'rgba(245, 158, 11, 0.42)',
    tapTextColor: '#FDE047',
    ornamentStyle: 'wreath',
  },
  {
    id: 'midnight-obsidian',
    nameUz: 'Tungi Kristall',
    nameEn: 'Midnight Obsidian',
    subtitleUz: 'Mat titan va muzlagan binafsha nur',
    subtitleEn: 'Matte titanium & glacial violet crystal',
    rarityUz: 'Eksklyuziv',
    rarityEn: 'Exclusive',
    price: 8500000,
    bonusTap: 160,
    bonusPerHour: 320000,
    outerRimStart: '#CBD5E1',
    outerRimMid: '#475569',
    outerRimEnd: '#0F172A',
    innerRingGlow: '#A855F7',
    faceBgStart: '#18132B',
    faceBgEnd: '#07060F',
    emblemPrimary: '#8B5CF6',
    emblemSecondary: '#5B21B6',
    emblemHighlight: '#DDD6FE',
    accentOrnament: '#C084FC',
    icicleTint: '#E9D5FF',
    snowflakeColor: '#C4B5FD',
    auraColor: 'rgba(168, 85, 247, 0.4)',
    tapTextColor: '#D8B4FE',
    ornamentStyle: 'geometric',
  },
  {
    id: 'royal-santa-crown',
    nameUz: 'Bayram Toji',
    nameEn: 'Royal Holiday Crown',
    subtitleUz: '10-kunlik musobaqa g‘olibi maxsus toji',
    subtitleEn: '10-Day Contest Champion royal crown edition',
    rarityUz: 'Chempion',
    rarityEn: 'Mythic',
    price: 45000000,
    bonusTap: 550,
    bonusPerHour: 1500000,
    outerRimStart: '#FDE68A',
    outerRimMid: '#DC2626',
    outerRimEnd: '#450A0A',
    innerRingGlow: '#FACC15',
    faceBgStart: '#2E0D14',
    faceBgEnd: '#100407',
    emblemPrimary: '#EF4444',
    emblemSecondary: '#991B1B',
    emblemHighlight: '#FECACA',
    accentOrnament: '#FACC15',
    icicleTint: '#FEF9C3',
    snowflakeColor: '#FDE68A',
    auraColor: 'rgba(250, 204, 21, 0.44)',
    tapTextColor: '#FDE047',
    ornamentStyle: 'crown',
  },
];

interface SkinVisualTier {
  rarityUz: string;
  rarityEn: string;
  lookDescUz: string;
  lookDescEn: string;
  minPrice: number;
  maxPrice: number;
  minTap: number;
  maxTap: number;
  minHr: number;
  maxHr: number;
  styles: CoinSkin['ornamentStyle'][];
  prefixesUz: string[];
  prefixesEn: string[];
  nounsUz: string[];
  nounsEn: string[];
  palettes: {
    rimS: string;
    rimM: string;
    rimE: string;
    glow: string;
    fS: string;
    fE: string;
    p: string;
    s: string;
    h: string;
    acc: string;
    ice: string;
  }[];
}

// Visual appearance directly drives rarity, ornament craft, glow & price
const SKIN_VISUAL_TIERS: { count: number; tier: SkinVisualTier }[] = [
  {
    count: 194,
    tier: {
      rarityUz: 'Noyob',
      rarityEn: 'Rare',
      lookDescUz: 'Sokin muzli kumush dizayn',
      lookDescEn: 'Minimalist frosted silver finish',
      minPrice: 12000,
      maxPrice: 95000,
      minTap: 2,
      maxTap: 8,
      minHr: 1200,
      maxHr: 9000,
      styles: ['geometric', 'crystal'],
      prefixesUz: ['Oddiy Muz', 'Kumush', 'Sovuq', 'Qorli', 'Shaffof', 'Tuman', 'Oymoma', 'Yengil'],
      prefixesEn: ['Frost', 'Silver', 'Cool', 'Snowy', 'Clear', 'Mist', 'Lunar', 'Crisp'],
      nounsUz: ['Sikke', 'Muz', 'Qirra', 'Kvars', 'Tanga', 'Nisho'],
      nounsEn: ['Mint', 'Ice', 'Edge', 'Quartz', 'Coin', 'Seal'],
      palettes: [
        { rimS: '#E2E8F0', rimM: '#64748B', rimE: '#1E293B', glow: '#94A3B8', fS: '#1E293B', fE: '#090D16', p: '#CBD5E1', s: '#475569', h: '#F8FAFC', acc: '#CBD5E1', ice: '#E2E8F0' },
        { rimS: '#BAE6FD', rimM: '#475569', rimE: '#0F172A', glow: '#7DD3FC', fS: '#13243B', fE: '#070E19', p: '#38BDF8', s: '#0369A1', h: '#E0F2FE', acc: '#BAE6FD', ice: '#F0F9FF' },
        { rimS: '#CBD5E1', rimM: '#3B82F6', rimE: '#172554', glow: '#60A5FA', fS: '#141E36', fE: '#060A17', p: '#60A5FA', s: '#1D4ED8', h: '#DBEAFE', acc: '#93C5FD', ice: '#E0F2FE' },
      ],
    },
  },
  {
    count: 200,
    tier: {
      rarityUz: 'Noyob',
      rarityEn: 'Rare',
      lookDescUz: 'Yaltiroq muz kristall va safir bezak',
      lookDescEn: 'Faceted arctic crystal & sapphire bezel',
      minPrice: 110000,
      maxPrice: 490000,
      minTap: 10,
      maxTap: 28,
      minHr: 10000,
      maxHr: 42000,
      styles: ['crystal', 'wreath'],
      prefixesUz: ['Arktika', 'Kristall', 'Muzlik', 'Qutb', 'Zangori', 'Buzli', 'Tundra', 'Shudring'],
      prefixesEn: ['Arctic', 'Crystal', 'Glacial', 'Polar', 'Azure', 'Alpine', 'Tundra', 'Dew'],
      nounsUz: ['Safir', 'Prizma', 'Kristall', 'Marvarid', 'Beryl', 'Topaz'],
      nounsEn: ['Sapphire', 'Prism', 'Crystal', 'Pearl', 'Beryl', 'Topaz'],
      palettes: [
        { rimS: '#7DD3FC', rimM: '#0284C7', rimE: '#082F49', glow: '#38BDF8', fS: '#0C2D48', fE: '#041221', p: '#0EA5E9', s: '#0369A1', h: '#E0F2FE', acc: '#7DD3FC', ice: '#E0F2FE' },
        { rimS: '#99F6E4', rimM: '#0D9488', rimE: '#042F2E', glow: '#2DD4BF', fS: '#0A2E2E', fE: '#031214', p: '#14B8A6', s: '#0F766E', h: '#CCFBF1', acc: '#5EEAD4', ice: '#CCFBF1' },
        { rimS: '#A5F3FC', rimM: '#0891B2', rimE: '#083344', glow: '#22D3EE', fS: '#0B2F3A', fE: '#04141B', p: '#06B6D4', s: '#0E7490', h: '#CFFAFE', acc: '#67E8F9', ice: '#ECFEFF' },
      ],
    },
  },
  {
    count: 200,
    tier: {
      rarityUz: 'Epik',
      rarityEn: 'Epic',
      lookDescUz: 'Bayramona yoqut, archa bargi va gulchambar',
      lookDescEn: 'Festive holly wreath & ruby holiday trim',
      minPrice: 520000,
      maxPrice: 2600000,
      minTap: 32,
      maxTap: 95,
      minHr: 48000,
      maxHr: 195000,
      styles: ['holly', 'wreath'],
      prefixesUz: ['Bayram', 'Yangi Yil', 'Archa', 'Qizil', 'Qorbobo', 'Tantanali', 'Shirin', 'Sehrli'],
      prefixesEn: ['Holiday', 'New Year', 'Pine', 'Crimson', 'Santa', 'Festive', 'Candied', 'Magic'],
      nounsUz: ['Yoqut', 'Gulchambar', 'Zamin', 'Chiroq', 'Medalyon', 'Granat'],
      nounsEn: ['Ruby', 'Wreath', 'Garland', 'Lantern', 'Medallion', 'Garnet'],
      palettes: [
        { rimS: '#FECDD3', rimM: '#E11D48', rimE: '#4C0519', glow: '#FB7185', fS: '#350B1C', fE: '#14030A', p: '#F43F5E', s: '#9F1239', h: '#FFE4E6', acc: '#FDA4AF', ice: '#FFF1F2' },
        { rimS: '#A7F3D0', rimM: '#15803D', rimE: '#052E16', glow: '#22C55E', fS: '#092B18', fE: '#031209', p: '#16A34A', s: '#166534', h: '#DCFCE7', acc: '#86EFAC', ice: '#ECFDF5' },
        { rimS: '#FED7AA', rimM: '#DC2626', rimE: '#450A0A', glow: '#F87171', fS: '#301014', fE: '#120406', p: '#EF4444', s: '#B91C1C', h: '#FEE2E2', acc: '#FCA5A5', ice: '#FEF2F2' },
      ],
    },
  },
  {
    count: 200,
    tier: {
      rarityUz: 'Afsonaviy',
      rarityEn: 'Legendary',
      lookDescUz: 'Jonli shimoliy yog‘du va neon prizma nuri',
      lookDescEn: 'Luminous northern aurora & neon prism glow',
      minPrice: 2800000,
      maxPrice: 16000000,
      minTap: 110,
      maxTap: 320,
      minHr: 220000,
      maxHr: 780000,
      styles: ['aurora', 'crystal'],
      prefixesUz: ['Yog‘du', 'Neon', 'Ametist', 'Ziyo', 'Plazma', 'Foton', 'Shafaq', 'Elektro'],
      prefixesEn: ['Aurora', 'Neon', 'Amethyst', 'Radiant', 'Plasma', 'Photon', 'Dawn', 'Electro'],
      nounsUz: ['Zumrad', 'Spektr', 'Nurlar', 'Prizma', 'Opal', 'Ametist'],
      nounsEn: ['Emerald', 'Spectrum', 'Beam', 'Prism', 'Opal', 'Amethyst'],
      palettes: [
        { rimS: '#6EE7B7', rimM: '#059669', rimE: '#022C22', glow: '#34D399', fS: '#083327', fE: '#031711', p: '#10B981', s: '#047857', h: '#D1FAE5', acc: '#6EE7B7', ice: '#D1FAE5' },
        { rimS: '#DDD6FE', rimM: '#7C3AED', rimE: '#2E1065', glow: '#A78BFA', fS: '#211245', fE: '#0B051A', p: '#8B5CF6', s: '#5B21B6', h: '#EDE9FE', acc: '#C4B5FD', ice: '#F5F3FF' },
        { rimS: '#FBCFE8', rimM: '#DB2777', rimE: '#500724', glow: '#F472B6', fS: '#380A24', fE: '#170310', p: '#EC4899', s: '#9D174D', h: '#FCE7F3', acc: '#F9A8D4', ice: '#FDF2F8' },
      ],
    },
  },
  {
    count: 150,
    tier: {
      rarityUz: 'Eksklyuziv',
      rarityEn: 'Exclusive',
      lookDescUz: '24K Qirollik oltini va platina olmos hoshiya',
      lookDescEn: '24K Royal gold & platinum diamond crest',
      minPrice: 18000000,
      maxPrice: 90000000,
      minTap: 360,
      maxTap: 1050,
      minHr: 850000,
      maxHr: 2900000,
      styles: ['crown', 'wreath'],
      prefixesUz: ['Qirollik', 'Imperator', '24K Oltin', 'Platina', 'Olmos', 'Sulton', 'Shohona', 'Elita'],
      prefixesEn: ['Royal', 'Imperial', '24K Gold', 'Platinum', 'Diamond', 'Sovereign', 'Grand', 'Elite'],
      nounsUz: ['Olmos', 'Oltin', 'Platina', 'Gerb', 'Toj', 'Xazina'],
      nounsEn: ['Diamond', 'Bullion', 'Platinum', 'Crest', 'Crown', 'Treasure'],
      palettes: [
        { rimS: '#FEF08A', rimM: '#D97706', rimE: '#451A03', glow: '#FBBF24', fS: '#332208', fE: '#140C02', p: '#F59E0B', s: '#B45309', h: '#FEF9C3', acc: '#FDE047', ice: '#FFFBEB' },
        { rimS: '#FED7AA', rimM: '#EA580C', rimE: '#431407', glow: '#FB923C', fS: '#331507', fE: '#140802', p: '#F97316', s: '#C2410C', h: '#FFEDD5', acc: '#FDBA74', ice: '#FFF7ED' },
        { rimS: '#F8FAFC', rimM: '#94A3B8', rimE: '#0F172A', glow: '#E2E8F0', fS: '#1E293B', fE: '#020617', p: '#F8FAFC', s: '#64748B', h: '#FFFFFF', acc: '#FEF08A', ice: '#FFFFFF' },
      ],
    },
  },
  {
    count: 50,
    tier: {
      rarityUz: 'Chempion',
      rarityEn: 'Mythic',
      lookDescUz: 'Koinot toji, supernova yog‘dusi va mifik bezak',
      lookDescEn: 'Celestial supernova crown & mythic radiance',
      minPrice: 100000000,
      maxPrice: 500000000,
      minTap: 1200,
      maxTap: 4000,
      minHr: 3200000,
      maxHr: 15000000,
      styles: ['crown', 'aurora'],
      prefixesUz: ['Koinot', 'Supernova', 'Afsona', 'Titanik', 'Samarqand', 'Samoviy', 'Abadiy', 'Cheksiz'],
      prefixesEn: ['Celestial', 'Supernova', 'Mythic', 'Titan', 'Sovereign', 'Astral', 'Eternal', 'Infinite'],
      nounsUz: ['Toji', 'Yulduz', 'Qutb', 'Ziyo', 'Olmos', 'Sikke'],
      nounsEn: ['Crown', 'Nova', 'Apex', 'Halo', 'Diamond', 'Relic'],
      palettes: [
        { rimS: '#FEF08A', rimM: '#DC2626', rimE: '#450A0A', glow: '#FACC15', fS: '#2E0D14', fE: '#0F0205', p: '#EF4444', s: '#991B1B', h: '#FEF9C3', acc: '#FACC15', ice: '#FEF9C3' },
        { rimS: '#E0E7FF', rimM: '#4F46E5', rimE: '#1E1B4B', glow: '#818CF8', fS: '#19194A', fE: '#07081C', p: '#6366F1', s: '#3730A3', h: '#E0E7FF', acc: '#FDE047', ice: '#EEF2FF' },
        { rimS: '#CCFBF1', rimM: '#0D9488', rimE: '#042F2E', glow: '#5EEAD4', fS: '#0D2F33', fE: '#031214', p: '#2DD4BF', s: '#0F766E', h: '#FFFFFF', acc: '#FDE047', ice: '#F0FDFA' },
      ],
    },
  },
];

function buildThousandWinterSkins(): CoinSkin[] {
  const list: CoinSkin[] = [...SIGNATURE_WINTER_SKINS];
  let serial = 7;

  for (const { count, tier } of SKIN_VISUAL_TIERS) {
    for (let i = 0; i < count; i++) {
      const ratio = count <= 1 ? 1 : i / (count - 1);
      const pIdx = i % tier.prefixesUz.length;
      const nIdx = Math.floor(i / tier.prefixesUz.length) % tier.nounsUz.length;
      const pal = tier.palettes[(i + nIdx) % tier.palettes.length];
      const style = tier.styles[i % tier.styles.length];

      const rawPrice = tier.minPrice + Math.pow(ratio, 1.35) * (tier.maxPrice - tier.minPrice);
      const step = rawPrice >= 10_000_000 ? 100_000 : rawPrice >= 1_000_000 ? 10_000 : 1_000;
      const price = Math.round(rawPrice / step) * step;

      const bonusTap = Math.round(tier.minTap + ratio * (tier.maxTap - tier.minTap));
      const rawHr = tier.minHr + Math.pow(ratio, 1.3) * (tier.maxHr - tier.minHr);
      const hrStep = rawHr >= 100_000 ? 5_000 : 500;
      const bonusPerHour = Math.round(rawHr / hrStep) * hrStep;

      list.push({
        id: `arco-coin-${serial}`,
        nameUz: `${tier.prefixesUz[pIdx]} ${tier.nounsUz[nIdx]} #${serial}`,
        nameEn: `${tier.prefixesEn[pIdx]} ${tier.nounsEn[nIdx]} #${serial}`,
        subtitleUz: `${tier.lookDescUz} · +${bonusTap}/tap`,
        subtitleEn: `${tier.lookDescEn} · +${bonusTap}/tap`,
        rarityUz: tier.rarityUz,
        rarityEn: tier.rarityEn,
        price,
        bonusTap,
        bonusPerHour,
        outerRimStart: pal.rimS,
        outerRimMid: pal.rimM,
        outerRimEnd: pal.rimE,
        innerRingGlow: pal.glow,
        faceBgStart: pal.fS,
        faceBgEnd: pal.fE,
        emblemPrimary: pal.p,
        emblemSecondary: pal.s,
        emblemHighlight: pal.h,
        accentOrnament: pal.acc,
        icicleTint: pal.ice,
        snowflakeColor: pal.h,
        auraColor: `${pal.glow}66`,
        tapTextColor: pal.h,
        ornamentStyle: style,
      });

      serial++;
    }
  }

  return list;
}

export const WINTER_COIN_SKINS: CoinSkin[] = buildThousandWinterSkins();

const CORE_UPGRADES: UpgradeItem[] = [
  {
    id: 'frost-gloves',
    category: 'tap',
    cardGroup: 'tap',
    nameUz: 'Muzlatmas Qo‘lqop',
    nameEn: 'Thermal Tap Gloves',
    descUz: 'Har bir bosishdan olinadigan tangani oshiradi',
    descEn: 'Increases coins earned per tap',
    baseCost: 1500,
    costMultiplier: 1.65,
    effectPerLevel: 2,
    maxLevel: 25,
    iconKey: 'gloves',
  },
  {
    id: 'ice-pickaxe',
    category: 'tap',
    cardGroup: 'tap',
    nameUz: 'Kristall Cho‘kich',
    nameEn: 'Crystal Ice Pickaxe',
    descUz: 'Qalin muz qatlamidan ko‘proq $ARCO qazib oladi',
    descEn: 'Breaks deeper frost veins for higher tap yield',
    baseCost: 8500,
    costMultiplier: 1.75,
    effectPerLevel: 5,
    maxLevel: 20,
    iconKey: 'pickaxe',
  },
  {
    id: 'snow-cabin',
    category: 'passive',
    cardGroup: 'mining',
    nameUz: 'Arktika Stansiyasi',
    nameEn: 'Arctic Mining Cabin',
    descUz: 'O‘yin yopiq bo‘lganda ham soatlik daromad keltiradi',
    descEn: 'Generates passive $ARCO every hour automatically',
    baseCost: 3000,
    costMultiplier: 1.55,
    effectPerLevel: 2500,
    maxLevel: 30,
    iconKey: 'cabin',
  },
  {
    id: 'frost-turbine',
    category: 'passive',
    cardGroup: 'mining',
    nameUz: 'Muzlik Turbinasi',
    nameEn: 'Glacial Wind Turbine',
    descUz: 'Qishki shamol energiyasini $ARCO ga aylantiradi',
    descEn: 'Converts polar wind gusts into hourly profit',
    baseCost: 18000,
    costMultiplier: 1.62,
    effectPerLevel: 8500,
    maxLevel: 25,
    iconKey: 'turbine',
  },
  {
    id: 'aurora-reactor',
    category: 'passive',
    cardGroup: 'energy',
    nameUz: 'Yog‘du Reaktori',
    nameEn: 'Aurora Prism Core',
    descUz: 'Shimoliy yog‘du quvvati bilan yuqori soatlik foyda',
    descEn: 'Harnesses northern lights for massive hourly output',
    baseCost: 75000,
    costMultiplier: 1.72,
    effectPerLevel: 24000,
    maxLevel: 20,
    iconKey: 'aurora',
  },
];

// Visual prestige ranks for cards so card look/title directly scales price & power
const CARD_VISUAL_RANKS = [
  { uz: 'Oddiy', en: 'Basic', minCost: 1500, maxCost: 45000, tapMin: 2, tapMax: 8, hrMin: 1200, hrMax: 12000 },
  { uz: 'Kristall', en: 'Crystal', minCost: 50000, maxCost: 420000, tapMin: 10, tapMax: 30, hrMin: 14000, hrMax: 65000 },
  { uz: 'Epik', en: 'Epic', minCost: 480000, maxCost: 3500000, tapMin: 35, tapMax: 110, hrMin: 75000, hrMax: 340000 },
  { uz: 'Afsonaviy', en: 'Legendary', minCost: 4000000, maxCost: 28000000, tapMin: 125, tapMax: 420, hrMin: 380000, hrMax: 1800000 },
  { uz: 'Qirollik', en: 'Royal', minCost: 32000000, maxCost: 180000000, tapMin: 480, tapMax: 1500, hrMin: 2000000, hrMax: 9500000 },
];

const CARD_GROUP_CONFIG: {
  group: UpgradeCardGroup;
  count: number;
  category: 'tap' | 'passive';
  iconKey: UpgradeItem['iconKey'];
  adjectivesUz: string[];
  nounsUz: string[];
  adjectivesEn: string[];
  nounsEn: string[];
}[] = [
  {
    group: 'tap',
    count: 198,
    category: 'tap',
    iconKey: 'pickaxe',
    adjectivesUz: ['Muzli', 'Kumush', 'Titan', 'Olmos', 'Qutb', 'Lazer', 'Kvars', 'Oltin', 'Koinot', 'Super'],
    nounsUz: ['Cho‘kich', 'Qo‘lqop', 'Bolg‘a', 'Burg‘u', 'Qalqon', 'Prizma', 'Tirnoq', 'Nayza'],
    adjectivesEn: ['Frost', 'Silver', 'Titanium', 'Diamond', 'Polar', 'Laser', 'Quartz', 'Golden', 'Cosmic', 'Super'],
    nounsEn: ['Pickaxe', 'Gauntlet', 'Hammer', 'Drill', 'Shield', 'Prism', 'Claw', 'Spear'],
  },
  {
    group: 'energy',
    count: 199,
    category: 'passive',
    iconKey: 'aurora',
    adjectivesUz: ['Krio', 'Shimoliy', 'Kvarts', 'Plazma', 'Foton', 'Solar', 'Termo', 'Muzlik', 'Yulduz', 'Kvant'],
    nounsUz: ['Batareya', 'Generator', 'Kondensator', 'Kapsula', 'Akkumulyator', 'Reaktor', 'Modulator', 'Yadro'],
    adjectivesEn: ['Cryo', 'Northern', 'Quartz', 'Plasma', 'Photon', 'Solar', 'Thermo', 'Glacial', 'Star', 'Quantum'],
    nounsEn: ['Battery', 'Generator', 'Capacitor', 'Capsule', 'Cell', 'Reactor', 'Modulator', 'Core'],
  },
  {
    group: 'mining',
    count: 198,
    category: 'passive',
    iconKey: 'turbine',
    adjectivesUz: ['Arktika', 'Sibir', 'Alp', 'Islandiya', 'Antarktida', 'Qorli', 'Tog‘', 'Tundra', 'Grenland', 'Okean'],
    nounsUz: ['Shaxtasi', 'Fermasi', 'Minorasi', 'Klasteri', 'Zavodi', 'Baza', 'Kon', 'Kompleks'],
    adjectivesEn: ['Arctic', 'Siberian', 'Alpine', 'Icelandic', 'Antarctic', 'Snowy', 'Mountain',
