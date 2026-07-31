import { LOCATIONS, type Location } from "@/types/article";
import { normalizeSlug } from "@/lib/utils";

interface LocationMeta {
  slug: Location;
  label: string;
  description: string;
}

const LOCATION_META: Record<Location, LocationMeta> = {
  louisville: {
    slug: "louisville",
    label: "Louisville",
    description: "Neighborhood development, local government, and community life across Kentucky's largest city.",
  },
  lexington: {
    slug: "lexington",
    label: "Lexington",
    description: "Growth, land use, and culture in the heart of the Bluegrass.",
  },
  frankfort: {
    slug: "frankfort",
    label: "Frankfort",
    description: "State government, policy, and community reporting from Kentucky's capital.",
  },
  "bowling-green": {
    slug: "bowling-green",
    label: "Bowling Green",
    description: "Local news from one of Kentucky's fastest-growing southern-central communities.",
  },
  owensboro: {
    slug: "owensboro",
    label: "Owensboro",
    description: "Riverfront development, industry, and daily life in Western Kentucky's anchor city.",
  },
  covington: {
    slug: "covington",
    label: "Covington",
    description: "Urban revitalization and cross-river life in Northern Kentucky.",
  },
  "northern-kentucky": {
    slug: "northern-kentucky",
    label: "Northern Kentucky",
    description: "Coverage of the river cities and suburbs across the Cincinnati metro's Kentucky side.",
  },
  "central-kentucky": {
    slug: "central-kentucky",
    label: "Central Kentucky",
    description: "News from the counties and small towns anchoring the state's geographic center.",
  },
  "western-kentucky": {
    slug: "western-kentucky",
    label: "Western Kentucky",
    description: "Agriculture, industry, and community reporting from the Purchase and Pennyrile regions.",
  },
  "eastern-kentucky": {
    slug: "eastern-kentucky",
    label: "Eastern Kentucky",
    description: "Stories from the foothills, coalfields, and communities of Eastern Kentucky.",
  },
  "appalachian-kentucky": {
    slug: "appalachian-kentucky",
    label: "Appalachian Kentucky",
    description: "Reporting from the mountain counties on economic transition, culture, and community resilience.",
  },
  "bluegrass-region": {
    slug: "bluegrass-region",
    label: "Bluegrass Region",
    description: "Horse farms, land preservation, and rural development across the Bluegrass.",
  },
  "rural-kentucky": {
    slug: "rural-kentucky",
    label: "Rural Kentucky",
    description: "Stories from Kentucky's small towns and rural counties statewide.",
  },
};

export function getAllLocations(): LocationMeta[] {
  return LOCATIONS.map((slug) => LOCATION_META[slug]);
}

export function isLocation(value: unknown): value is Location {
  return typeof value === "string" && (LOCATIONS as readonly string[]).includes(value);
}

export function normalizeLocationSlug(value: unknown): Location | null {
  const normalized = normalizeSlug(value);
  return isLocation(normalized) ? normalized : null;
}

export function getLocationMeta(slug: unknown): LocationMeta | null {
  const location = normalizeLocationSlug(slug);
  return location ? LOCATION_META[location] : null;
}
