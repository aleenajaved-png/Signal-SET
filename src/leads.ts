import lotData from './lots.json'

export type LeadType = 'new' | 'old' | 'existing' | 'lost'
export type Lead = {
  name: string
  address: string
  zip: string
  stage: string
  type: LeadType
  deals: number
  companies: string[]
  lat: number
  lng: number
}
type LatLng = [number, number]
export type Lot = {
  id: string
  outline: LatLng[][]
  zips: { zip: string; label: LatLng; rings: LatLng[][] }[]
}

/**
 * Zip shapes are US Census ZCTA boundaries. Which zips belong to which lot is
 * an assumption: replace it with the real lot definitions when available.
 */
export const lots = lotData as unknown as Lot[]

export const lotOfZip = (zip: string) => lots.find((l) => l.zips.some((z) => z.zip === zip))?.id

function inRing(lat: number, lng: number, ring: LatLng[]) {
  let inside = false
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [aLat, aLng] = ring[i]
    const [bLat, bLng] = ring[j]
    if (aLat > lat !== bLat > lat && lng < ((bLng - aLng) * (lat - aLat)) / (bLat - aLat) + aLng) inside = !inside
  }
  return inside
}

export const zipAt = (lat: number, lng: number) =>
  lots.flatMap((l) => l.zips).find((z) => z.rings.some((r) => inRing(lat, lng, r)))?.zip

