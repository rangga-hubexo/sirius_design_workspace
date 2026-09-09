/* Data helpers ported from the frontend so the cards render the same strings
   the product does: get-company-labels.ts, use-currency-formatter.tsx,
   use-project-card-fields.ts, format-date.ts, deadline.tsx. English copy is
   the en locale verbatim. */

export const STRINGS = {
  notSet: 'Not set',
  notAssigned: 'Not assigned',
  addressNotSet: 'Address not set',
  noPreferredRoles: 'No preferred roles',
  noContacts: 'No contacts assigned',
  noRole: 'No role assigned',
  revenue: 'Turnover',
  employees: 'Employees',
  listActions: 'List actions',
  showAllContacts: 'Show all contacts',
  assignedRoles: (roles) => `Assigned roles: ${roles}`,
  copyEmail: 'Copy email',
  copyPhone: 'Copy phone number',
  copied: 'Copied to clipboard',
  contact: 'Contact person',
  noContact: 'No contact set',
  deadline: 'Deadline',
  noDateSet: 'Date not set',
  passed: 'Passed',
  tomorrow: 'Tomorrow',
  receivedBids: 'Received bids',
  invited: 'Invited',
  tenderForProject: (name) => `Tender for ${name}`,
  connectedTenders: 'Tenders for the project',
  newMatch: 'New',
  markAsSeen: 'Mark as seen',
  save: 'Save',
  unsave: 'Unsave',
  noItemsFound: 'No items found.',
  header: { name: 'Project name', client: 'Client', budget: 'Budget', startDate: 'Start date', involvedCompanies: 'Involved companies' },
  tender: { DRAFT: 'Draft', SUBMITTED: 'Submitted', ACCEPTED: 'Awarded & accepted', AWARDED: 'Awarded', DECLINED_BY_OWNER: 'Declined', DECLINED_BY_TENDERER: 'Declined' },
};

const uniqBy = (arr, key) => { const seen = new Set(); return arr.filter((x) => { const k = key(x); if (seen.has(k)) return false; seen.add(k); return true; }); };

export function getProjectRoleLabels(workplaces = []) {
  const roles = workplaces.flatMap((w) => (w.preferredProjectRoles || []).map(({ name, id }) => ({ label: name, key: id })));
  return uniqBy(roles, (r) => r.key).sort((a, b) => a.label.localeCompare(b.label));
}

export function getAddressLabels(workplaces = []) {
  const labels = workplaces.flatMap((w) => (w.addresses || []).map(({ addressData, country }) => [addressData && addressData.adminLevel2, country && country.name].filter(Boolean).join(', ') || null)).filter(Boolean);
  return Array.from(new Set(labels)).map((label) => ({ label, key: label }));
}

const COUNTRY_CURRENCY = { SE: 'SEK', NO: 'NOK', DK: 'DKK', FI: 'EUR' };

/* Abbreviated form only — the cards never show a full currency string. */
export function formatCurrency({ value, currency, countryCode, maximumFractionDigits = 1, locale = 'en-GB' }) {
  const resolved = currency || (countryCode && COUNTRY_CURRENCY[countryCode]) || 'SEK';
  const formatted = new Intl.NumberFormat(locale, { style: 'decimal', notation: 'compact', compactDisplay: 'short', maximumFractionDigits }).format(value);
  return `${resolved} ${formatted.replace('K', 'k').replace('B', 'bn')}`;
}

export function formatRevenue(segmentation) {
  const { revenue, revenueCurrency } = segmentation || {};
  return revenue && revenueCurrency ? formatCurrency({ value: revenue, currency: revenueCurrency }) : STRINGS.notSet;
}

export function formatEmployees(segmentation) {
  return (segmentation && segmentation.employeeCountCategory) || STRINGS.notSet;
}

const year = (iso) => (iso ? String(new Date(iso).getFullYear()) : null);

export function projectCardFields(project) {
  const startYear = year(project.constructionStart);
  const endYear = year(project.constructionEnd);
  const dateRange = startYear && endYear ? `${startYear} - ${endYear}` : STRINGS.notSet;
  const location = project.city ? `${project.city}${project.countryCode ? `, ${project.countryCode}` : ''}` : STRINGS.notSet;
  const first = project.buildingUses && project.buildingUses[0];
  const categoryGroupCode = (first && first.parent && first.parent.code) || undefined;
  return { dateRange, location, categoryGroupCode };
}

export function formatMonthYear(iso, locale = 'en-GB') {
  if (!iso) return null;
  return new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(new Date(iso));
}

const pad = (n) => String(n).padStart(2, '0');
export function formatDeadline(iso, now = new Date()) {
  if (!iso) return STRINGS.noDateSet;
  const d = new Date(iso);
  if (d.getTime() < now.getTime()) return STRINGS.passed;
  const t = new Date(now); t.setDate(t.getDate() + 1);
  if (d.getFullYear() === t.getFullYear() && d.getMonth() === t.getMonth() && d.getDate() === t.getDate()) return STRINGS.tomorrow;
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/* Accepts the GraphQL enum value ('DECLINED_BY_OWNER') or its TS member name
   ('DeclinedByOwner') and returns the enum value. */
export function normalizeState(state) {
  return String(state || '').replace(/([a-z])([A-Z])/g, '$1_$2').toUpperCase();
}

export function formatPhoneNumber(phone) {
  const raw = String(phone || '').trim();
  if (!raw) return null;
  const forCalling = raw.replace(/[^0-9+]/g, '');
  return forCalling ? { forDisplay: raw, forCalling } : null;
}

export function hasDisplayableContactInfo(contact) {
  const fullName = [contact.firstName, contact.lastName].filter(Boolean).join(' ');
  const phone = contact.phone ? formatPhoneNumber(contact.phone) : null;
  return Boolean(fullName) && Boolean((phone && phone.forDisplay) || contact.email);
}
