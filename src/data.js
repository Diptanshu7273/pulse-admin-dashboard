// Mock data, generated deterministically so the dashboard looks the same on every load.

function seeded(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

const rand = seeded(42)
const pick = (arr) => arr[Math.floor(rand() * arr.length)]

export const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export const revenueByMonth = months.map((m, i) => ({
  label: m,
  revenue: Math.round(42000 + i * 3800 + rand() * 9000),
  expenses: Math.round(28000 + i * 1600 + rand() * 6000),
}))

export const trafficByDay = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => ({
  label: d,
  value: Math.round(1800 + rand() * 2600),
}))

export const salesByChannel = [
  { label: 'Direct', value: 38, color: 'var(--c1)' },
  { label: 'Organic', value: 27, color: 'var(--c2)' },
  { label: 'Social', value: 21, color: 'var(--c3)' },
  { label: 'Referral', value: 14, color: 'var(--c4)' },
]

const firstNames = ['Aarav', 'Diya', 'Kabir', 'Meera', 'Rohan', 'Ananya', 'Vihaan', 'Isha', 'Arjun', 'Sara', 'Liam', 'Emma', 'Noah', 'Olivia', 'Zara', 'Leo']
const lastNames = ['Sharma', 'Patel', 'Mehta', 'Iyer', 'Kapoor', 'Singh', 'Rao', 'Nair', 'Smith', 'Garcia', 'Khan', 'Brown']
const products = ['Pro Plan', 'Starter Plan', 'Team Plan', 'Analytics Add-on', 'Storage 1TB', 'Support Pack']
const prices = { 'Pro Plan': 49, 'Starter Plan': 19, 'Team Plan': 129, 'Analytics Add-on': 29, 'Storage 1TB': 12, 'Support Pack': 89 }
const statuses = ['Paid', 'Paid', 'Paid', 'Pending', 'Refunded', 'Failed']
const cities = ['Mumbai', 'Pune', 'Bengaluru', 'Delhi', 'London', 'New York', 'Berlin', 'Dubai', 'Singapore', 'Toronto']

export const customers = Array.from({ length: 24 }, (_, i) => {
  const first = pick(firstNames)
  const last = pick(lastNames)
  return {
    id: i + 1,
    name: `${first} ${last}`,
    email: `${first}.${last}${i}@example.com`.toLowerCase(),
    city: pick(cities),
    orders: 1 + Math.floor(rand() * 30),
    spent: Math.round(80 + rand() * 4200),
    active: rand() > 0.25,
  }
})

export const orders = Array.from({ length: 57 }, (_, i) => {
  const product = pick(products)
  const qty = 1 + Math.floor(rand() * 4)
  const d = new Date(2026, 11, 11 - Math.floor(rand() * 60))
  return {
    id: `#${(10457 - i).toString()}`,
    customer: pick(customers).name,
    product,
    amount: prices[product] * qty,
    status: pick(statuses),
    date: d.toISOString().slice(0, 10),
  }
})

export const activity = [
  { who: 'Meera Iyer', what: 'upgraded to Team Plan', when: '2 min ago' },
  { who: 'System', what: 'nightly backup completed', when: '18 min ago' },
  { who: 'Rohan Kapoor', what: 'requested a refund for #10431', when: '1 h ago' },
  { who: 'Ananya Rao', what: 'joined the workspace', when: '3 h ago' },
  { who: 'Liam Smith', what: 'paid invoice #10422', when: 'Yesterday' },
]
