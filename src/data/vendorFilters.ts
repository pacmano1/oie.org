import { vendors, type Vendor, type VendorService } from './vendors';

/**
 * Filter values for /commercial-support/. Each card carries these as data
 * attributes, and the filter's checkboxes and dropdown and the page address
 * use the same values, for example /commercial-support/?service=migration.
 * /support/ takes its service names from here too.
 */
export const slug = (s: string): string =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

/** The short service names, in the order /support/ shows them. */
export const serviceOptions: { value: string; label: string; service: VendorService }[] = [
  { value: 'managed-support', label: 'Managed support', service: 'Managed Support' },
  { value: 'hosting', label: 'Hosting', service: 'Cloud Hosting' },
  { value: 'migration', label: 'Migration', service: 'Migration from Other Engines' },
  { value: 'interface-work', label: 'Interface work', service: 'Integration & Interface Services' },
  { value: 'custom-development', label: 'Custom development', service: 'Custom Development' },
  { value: 'training', label: 'Training', service: 'Training' },
];

// `astro build` does not type-check, so a service added to VendorService but
// not to serviceOptions would drop out of the filter and /support/ unnoticed.
const unmapped = vendors.flatMap((v) =>
  v.services.filter((s) => !serviceOptions.some((o) => o.service === s)).map((s) => `${v.name}: ${s}`),
);
if (unmapped.length) throw new Error(`vendorFilters.ts: no serviceOptions entry for ${unmapped.join('; ')}`);

export const serviceLabel = (s: VendorService): string =>
  serviceOptions.find((o) => o.service === s)?.label ?? s;

export const vendorLanguages = (v: Vendor): string[] => v.languages.split(',').map((l) => l.trim());

/** The data attributes one vendor card carries. */
export function filterAttributes(v: Vendor): Record<string, string> {
  return {
    'data-vendor-card': '',
    'data-service': serviceOptions.filter((o) => v.services.includes(o.service)).map((o) => o.value).join(' '),
    'data-language': vendorLanguages(v).map(slug).join(' '),
    'data-hq': slug(v.country),
  };
}
