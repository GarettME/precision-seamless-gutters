// ===== SITE CONSTANTS =====
export const SITE = {
	title: "Cory's Cleanouts & Junk Removal",
	tagline: "Byron's Trusted Junk Removal & Cleanout Experts",
	description:
		"Cory's Cleanouts & Junk Removal is Byron, GA's locally owned junk hauling and cleanout company. Same-day service, transparent pricing, 5-star reviews. Serving Byron, Macon, Warner Robins, Perry, and all of Houston County.",
	url: "https://coryscleanoutsjunkremoval.com",
	author: "Cory's Cleanouts & Junk Removal",
	locale: "en",
};

// ===== BUSINESS INFO =====
export const BUSINESS = {
	name: "Cory's Cleanouts & Junk Removal",
	email: "coryscleanoutsjunkremoval@gmail.com",
	phoneForTel: "850-483-4522",
	phoneFormatted: "(850) 483-4522",
	logo: "/assets/favicons/favicon.svg",
	address: {
		lineOne: "102 East St",
		lineTwo: "",
		city: "Byron",
		state: "GA",
		zip: "31008",
		mapLink: "https://maps.google.com/?q=102+East+St+Byron+GA+31008",
	},
	hours: {
		display: "Monday – Sunday: 11:00 AM – 8:00 PM",
		opens: "11:00",
		closes: "20:00",
		days: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
	},
	serviceArea: [
		"Byron, GA",
		"Macon, GA",
		"Warner Robins, GA",
		"Centerville, GA",
		"Perry, GA",
		"Fort Valley, GA",
		"Kathleen, GA",
		"Bonaire, GA",
		"Houston County, GA",
	],
	socials: {
		facebook: "",
		instagram: "",
		googleBusiness: "https://share.google/oD8BrQRaCJx2Kjwnp",
	},
};

// ===== SEO DEFAULTS =====
export const SEO = {
	title: SITE.title,
	description: SITE.description,
};

// ===== OPEN GRAPH DEFAULTS =====
export const OG = {
	locale: "en_US",
	image: "/assets/social.jpg",
};
