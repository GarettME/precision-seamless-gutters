// ===== SITE CONSTANTS =====
export const SITE = {
	title: "Precision Seamless Gutters",
	tagline: "Rio Rancho's Trusted Seamless Gutter Specialists",
	description:
		"Precision Seamless Gutters installs, cleans, and repairs seamless gutters across Rio Rancho, Albuquerque, and the surrounding NM communities. Family-owned, locally insured, fast quotes — plus fascia repair, handyman, and electrical work.",
	url: "https://precisionseamlessgutters.us",
	author: "Precision Seamless Gutters",
	locale: "en",
};

// ===== BUSINESS INFO =====
export const BUSINESS = {
	name: "Precision Seamless Gutters",
	email: "rjuan73@yahoo.com",
	phoneForTel: "505-920-3299",
	phoneFormatted: "(505) 920-3299",
	logo: "/assets/favicons/favicon.svg",
	address: {
		lineOne: "3302 Sue Cir SE",
		lineTwo: "",
		city: "Rio Rancho",
		state: "NM",
		zip: "87124",
		mapLink: "https://maps.google.com/?q=3302+Sue+Cir+SE+Rio+Rancho+NM+87124",
	},
	hours: {
		// TODO: confirm hours with client
		display: "Monday – Saturday: 7:00 AM – 6:00 PM",
		opens: "07:00",
		closes: "18:00",
		days: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
	},
	serviceArea: [
		"Rio Rancho, NM",
		"Albuquerque, NM",
		"Corrales, NM",
		"Bernalillo, NM",
		"Placitas, NM",
		"Los Ranchos de Albuquerque, NM",
	],
	socials: {
		facebook: "",
		instagram: "",
		googleBusiness: "",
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
