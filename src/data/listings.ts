/**
 * Local directory listings and extra profile URLs for NiO Pictures.
 *
 * Wired up in later steps:
 *  1. `liveListings` drives the "Featured & Listed On" strip on /about
 *     (src/components/ListedOn.astro)
 *  2. `liveListings` and `extraProfiles` both feed the LocalBusiness `sameAs`
 *     array in src/layouts/BaseLayout.astro
 *
 * Entries with an empty `url` are skipped everywhere, so a listing can be added
 * here before it goes live and nothing renders until the URL is filled in.
 * To add a future listing (Fulshear Local, Mehfil Co., etc.), copy an entry below.
 */
export interface Listing {
  /** Directory name, used in the link text ("NiO Pictures on {name}"). */
  name: string;
  /** Short plain-language descriptor shown under the link. */
  description: string;
  /** Live listing URL. Leave "" until the listing is approved. */
  url: string;
}

export const listings: Listing[] = [
  {
    name: "ElevationAds",
    description: "Katy business directory",
    url: "https://www.elevationads.com/directory/tx/katy/nio-pictures-katy",
  },
  {
    name: "Katy.com",
    description: "Local business directory",
    url: "https://www.katy.com/business/business_detail.php?merchant_id=24845",
  },
  {
    name: "Google Business Profile",
    description: "Reviews and map",
    url: "https://maps.app.goo.gl/GxN5pTQcNrihNEyP9",
  },
  {
    name: "Bing Places",
    description: "Bing Maps listing",
    url: "https://www.bing.com/maps/search?toWww=1&redig=33D0142AFE914FBBA39D161583651266&style=r&ss=id.local_ypid%3A%22YNA8D2D363827EBD2D%22&q=NiO+Pictures+-+Event+%26+Portrait+Photographer+in+Katy%2C+TX%2C+Houston%2C+TX+77041%2C+United+States&st=NiO+Pictures+-+Event+%26+Portrait+Photographer+in+Katy%2C+TX&sfa=Houston%2C+TX+77041%2C+United+States&FORM=QBMV&cp=29.809999%7E-95.470001&lvl=13",
  },
  {
    name: "Better Business Bureau",
    description: "BBB business profile",
    url: "", // TODO: paste the free BBB profile URL
  },
];

/** Only listings that have a live URL. */
export const liveListings = listings.filter((l) => l.url.trim() !== "");

/**
 * Profile URLs that belong in the `sameAs` schema but NOT in the visible
 * "Featured & Listed On" strip (social and professional profiles).
 */
export const extraProfiles: string[] = [
  "https://www.linkedin.com/company/nio-pictures/",
];
