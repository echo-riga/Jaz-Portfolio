import family from '../../assets/family.jpg';
import health from '../../assets/health.jpg';
import education from '../../assets/education.jpg';

const productRoot = 'https://www.prulifeuk.com.ph/en/products/';
const assuranceSource = `${productRoot}investment/family-protection/prulink-assurance-account-plus/`;
const healthSource = `${productRoot}health/critical-illness-protection/pruhealth-prime/`;
const eliteSource = `${productRoot}investment/wealth-acculumation/prulink-elite-protector-series/`;

function eliteOption(years) {
  return {
    name: `PRULink Elite Protector (${years}-Year Plan)`,
    category: `${years}-year payment option`,
    image: education, alt: 'A person putting their plans on paper',
    description: `Life insurance with an investment component, with scheduled premiums paid over ${years} years. It combines protection for your family with funds that can rise or fall in value.`,
    features: [`${years}-year scheduled premium payment term`, 'Life insurance with investment-linked funds', 'Coverage depends on policy terms and sufficient fund value'],
    source: eliteSource,
  };
}

function assurancePackage(budget) {
  return {
    name: `PRULink Assurance Account Plus (₱${budget}/mo)`,
    category: 'Sample family protection package', sample: true,
    image: family, alt: 'Family walking together in a field',
    description: `A sample ₱${budget}-a-month budget for life insurance with an investment component. It can help protect your family if you pass away, with optional illness and accident coverage.`,
    features: ['Sample budget from the reference gallery, not a personal quote', 'Life insurance with investment-linked funds', 'Premiums and benefits require an individual assessment'],
    source: assuranceSource,
  };
}

function healthPackage(budget, tier = '') {
  return {
    name: `PRUHealth Prime${tier ? ` ${tier}` : ''} (₱${budget}/mo)`,
    category: 'Sample health protection package', sample: true,
    image: health, alt: 'Doctor speaking with a patient',
    description: `A sample ₱${budget}-a-month budget for cancer protection with hospital benefits and an investment component. Your actual coverage and payment depend on an individual assessment.`,
    features: ['Sample budget from the reference gallery, not a personal quote', 'Benefits for covered cancer and hospital stays', 'Investment values can rise or fall'],
    source: healthSource,
  };
}

// Matches the reference gallery's 17 entries: brochures, payment options, and sample packages.
export const plans = [
  {
    name: 'PRULifetime Income', category: 'Lifetime income and protection',
    image: family, alt: 'Family walking together in a field',
    description: 'Life insurance that also pays regular cash benefits from the sixth policy year, while you are alive. Pay premiums over five or ten years and keep protection up to age 100.',
    features: ['Guaranteed annual cash payouts from the end of policy year six', 'Life insurance coverage up to age 100', 'Five- or ten-year premium payment options'],
    source: `${productRoot}life-protection/whole-life-protection/prulifetime-income/`,
  },
  {
    name: 'PRULove for Life', category: 'Whole life protection',
    image: family, alt: 'Family walking together in a field',
    description: 'Life insurance that pays your family a benefit if you pass away, with coverage up to age 100. Choose to pay premiums over five, ten, fifteen, or twenty years.',
    features: ['Life insurance coverage up to age 100', 'Choice of limited premium payment terms', 'Optional extra protection benefits'],
    source: `${productRoot}life-protection/whole-life-protection/prulove-for-life/`,
  },
  {
    name: 'PRULife Your Term', category: 'Renewable term protection',
    image: family, alt: 'Family walking together in a field',
    description: 'Life insurance for one year at a time, with an option to renew. It pays a benefit to your family if you pass away during the covered period.',
    features: ['One-year life insurance coverage', 'Option to renew under the policy terms', 'Optional additional protection benefits'],
    source: `${productRoot}life-protection/term-protection/prulife-your-term/`,
  },
  {
    name: 'PRUSteady Income', category: 'Cash payouts and protection',
    image: education, alt: 'A person putting their plans on paper',
    description: 'A twenty-year insurance plan that pays annual cash benefits from year eleven, plus a maturity benefit at the end. It also provides life insurance for your family.',
    features: ['Twenty-year coverage period', 'Annual cash payouts from the end of year eleven', 'Maturity benefit at the end of the policy term'],
    source: `${productRoot}life-protection/endowment/prusteady-income/`,
  },
  {
    name: 'PRUCare Cancer Protect', category: 'Cancer protection',
    image: health, alt: 'Doctor speaking with a patient',
    description: 'Insurance focused on covered early, late-stage, and catastrophic cancer. It provides cash benefits to help with costs, with a ten-year term and an option to renew.',
    features: ['Benefits for covered stages of cancer', 'Ten-year renewable coverage', 'No-claim reward subject to policy conditions'],
    source: `${productRoot}health/critical-illness-protection/prucare-cancer-protect/`,
  },
  {
    name: 'PRUWealth 10 Flex Elite', category: 'Ten-year endowment plan',
    image: education, alt: 'A person putting their plans on paper',
    description: 'Pay premiums over two years for a ten-year insurance plan. It provides annual cash payouts from year three, a maturity benefit, and life protection during the policy term.',
    features: ['Two-year premium payment term', 'Annual cash payouts starting from the end of year three', 'Ten-year life protection and a maturity benefit'],
    source: `${productRoot}life-protection/endowment/pruwealth-10-flex-elite/`,
  },
  {
    name: 'PRUMillion Protect', category: 'Legacy planning',
    image: education, alt: 'A person putting their plans on paper',
    description: 'Life insurance with an investment component, paid over just two years. It provides long-term protection for your family, with accident and disability benefits.',
    features: ['Complete scheduled premium payments in two years', 'Life protection with investment-linked funds', 'Accident and disability benefits'],
    source: `${productRoot}investment/family-protection/prumillion-protect/`,
  },
  ...[5, 7, 10, 15].map(eliteOption),
  ...['2,500', '3,000', '4,000'].map(assurancePackage),
  healthPackage('1,400', 'Starter'),
  healthPackage('2,400'),
  healthPackage('4,700', 'Executive'),
];
