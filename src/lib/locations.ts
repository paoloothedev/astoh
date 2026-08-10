export type Location = {
  slug: string;
  cityKey: string;
  roleKey: string;
  addressKey: string;
  phone?: string;
  hoursKey: string;
  type: "headquarter" | "branch";
};

export const locations: Location[] = [
  {
    slug: "jeddah",
    cityKey: "jeddah",
    roleKey: "jeddahRole",
    addressKey: "jeddahAddress",
    hoursKey: "hours",
    type: "headquarter",
  },
  {
    slug: "dammam",
    cityKey: "dammam",
    roleKey: "dammamRole",
    addressKey: "dammamAddress",
    hoursKey: "hours",
    type: "branch",
  },
  {
    slug: "riyadh",
    cityKey: "riyadh",
    roleKey: "riyadhRole",
    addressKey: "riyadhAddress",
    hoursKey: "hours",
    type: "branch",
  },
];