/** A sample of properties from Signal UAT, positioned by street address. */
export const leads: Lead[] = [
  {"name": "Walmart", "address": "13105 Birch Drive, Omaha, NE 68164", "zip": "68164", "stage": "Lost Customer", "type": "old", "deals": 1, "companies": ["Walmart Inc.", "Midwest Retail Group"], "lat": 41.29181, "lng": -96.11821},
  {"name": "S-P 7446", "address": "5900 North 108th Street, Omaha, NE 68164", "zip": "68164", "stage": "Lost Customer", "type": "old", "deals": 1, "companies": ["Northridge Properties"], "lat": 41.31255, "lng": -96.0815},
  {"name": "S-P 9811", "address": "5500 North 108th Street, Omaha, NE 68164", "zip": "68164", "stage": "Needs Assessment", "type": "new", "deals": 6, "companies": ["Heartland Facilities", "Summit Commercial"], "lat": 41.30954, "lng": -96.08149},
  {"name": "S-P 2011", "address": "2100 North 108th Street, Omaha, NE 68164", "zip": "68164", "stage": "Approved", "type": "new", "deals": 0, "companies": ["Westside Holdings"], "lat": 41.27858, "lng": -96.08141},
  {"name": "Abacus - Omaha", "address": "9324 Pratt Circle, Omaha, NE 68134", "zip": "68134", "stage": "Lost Customer", "type": "old", "deals": 1, "companies": ["Abacus Services", "Omaha Logistics"], "lat": 41.29204, "lng": -96.0576},
  {"name": "S-P 3185", "address": "4600 North 90th Street, Omaha, NE 68134", "zip": "68134", "stage": "Lost Customer", "type": "old", "deals": 44, "companies": ["Prairie Realty", "Keystone Management", "Crestview LLC"], "lat": 41.30012, "lng": -96.05269},
  {"name": "S-P 7473", "address": "5400 North 90th Street, Omaha, NE 68134", "zip": "68134", "stage": "Needs Assessment", "type": "new", "deals": 1, "companies": ["Benson Commercial"], "lat": 41.30764, "lng": -96.05269},
  {"name": "S-P 4366", "address": "4400 North 72nd Street, Omaha, NE 68134", "zip": "68134", "stage": "Needs Assessment", "type": "new", "deals": 1, "companies": ["72nd Street Plaza"], "lat": 41.29963, "lng": -96.02394},
  {"name": "Auto renewal", "address": "8533 Izard Street, Omaha, NE 68114", "zip": "68114", "stage": "Current Customer", "type": "existing", "deals": 10, "companies": ["Izard Office Park", "Midtown Partners"], "lat": 41.26869, "lng": -96.04499},
  {"name": "S-P 7880", "address": "7700 Dodge Street, Omaha, NE 68114", "zip": "68114", "stage": "Lost Customer", "type": "old", "deals": 1, "companies": ["Dodge Corridor Group"], "lat": 41.25973, "lng": -96.03364},
  {"name": "S-P 2528", "address": "1800 North 72nd Street, Omaha, NE 68114", "zip": "68114", "stage": "Approved", "type": "new", "deals": 0, "companies": ["Crossroads Management"], "lat": 41.27568, "lng": -96.02394},
  {"name": "Happy Hollow Club", "address": "1701 South 105th Street, Omaha, NE 68124", "zip": "68124", "stage": "Qualified", "type": "old", "deals": 165, "companies": ["Happy Hollow Club", "Regency Hospitality", "Omaha Country Estates"], "lat": 41.24273, "lng": -96.07654},
  {"name": "Plumbing Today Omaha", "address": "8426 Cedar Street, Omaha, NE 68124", "zip": "68124", "stage": "Current Customer", "type": "existing", "deals": 22, "companies": ["Plumbing Today", "Cedar Industrial"], "lat": 41.24111, "lng": -96.04358},
  {"name": "Limetree Head", "address": "3939 South 84th Street, Omaha, NE 68124", "zip": "68124", "stage": "Needs Assessment", "type": "new", "deals": 1, "companies": ["Limetree Properties"], "lat": 41.22165, "lng": -96.04305},
  {"name": "Description check", "address": "10828 John Galt Boulevard, Omaha, NE 68137", "zip": "68137", "stage": "Needs Assessment", "type": "new", "deals": 1, "companies": ["Millard Industrial", "Galt Logistics"], "lat": 41.21017, "lng": -96.08201},
  {"name": "Automation Military B", "address": "1601 Douglas Street, Omaha, NE 68102", "zip": "68102", "stage": "Current Customer", "type": "existing", "deals": 1, "companies": ["Douglas Tower Group"], "lat": 41.2586, "lng": -95.93728},
  {"name": "M-RegressionPhase-4", "address": "405 South 15th Street, Omaha, NE 68102", "zip": "68102", "stage": "Current Customer", "type": "existing", "deals": 16, "companies": ["Downtown Core LLC", "Riverfront Properties"], "lat": 41.25645, "lng": -95.93579},
  {"name": "Abdullah UAT Property", "address": "1111 Douglas Street, Omaha, NE 68102", "zip": "68102", "stage": "Current Customer", "type": "old", "deals": 6, "companies": ["Old Market Realty"], "lat": 41.25857, "lng": -95.93203},
  {"name": "S-P 4743", "address": "2200 Howard Street, Omaha, NE 68102", "zip": "68102", "stage": "Needs Assessment", "type": "new", "deals": 0, "companies": ["Howard Street Lofts"], "lat": 41.25554, "lng": -95.94483},
  {"name": "S-P 9145", "address": "3000 Farnam Street, Omaha, NE 68131", "zip": "68131", "stage": "Lost Customer", "type": "old", "deals": 2, "companies": ["Midtown Crossing", "Farnam Partners"], "lat": 41.25775, "lng": -95.95672},
  {"name": "Demo flow part 2", "address": "2557 Nicholas Court, Omaha, NE 68131", "zip": "68131", "stage": "Lost Customer", "type": "old", "deals": 7, "companies": ["Nicholas Court LLC"], "lat": 41.2694, "lng": -95.95115},
  {"name": "S-P 9144", "address": "3700 Dodge Street, Omaha, NE 68131", "zip": "68131", "stage": "Needs Assessment", "type": "new", "deals": 1, "companies": ["Blackstone District"], "lat": 41.25969, "lng": -95.9677},
  {"name": "TK-Property-12", "address": "3818 Pacific Street, Omaha, NE 68105", "zip": "68105", "stage": "Current Customer", "type": "existing", "deals": 22, "companies": ["Pacific Health Systems", "MedCenter Group"], "lat": 41.24883, "lng": -95.96936},
  {"name": "Smoke property-1234", "address": "3517 Walnut Street, Omaha, NE 68105", "zip": "68105", "stage": "Nurture", "type": "existing", "deals": 18, "companies": ["Walnut Creek Properties", "Field Club Estates"], "lat": 41.24238, "lng": -95.96423},
  {"name": "VA Dental Clinic", "address": "4101 Woolworth Avenue, Omaha, NE 68105", "zip": "68105", "stage": "Lost Customer", "type": "old", "deals": 1, "companies": ["VA Medical Center"], "lat": 41.24509, "lng": -95.97478},
  {"name": "Green Apple Farm", "address": "5612 Jones Street, Omaha, NE 68106", "zip": "68106", "stage": "Lost Proposal", "type": "lost", "deals": 3, "companies": ["Green Apple Foods", "Aksarben Retail"], "lat": 41.25319, "lng": -95.99973},
  {"name": "Contact UAT Smoke", "address": "5248 Spring Street, Omaha, NE 68106", "zip": "68106", "stage": "Lost Customer", "type": "old", "deals": 2, "companies": ["Spring Street Commercial"], "lat": 41.23068, "lng": -95.9957},
  {"name": "Re-verification of Fuel surcharge", "address": "4967 Underwood Avenue, Omaha, NE 68132", "zip": "68132", "stage": "Current Customer", "type": "old", "deals": 5, "companies": ["Dundee Merchants", "Underwood Group"], "lat": 41.26501, "lng": -95.98947},
  {"name": "Property Zone Auto Assign", "address": "2206 South 20th Street, Omaha, NE 68108", "zip": "68108", "stage": "Lost Customer", "type": "old", "deals": 1, "companies": ["Southside Logistics"], "lat": 41.23937, "lng": -95.94232},
  {"name": "Tk-regression-1", "address": "2502 South 6th Street, Omaha, NE 68108", "zip": "68108", "stage": "Current Customer", "type": "old", "deals": 8, "companies": ["Little Italy Partners", "6th Street Warehousing"], "lat": 41.23626, "lng": -95.92428},
  {"name": "Okok", "address": "3701 South 10th Street, Omaha, NE 68107", "zip": "68107", "stage": "Needs Assessment", "type": "new", "deals": 2, "companies": ["10th Street Commercial"], "lat": 41.22533, "lng": -95.92965},
  {"name": "Property 3", "address": "5420 South 37th Street, Omaha, NE 68107", "zip": "68107", "stage": "Needs Assessment", "type": "new", "deals": 1, "companies": ["South Omaha Industrial"], "lat": 41.20341, "lng": -95.96966},
  {"name": "S-P 1525", "address": "5900 North 42nd Street, Omaha, NE 68111", "zip": "68111", "stage": "Lost Customer", "type": "old", "deals": 2, "companies": ["Florence Properties"], "lat": 41.3122, "lng": -95.97585},
  {"name": "S-P 2600", "address": "3800 North 42nd Street, Omaha, NE 68111", "zip": "68111", "stage": "Needs Assessment", "type": "new", "deals": 1, "companies": ["North 42nd Holdings"], "lat": 41.29322, "lng": -95.97586},
  {"name": "Tesr", "address": "5340 Lake Street, Omaha, NE 68104", "zip": "68104", "stage": "Lost Customer", "type": "old", "deals": 7, "companies": ["Lake Street Plaza", "Benson Retail"], "lat": 41.28146, "lng": -95.99668},
  {"name": "UAT Contact Bilateral property 1", "address": "5414 L Frontage Road, Omaha, NE 68117", "zip": "68117", "stage": "Approved", "type": "new", "deals": 0, "companies": ["Bilateral Logistics"], "lat": 41.21264, "lng": -95.99724},
]
