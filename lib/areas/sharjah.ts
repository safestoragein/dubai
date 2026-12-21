import type { EmirateDef } from "./types"
import { SHARJAH_AREAS } from "@/lib/sharjah-areas"

/**
 * SHARJAH — fifteen service areas, already written and already correctly
 * pathed at /locations/sharjah/{area}.
 *
 * Nothing about the Sharjah district content changed. This file only wraps the
 * existing lib/sharjah-areas.ts array in the EmirateDef shape so the shared
 * renderer, the hub grid and the sitemap can treat all five emirates the same
 * way. The hub copy below mirrors what /locations/sharjah already says.
 */
export const SHARJAH: EmirateDef = {
  slug: "sharjah",
  name: "Sharjah",
  facilityKey: null,
  sampleDistricts: ["Al Nahda", "Al Majaz"],
  university: "Sharjah University City",
  areas: SHARJAH_AREAS,
  hub: {
    title: "Self Storage Sharjah | Collection From Your Door",
    description:
      "Self storage in Sharjah, charged only on the space your items use. We collect from fifteen districts and store at our warehouse in Dubai.",
    keywords:
      "self storage sharjah, storage sharjah, storage units sharjah, furniture storage sharjah, تخزين الشارقة",
    h1: "Self Storage in Sharjah",
    blurb:
      "We collect in Sharjah and store in our warehouse in Dubai. The crew comes to your address, wraps and loads, and brings it back whenever you ask.",
    intro: [
      "Sharjah has plenty of storage units. What it has less of is anyone who will come and take your things there. Most advertised rates assume you will arrive with a truck, carry everything yourself, and repeat the trip whenever you need something back.",
      "We work the other way round. Tell us roughly what you have, we come to your Sharjah address, wrap and load, and store at our warehouse in Dubai. Storage is calculated on the space your things actually occupy, with no hidden fees.",
    ],
    faqs: [
      {
        q: "Do you have a warehouse in Sharjah?",
        a: "No. Our one warehouse is in DIP-1, Dubai. We run a collection service in Sharjah: the crew comes to your address, wraps and loads, and takes everything to our Dubai warehouse.",
      },
      {
        q: "Which areas of Sharjah do you collect from?",
        a: "All fifteen listed here, and others besides. Al Nahda, Al Majaz, Al Taawun, Al Qasimia, Al Khan, Rolla, Muwaileh, University City, Abu Shagara, Al Nabba, Al Layyah, Al Qulayaah, Maysaloon, Al Ghuwair and the industrial areas are all normal collection ground.",
      },
      {
        q: "I am moving from Sharjah to Dubai. Can you hold my things between leases?",
        a: "It is the most common reason people here call. We empty the property on the day you hand the keys back, hold everything for however long the gap runs, and deliver to the new address when you can receive it. No minimum term.",
      },
    ],
  },
}
