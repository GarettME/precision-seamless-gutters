// Single source of truth for the 8 Precision Seamless Gutters services.
// Used by: home page Services overview, every dynamic [city].astro
// location page, footer/nav.
//
// NOTE: image references below still point at legacy junk-removal photos.
// Step 8 of the repurpose (Freepik image swap) will replace the underlying
// files; the import names can stay the same.

import seamlessInstallImg from "@assets/images/site/truck-2.webp";
import gutterCleaningImg from "@assets/images/site/trailer-hauling.webp";
import gutterRepairImg from "@assets/images/site/fence-removal.webp";
import fasciaRepairImg from "@assets/images/site/empty-carport-after.webp";
import gutterGuardsImg from "@assets/images/site/garage-junk.webp";
import downspoutsImg from "@assets/images/site/trailer-furniture-full.webp";
import handymanImg from "@assets/images/site/appliance-removal.jpg";
import electricalImg from "@assets/images/site/living-room-cleaned.webp";

export type ServiceSummary = {
	slug: string;
	title: string;
	href: string;
	image: ImageMetadata;
	tagline: string;
	description: string;
};

export const SERVICES: ServiceSummary[] = [
	{
		slug: "seamless-gutter-installation",
		title: "Seamless Gutter Installation",
		href: "/services/seamless-gutter-installation/",
		image: seamlessInstallImg,
		tagline: "Custom-cut on site. K-style or half-round. Aluminum or copper.",
		description:
			"On-site fabricated seamless gutters cut to your home's exact runs. No splices, no leaks, decades of life. Free quotes across Rio Rancho and the Albuquerque metro.",
	},
	{
		slug: "gutter-cleaning",
		title: "Gutter Cleaning",
		href: "/services/gutter-cleaning/",
		image: gutterCleaningImg,
		tagline: "Twigs, pine needles, monsoon debris — all out.",
		description:
			"Hand-cleaned gutters and downspouts, top to bottom. We bag the debris, flush every run, and check for sag, rust, and seam separation while we're up there.",
	},
	{
		slug: "gutter-repair",
		title: "Gutter Repair",
		href: "/services/gutter-repair/",
		image: gutterRepairImg,
		tagline: "Sagging runs, leaking seams, pulled fasteners.",
		description:
			"Most gutter problems are fixable without a full re-run. We re-pitch sagging sections, reseal seams, replace damaged hangers, and stop the leak before it rots the fascia.",
	},
	{
		slug: "fascia-repair",
		title: "Fascia Repair",
		href: "/services/fascia-repair/",
		image: fasciaRepairImg,
		tagline: "Rotted boards replaced before the gutter goes back up.",
		description:
			"When the fascia is soft from years of overflow, the new gutter has nothing to hang from. We cut out rotted sections, splice in fresh wood, prime, paint, and re-mount.",
	},
	{
		slug: "gutter-guards",
		title: "Gutter Guards",
		href: "/services/gutter-guards/",
		image: gutterGuardsImg,
		tagline: "Stop climbing the ladder every fall.",
		description:
			"Micro-mesh and screen guards installed on new or existing gutters. Keeps leaves, pine needles, and monsoon debris out so your runs stay flowing year-round.",
	},
	{
		slug: "downspouts",
		title: "Downspout Installation & Repair",
		href: "/services/downspouts/",
		image: downspoutsImg,
		tagline: "Properly sized, properly routed, properly attached.",
		description:
			"New downspouts, replacements, extensions, and splash blocks. We route water away from your foundation and stucco — no more pooling against the slab.",
	},
	{
		slug: "handyman",
		title: "Handyman Services",
		href: "/services/handyman/",
		image: handymanImg,
		tagline: "Small jobs other contractors won't touch.",
		description:
			"While we're on site, we can knock out the punch list — door hardware, drywall patches, weatherstripping, exterior caulking, light carpentry. One trip, one bill.",
	},
	{
		slug: "electrical",
		title: "Electrical Work",
		href: "/services/electrical/",
		image: electricalImg,
		tagline: "Outlets, fixtures, exterior lighting, basic troubleshooting.",
		description:
			"Residential electrical for outlets, switches, ceiling and exterior fixtures, GFCI replacements, and basic troubleshooting. Larger jobs handled with our licensed partner.",
	},
];
