export interface Product {
  id: number
  name: string
  image: string
  description: string
  shortDescription: string
  price: number
  features: string[]
  category: string
}

const products: Array<Product> = [
  {
    id: 1,
    name: 'Investor Acquisition',
    image: '/placeholder.png',
    category: 'Growth',
    shortDescription:
      'Connect your project with verified, high-intent crypto investors actively looking for opportunities in your sector.',
    description:
      'Our investor acquisition service cuts through the noise of the crypto space to put your project in front of wallets that matter. We identify and engage accredited investors, crypto funds, and active on-chain participants whose portfolio history aligns with your token thesis. Every lead is manually vetted — no bots, no fake wallets, no recycled lists. You get real conversations with real capital.',
    price: 2500,
    features: [
      'Curated investor outreach list (500+ verified contacts)',
      'Personalized pitch deck review & optimization',
      'Warm intro campaigns via Telegram & email',
      'Weekly pipeline report with engagement metrics',
      'Dedicated account manager',
    ],
  },
  {
    id: 2,
    name: 'Community Builder',
    image: '/placeholder.png',
    category: 'Community',
    shortDescription:
      'Build a thriving, engaged community of real holders, advocates, and power users who actually believe in your project.',
    description:
      'Hype fades. Communities endure. We grow your Telegram, Discord, and X (Twitter) presence with genuine members who interact, hold, and evangelize. Our approach combines targeted content campaigns, ambassador programs, and strategic partnerships to attract your ideal audience organically. We track retention and engagement — not just follower counts — because active communities are what drive long-term token value.',
    price: 1800,
    features: [
      'Organic community growth strategy',
      'Ambassador & KOL partnership sourcing',
      'Content calendar & moderation support',
      'Anti-bot monitoring & member quality audits',
      'Monthly health report (engagement, retention, sentiment)',
    ],
  },
  {
    id: 3,
    name: 'Buyer Activation',
    image: '/placeholder.png',
    category: 'Trading',
    shortDescription:
      'Drive authentic buying pressure through targeted retail campaigns that reach real traders and DeFi users.',
    description:
      'Getting listed is only the beginning. Our buyer activation campaigns target active DeFi participants, yield farmers, and retail traders through paid placements, newsletter features, and community partnerships — all on platforms where real crypto users spend their time. We coordinate listing announcements, trading competitions, and incentive structures to generate sustainable volume without artificial inflation.',
    price: 3200,
    features: [
      'Retail-targeted ad campaigns (crypto-native channels)',
      'DEX/CEX listing announcement coordination',
      'Trading competition design & management',
      'Influencer marketing with transparent disclosures',
      'Volume analytics & conversion tracking',
    ],
  },
  {
    id: 4,
    name: 'Full Growth Suite',
    image: '/placeholder.png',
    category: 'Bundle',
    shortDescription:
      'The complete package — investor outreach, community building, and buyer activation working together for maximum impact.',
    description:
      'The Full Growth Suite combines all three of our core services into a unified, coordinated growth campaign. When investor acquisition, community building, and buyer activation work in sync, the results compound. Investors see an active community. Buyers see investor confidence. Communities grow because there is real product traction to rally around. This is the full-stack approach serious projects need to break through in a crowded market.',
    price: 6500,
    features: [
      'Everything in Investor Acquisition',
      'Everything in Community Builder',
      'Everything in Buyer Activation',
      'Dedicated senior growth strategist',
      'Bi-weekly strategy calls',
      'Priority support & faster turnaround',
      '20% savings vs. individual packages',
    ],
  },
]

export default products
