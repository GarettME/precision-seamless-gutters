// ===== SITE CONSTANTS =====
export const SITE = {
	title: "Blue Dog Contracting",
	tagline: "Top Rated Remodeler & General Contractor Serving Austin TX",
	description:
		"Blue Dog Contracting is a person-to-person remodeling and general contracting company serving the Greater Austin, TX area. From kitchen and bathroom remodels to custom home builds and commercial construction, we pair creative vision with expert craftsmanship at competitive rates.",
	url: "https://www.bluedogcontracting.com", // TODO: confirm production domain
	author: "Blue Dog Contracting",
	locale: "en",
};

// ===== BUSINESS INFO =====
export const BUSINESS = {
	name: "Blue Dog Contracting",
	email: "info@bluedogcontracting.com", // TODO: confirm real contact email
	phoneForTel: "512-548-4279",
	phoneFormatted: "(512) 548-4279",
	logo: "/assets/favicons/favicon.svg",
	address: {
		lineOne: "6300 Cannonleague Dr",
		lineTwo: "",
		city: "Austin",
		state: "TX",
		zip: "78745",
		mapLink: "https://share.google/zX0Ug50Kk0UKGRExQ",
	},
	socials: {
		// TODO: fill in real profile URLs
		facebook: "https://www.facebook.com/",
		instagram: "https://www.instagram.com/",
		googleBusiness: "https://share.google/zX0Ug50Kk0UKGRExQ",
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
	image: "/assets/social.jpg", // Default fallback social image located in public/
};
