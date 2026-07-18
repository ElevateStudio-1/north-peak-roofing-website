/**
 * Verified Unsplash roofing photography.
 * Every URL was visually confirmed to show roofs, roofers, or roof materials —
 * not interiors, framing, window cleaning, or generic construction.
 */
const params = (w: number) => `auto=format&fit=crop&w=${w}&q=80`;

export const ROOF_IMAGES = {
  /** Premium residential roof with roofers installing / inspecting shingles */
  hero: `https://images.unsplash.com/photo-1635424709845-3a85ad5e1f5e?${params(2400)}`,

  /** Roofer sealing / inspecting asphalt shingles with safety harness */
  whyUs: `https://images.unsplash.com/photo-1635424824849-1b09bdcc55b1?${params(1200)}`,

  gallery: {
    /** Before: old asphalt shingles being torn off during replacement */
    cherryBefore: `https://images.unsplash.com/photo-1633759593085-1eaeb724fc88?${params(1200)}`,
    /** After: new architectural asphalt shingles (crew finishing install) */
    cherryAfter: `https://images.unsplash.com/photo-1635424709961-f3a150459ad4?${params(1200)}`,

    /** Before: aged / oxidized metal roof panels */
    boulderBefore: `https://images.unsplash.com/photo-1484265500982-34aebf76c655?${params(1200)}`,
    /** After: premium standing-seam metal roof */
    boulderAfter: `https://images.unsplash.com/photo-1602193458517-db6caca8f1fe?${params(1200)}`,

    /** Before: moss-covered, weathered tile roof */
    washBefore: `https://images.unsplash.com/photo-1678020706579-de8ce9e33ca8?${params(1200)}`,
    /** After: clean luxury terracotta tile roof */
    washAfter: `https://images.unsplash.com/photo-1605450099279-533bd3ce379a?${params(1200)}`,

    /** Before: weathered flat / low-slope commercial membrane */
    highlandsBefore: `https://images.unsplash.com/photo-1640476750068-72c645e653cd?${params(1200)}`,
    /** After: commercial flat roof with professional edge detailing */
    highlandsAfter: `https://images.unsplash.com/photo-1606947707553-679986145133?${params(1200)}`,
  },

  /** Service-matched photography (available for cards / future use) */
  services: {
    /** Roofer finishing work on a new architectural asphalt shingle roof */
    replacement: `https://images.unsplash.com/photo-1635424825057-7fb6dcd651ef?${params(900)}`,
    /** Standing seam metal roof */
    metal: `https://images.unsplash.com/photo-1628002881911-8bcdfbdf320e?${params(900)}`,
    /** Damaged clay tile roof needing restoration */
    storm: `https://images.unsplash.com/photo-1669215526577-c25a8f063677?${params(900)}`,
    /** Commercial / industrial metal roofing panels */
    commercial: `https://images.unsplash.com/photo-1602064828974-fcac67d33f4e?${params(900)}`,
    /** Crew inspecting and measuring on a steep shingle roof */
    inspection: `https://images.unsplash.com/photo-1635424709870-cdc6e64f0e20?${params(900)}`,
    /** Close-up metal roof fastening craftsmanship */
    gutters: `https://images.unsplash.com/photo-1780445392484-5fb7d5610708?${params(900)}`,
  },

  /** Dedicated Services page photography */
  servicesPage: {
    /** Bright premium residential roof with roofers installing shingles */
    hero: `https://images.unsplash.com/photo-1635424709845-3a85ad5e1f5e?${params(2400)}`,
    systems: {
      asphalt: `https://images.unsplash.com/photo-1635424825057-7fb6dcd651ef?${params(1200)}`,
      metal: `https://images.unsplash.com/photo-1602193458517-db6caca8f1fe?${params(1200)}`,
      epdm: `https://images.unsplash.com/photo-1640476750068-72c645e653cd?${params(1200)}`,
      tpo: `https://images.unsplash.com/photo-1606947707553-679986145133?${params(1200)}`,
      bitumen: `https://images.unsplash.com/photo-1602064828974-fcac67d33f4e?${params(1200)}`,
      tile: `https://images.unsplash.com/photo-1605450099279-533bd3ce379a?${params(1200)}`,
    },
    offerings: {
      replacement: `https://images.unsplash.com/photo-1635424709961-f3a150459ad4?${params(1200)}`,
      repair: `https://images.unsplash.com/photo-1635424824849-1b09bdcc55b1?${params(1200)}`,
      metal: `https://images.unsplash.com/photo-1602193458517-db6caca8f1fe?${params(1200)}`,
      asphalt: `https://images.unsplash.com/photo-1635424825057-7fb6dcd651ef?${params(1200)}`,
      flat: `https://images.unsplash.com/photo-1606947707553-679986145133?${params(1200)}`,
      commercial: `https://images.unsplash.com/photo-1602064828974-fcac67d33f4e?${params(1200)}`,
      inspection: `https://images.unsplash.com/photo-1635424709870-cdc6e64f0e20?${params(1200)}`,
      storm: `https://images.unsplash.com/photo-1669215526577-c25a8f063677?${params(1200)}`,
      emergency: `https://images.unsplash.com/photo-1633759593085-1eaeb724fc88?${params(1200)}`,
      gutters: `https://images.unsplash.com/photo-1780445392484-5fb7d5610708?${params(1200)}`,
    },
    projects: {
      cherryHills: `https://images.unsplash.com/photo-1635424709961-f3a150459ad4?${params(1200)}`,
      boulder: `https://images.unsplash.com/photo-1628002881911-8bcdfbdf320e?${params(1200)}`,
      washPark: `https://images.unsplash.com/photo-1605450099279-533bd3ce379a?${params(1200)}`,
    },
  },
} as const;
