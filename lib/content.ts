import {
  Drum,
  Users,
  Sprout,
  Music,
  type LucideIcon,
} from "lucide-react"

export type Pillar = {
  icon: LucideIcon
  titleKey: string
  bodyKey: string
}

export const pillars: Pillar[] = [
  { icon: Drum, titleKey: "wwd.heritage.title", bodyKey: "wwd.heritage.body" },
  { icon: Users, titleKey: "wwd.youth.title", bodyKey: "wwd.youth.body" },
  { icon: Sprout, titleKey: "wwd.economy.title", bodyKey: "wwd.economy.body" },
  { icon: Music, titleKey: "wwd.arts.title", bodyKey: "wwd.arts.body" },
]

type LocalizedText = { en: string; xh: string }

export type Initiative = {
  slug: string
  title: LocalizedText
  description: LocalizedText
  objectives: LocalizedText[]
  impact: LocalizedText
}

export const initiatives: Initiative[] = [
  {
    slug: "food-fair",
    title: { en: "African Food Fair Competition", xh: "Ukhuphiswano Lomboniso Wokutya Kwesintu" },
    description: {
      en: "A celebration of indigenous cuisine where families and cooks showcase traditional dishes passed down through generations.",
      xh: "Umbhiyozo wokutya kwemveli apho iintsapho nabapheki bebonisa izidlo zesintu ezidluliselwe kwizizukulwana.",
    },
    objectives: [
      { en: "Revive indigenous recipes and ingredients", xh: "Ukuvuselela amaresiphi nezithako zemveli" },
      { en: "Connect elders and youth through food", xh: "Ukudibanisa abadala nolutsha ngokutya" },
      { en: "Promote healthy traditional diets", xh: "Ukukhuthaza ukutya kwesintu okusempilweni" },
    ],
    impact: {
      en: "Hundreds of families share knowledge and earn from food stalls each season.",
      xh: "Amakhulu eentsapho abelana ngolwazi kwaye azuza kwizitali zokutya rhoqo.",
    },
  },
  {
    slug: "poetry-fair",
    title: { en: "Traditional Knowledge & Poetry Fair", xh: "Umboniso Wolwazi Lwemveli Nemibongo" },
    description: {
      en: "An oral heritage gathering featuring praise poetry, proverbs, riddles, and clan storytelling.",
      xh: "Indibano yelifa lomlomo equka izibongo, amaqhalo, amaqashiso, kunye nokubalisa kwezizwe.",
    },
    objectives: [
      { en: "Document oral traditions", xh: "Ukubhala phantsi izithethe zomlomo" },
      { en: "Nurture young praise poets", xh: "Ukukhulisa iimbongi ezincinci" },
      { en: "Preserve clan histories", xh: "Ukulondoloza imbali yezizwe" },
    ],
    impact: {
      en: "A growing archive of recorded proverbs, izibongo and elder interviews.",
      xh: "Indawo yokugcina ekhulayo yamaqhalo, izibongo kunye nodliwano-ndlebe nabadala.",
    },
  },
  {
    slug: "dance-competition",
    title: { en: "Traditional Dance Competitions", xh: "Ukhuphiswano Lomdaniso Wesintu" },
    description: {
      en: "Energetic showcases of regional dance styles, drumming, and song that unite villages in friendly rivalry.",
      xh: "Imiboniso enamandla yeendlela zomdaniso, ukubetha iingoma, kunye nengoma edibanisa iilali.",
    },
    objectives: [
      { en: "Celebrate diverse dance forms", xh: "Ukubhiyozela iindidi zomdaniso" },
      { en: "Build youth confidence and discipline", xh: "Ukwakha ukuzithemba noluvo lolutsha" },
      { en: "Strengthen community bonds", xh: "Ukomeleza ubudlelwane boluntu" },
    ],
    impact: {
      en: "Dozens of dance troupes perform annually before thousands of community members.",
      xh: "Amaqela omdaniso enza imiboniso minyaka le phambi kwamawaka oluntu.",
    },
  },
  {
    slug: "attire-festival",
    title: { en: "Traditional Attire Festivals", xh: "Imibhiyozo Yezambatho Zesintu" },
    description: {
      en: "A vibrant celebration of beadwork, woven cloth, and regalia that honours identity and craftsmanship.",
      xh: "Umbhiyozo onamandla weentsimbi, ilaphu elilukiweyo, kunye nezambatho ezihlonipha isazisi nobugcisa.",
    },
    objectives: [
      { en: "Honour traditional dress and craft", xh: "Ukuhlonipha izambatho nobugcisa bemveli" },
      { en: "Support local artisans", xh: "Ukuxhasa amagcisa asekuhlaleni" },
      { en: "Pass craft skills to youth", xh: "Ukudlulisela izakhono zobugcisa kulutsha" },
    ],
    impact: {
      en: "Artisans gain new markets and apprentices learn beadwork and weaving.",
      xh: "Amagcisa afumana iimarike ezintsha kwaye abafundi bafunda iintsimbi nokuluka.",
    },
  },
  {
    slug: "vegetable-fair",
    title: { en: "Farmers' Vegetable Fair", xh: "Umboniso Wemifuno Wabalimi" },
    description: {
      en: "A produce market and skills day helping smallholder farmers reach buyers and improve yields.",
      xh: "Imarike yemveliso nosuku lwezakhono oluncedisa abalimi abancinci ukufikelela kubathengi.",
    },
    objectives: [
      { en: "Improve market access", xh: "Ukuphucula ukufikelela kwimarike" },
      { en: "Share sustainable farming methods", xh: "Ukwabelana ngeendlela zokulima ezizinzileyo" },
      { en: "Boost household incomes", xh: "Ukuphakamisa ingeniso yamakhaya" },
    ],
    impact: {
      en: "Local growers increase sales and adopt better growing practices.",
      xh: "Abalimi basekhaya bandisa intengiso kwaye basebenzise iindlela ezingcono.",
    },
  },
  {
    slug: "pig-fair",
    title: { en: "Farmers' Pig Fair", xh: "Umboniso Weehagu Wabalimi" },
    description: {
      en: "A livestock fair supporting pig farmers with trade, veterinary guidance, and breeding knowledge.",
      xh: "Umboniso wemfuyo oxhasa abafuyi beehagu ngorhwebo, ukhokelo lwempilo, nolwazi lokuzala.",
    },
    objectives: [
      { en: "Strengthen livestock livelihoods", xh: "Ukomeleza ukuziphilisa ngemfuyo" },
      { en: "Provide animal-health education", xh: "Ukubonelela ngemfundo yempilo yezilwanyana" },
      { en: "Create trade opportunities", xh: "Ukudala amathuba orhwebo" },
    ],
    impact: {
      en: "Farmers connect with buyers and improve herd health year on year.",
      xh: "Abalimi badibana nabathengi kwaye baphucula impilo yemfuyo unyaka nonyaka.",
    },
  },
  {
    slug: "heritage-events",
    title: { en: "Community Heritage Events", xh: "Iziganeko Zelifa Loluntu" },
    description: {
      en: "Seasonal gatherings marking heritage days, ceremonies, and important moments in community life.",
      xh: "Iindibano zamaxesha eziphawula iintsuku zelifa, imisitho, neminye imizuzu ebalulekileyo.",
    },
    objectives: [
      { en: "Mark cultural calendar days", xh: "Ukuphawula iintsuku zekhalenda yenkcubeko" },
      { en: "Bring generations together", xh: "Ukuhlanganisa izizukulwana" },
      { en: "Renew community spirit", xh: "Ukuvuselela umoya woluntu" },
    ],
    impact: {
      en: "Communities gather throughout the year to celebrate shared identity.",
      xh: "Uluntu luyahlangana unyaka wonke ukubhiyozela isazisi esabelwana ngaso.",
    },
  },
  {
    slug: "education-workshops",
    title: { en: "Cultural Education Workshops", xh: "Iindawo Zemfundo Yenkcubeko" },
    description: {
      en: "Hands-on workshops teaching language, history, crafts, and traditional knowledge to all ages.",
      xh: "Iindawo zokufunda ezifundisa ulwimi, imbali, ubugcisa, nolwazi lwemveli kuwo onke amaqela.",
    },
    objectives: [
      { en: "Teach isiXhosa and heritage", xh: "Ukufundisa isiXhosa nelifa" },
      { en: "Transfer traditional skills", xh: "Ukudlulisela izakhono zemveli" },
      { en: "Empower educators and youth", xh: "Ukuxhobisa abafundisi nolutsha" },
    ],
    impact: {
      en: "Learners gain pride in their roots and practical cultural skills.",
      xh: "Abafundi bazuza ukuzingca ngeengcambu zabo nezakhono zenkcubeko.",
    },
  },
]
