// Placeholder content from the Figma design. Replace with API data.
import dannyChavez from './assets/DannyChavez.png'
import darcyLangdon from './assets/DarcyLangdon.png'
import mikeHenry from './assets/MikeHenry.png'

export const colors = {
  blue: '#146dff',
  lightBlue: '#a9deff',
  orange: '#ff9332',
  lightOrange: '#ffa95b',
  green: '#31a150',
  red: '#e43f32',
}

export type LegendItem = { label: string; color: string; value?: string }

export const visitBreakdown = [
  { label: 'New', value: '13,000', color: colors.lightBlue },
  { label: 'Old', value: '12,000', color: colors.lightOrange },
  { label: 'Existing', value: '15,000', color: colors.blue },
  { label: 'Lost', value: '12,000', color: colors.red },
]

export const dealBreakdown = [
  { label: 'Proposal in Draft', value: '$2,133,542', color: colors.blue },
  { label: 'Contract Signed', value: '$1,634,011', color: colors.green },
  { label: 'Proposal in Review', value: '$1,034,011', color: colors.orange },
]

export const keyMetrics: { label: string; value: string; share?: string }[] = [
  { label: 'Total Visits', value: '50,000' },
  { label: 'Decision Maker Meetings', value: '1000', share: '25%' },
  { label: 'Proposals Sent', value: '2568', share: '20%' },
  { label: 'Proposals Won', value: '12,568', share: '20%' },
  { label: 'Proposals Lost', value: '37,568', share: '80%' },
  { label: 'Avg. Proposal Revenue', value: '$3,135' },
  { label: 'Contract Monthly Revenue', value: '$365', share: '8%' },
  { label: 'Avg. Contract Revenue', value: '$2,568' },
  { label: 'Visits per Proposal', value: '15' },
  { label: 'Visits per Contract', value: '26' },
  { label: 'Sales Person / Intern', value: '100' },
]

export const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

type Point = [x: number, y: number]
/** Vertices of assets/FunnelLines.svg, used to read values on hover. */
export const funnelSeries: { label: string; color: string; points: Point[] }[] = [
  { label: 'Visits', color: colors.blue, points: [[2, 127], [238, 58.5], [310.5, 58.5], [448.5, 19], [507, 19], [531, 11.2], [692.5, 11.2], [716.5, 19], [777.5, 1]] },
  { label: 'Proposal', color: colors.lightOrange, points: [[1, 116.3], [138, 116.3], [221, 92.5], [245.5, 92.5], [473, 27.1], [540.5, 27.1], [685.5, 67.8], [736.5, 67.8], [776.5, 56.7]] },
  { label: 'Contracts', color: colors.green, points: [[3, 105.8], [89, 105.8], [154.5, 86.6], [197, 86.6], [226, 77.6], [364.5, 77.6], [479.5, 45.7], [601.5, 45.7], [631, 54.1], [685.5, 54.1], [778.5, 27.1]] },
  { label: 'Lost', color: colors.red, points: [[3.5, 80.5], [73.5, 80.5], [185.5, 46.9], [320, 46.9], [474, 92.2], [595, 92.2], [629.5, 102.6], [715.5, 102.6], [778.5, 85.2]] },
]

export const individuals = [
  { name: 'Abbie D.', revenue: '$32,534', medal: '🥇', lost: 118, contracts: 118, proposals: 118, visits: 667 },
  { name: 'Areli H.', revenue: '$32,534', medal: '🥈', lost: 93, contracts: 93, proposals: 93, visits: 667 },
  { name: 'Ashton T.', revenue: '$32,534', medal: '🥉', lost: 138, contracts: 138, proposals: 138, visits: 667 },
  { name: 'Ben H.', revenue: '$32,534', lost: 93, contracts: 93, proposals: 93, visits: 667 },
  { name: 'Catherine H.', revenue: '$32,534', lost: 150, contracts: 150, proposals: 150, visits: 667 },
]

export type Proposal = { location: string; date: string; amount: string; terms: string }
const proposal = (location: string, amount: string): Proposal => ({
  location, amount, date: '01/23/24', terms: 'Monthly',
})
export const proposalsWon = [
  proposal('Kingston Cove', '$609.00'),
  proposal('Danish Village', '$265.00'),
  proposal('Stratford East', '$487.00'),
  proposal('Stratford West', '$487.00'),
  proposal('Pine Creek Apartments', '$403.00'),
]
export const proposalsLost = [
  proposal('Bradley Fair Shopping Center', '$609.00'),
  proposal('Bradley Fair Shopping Center', '$265.00'),
  proposal('Opportunity Drive Shelter', '$487.00'),
  proposal('Wichita OPCO LLC', '$487.00'),
  proposal('GracePoint Church', '$403.00'),
]

export type Option = { label: string; avatar?: string }
export const states: Option[] = [
  { label: 'Alaska - AK' }, { label: 'Arizona - AZ' }, { label: 'Arkansas - AR' },
]
export const members: Option[] = [
  { label: 'Mike Henry', avatar: mikeHenry },
  { label: 'Danny Chavez', avatar: dannyChavez },
  { label: 'Darcy Langdon', avatar: darcyLangdon },
]
export const countries = [
  'United States', 'Austria', 'Germany', 'Netherlands', 'Denmark', 'Estonia',
  '#505 - Helena, MT', '#611 - Dover, DE', '#308 - Salem, OR',
  '#110 - Annapolis, MD', '#211 - Dover, NH', '#411 - Harrisburg, PA',
]
