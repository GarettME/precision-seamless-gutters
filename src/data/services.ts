// Single source of truth for the 8 Cory's Cleanouts services.
// Used by: home page Services overview, every dynamic [city].astro
// location page, footer/nav.

import junkRemovalImg from "@assets/images/site/truck-2.webp";
import applianceImg from "@assets/images/site/appliance-removal.jpg";
import constructionImg from "@assets/images/site/fence-removal.webp";
import estateImg from "@assets/images/site/living-room-cleaned.webp";
import debrisHaulingImg from "@assets/images/site/trailer-hauling.webp";
import yardWasteImg from "@assets/images/site/yard-after.webp";
import furnitureImg from "@assets/images/site/trailer-furniture-full.webp";
import householdImg from "@assets/images/site/garage-junk.webp";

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
		slug: "junk-removal",
		title: "Junk Removal",
		href: "/services/junk-removal/",
		image: junkRemovalImg,
		tagline: "Whole-house, single-item, anything between.",
		description:
			"Same-day junk removal across Byron and Houston County. We load it, haul it, and clean up after — no hidden fees.",
	},
	{
		slug: "appliance-removal",
		title: "Appliance Removal",
		href: "/services/appliance-removal/",
		image: applianceImg,
		tagline: "Fridges, washers, dryers, water heaters, AC units.",
		description:
			"Heavy appliance removal handled safely by two-man crews. We disconnect, dolly out, and recycle responsibly.",
	},
	{
		slug: "construction-debris-removal",
		title: "Construction Debris Removal",
		href: "/services/construction-debris-removal/",
		image: constructionImg,
		tagline: "Drywall, lumber, tile, concrete, fencing.",
		description:
			"Post-renovation cleanups for contractors and homeowners. We haul drywall, framing scraps, tile, fencing, and more.",
	},
	{
		slug: "estate-cleanout",
		title: "Estate Cleanout",
		href: "/services/estate-cleanout/",
		image: estateImg,
		tagline: "Full-property cleanouts handled with care.",
		description:
			"Compassionate, complete cleanouts after a move, downsize, or loss. We clear the property top-to-bottom on your timeline.",
	},
	{
		slug: "debris-hauling",
		title: "Debris Hauling",
		href: "/services/debris-hauling/",
		image: debrisHaulingImg,
		tagline: "Storm cleanup, demo debris, fence tear-off.",
		description:
			"Trailer and truck hauling for storm debris, demo material, and old fencing. Loaded by hand, hauled in one trip.",
	},
	{
		slug: "yard-waste-removal",
		title: "Yard Waste Removal",
		href: "/services/yard-waste-removal/",
		image: yardWasteImg,
		tagline: "Branches, brush, leaves, sod, stumps.",
		description:
			"Yard cleanouts after storms, big projects, or a long winter. We rake, bag, load, and haul everything out.",
	},
	{
		slug: "furniture-removal",
		title: "Furniture Removal",
		href: "/services/furniture-removal/",
		image: furnitureImg,
		tagline: "Couches, mattresses, dressers, hot tubs.",
		description:
			"Heavy furniture removal — including teardown when it won't fit through the door. We handle the lifting and the hauling.",
	},
	{
		slug: "household-item-removal",
		title: "Household Item Removal",
		href: "/services/household-item-removal/",
		image: householdImg,
		tagline: "Garages, basements, attics, sheds.",
		description:
			"Single-room or whole-house declutters. Boxes, electronics, kids' gear, decades of basement junk — all gone in one trip.",
	},
];
