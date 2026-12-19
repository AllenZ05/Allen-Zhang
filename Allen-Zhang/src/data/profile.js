// Shared personal details used by the pages, contact links, and metadata.
export const profile = {
  name: "Allen Zhang",
  email: "allen.zhang.y05@gmail.com",
  // In date order. They share a title and status, so one label covers them all.
  roles: [
    {
      title: "Software Engineer Intern",
      company: "Rippling",
      companyUrl: "https://www.rippling.com/",
      status: "incoming",
      location: "San Francisco, CA",
      period: "Jan 2027 - Apr 2027",
      team: "Device Management AI Team",
    },
    {
      title: "Software Engineer Intern",
      company: "Stripe",
      companyUrl: "https://stripe.com/",
      status: "incoming",
      location: "San Francisco, CA",
      period: "May 2027 - Aug 2027",
    },
  ],
  education: "Computer Engineering student at the University of Waterloo",
  availability: "Fall 2027",
  socials: {
    linkedin: "https://www.linkedin.com/in/allenzhang-05-/",
    instagram: "https://www.instagram.com/allenz05/",
    x: "https://x.com/Allenz_05",
    github: "https://github.com/AllenZ05",
  },
};

const [{ title, status }] = profile.roles;
export const roleTitle = `${status === "incoming" ? "Incoming " : ""}${title}`;
export const roleLabel = `${roleTitle} at ${profile.roles.map((role) => role.company).join(" and ")}`;
export const emailHref = `mailto:${profile.email}`;
