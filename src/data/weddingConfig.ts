/**
 * Verified wedding invitation details — English only.
 * Do not invent additional family names, dates, times, or personal details.
 */

export interface FamilyMemberDetails {
  roleLabel: string;
  fullName: string;
  shortName: string;
  familyHeading: string;
  familyLines: string[];
  residenceLabel: string;
  residence: string;
}

export interface WeddingConfig {
  occasionTitle: string;
  monogram: string;
  headerSubtitle: string;
  groom: FamilyMemberDetails;
  bride: FamilyMemberDetails;
  /** Exact ISO-8601 timestamp in IST (+05:30) for Wednesday, 30 December 2026 at 6:31 PM */
  weddingDateIso: string;
  dateDisplay: string;
  timeDisplay: string;
  invitationHeading: string;
  invitationParagraphs: string[];
  hostsLine: string;
  venue: {
    name: string;
    addressLines: string[];
    fullAddress: string;
    mapsUrl: string;
    embedUrl: string;
  };
}

export const weddingConfig: WeddingConfig = {
  occasionTitle: 'Shubh Vivah Sohala',
  monogram: 'A & S',
  headerSubtitle: 'Shubh Vivah Sohala',
  groom: {
    roleLabel: 'The Groom',
    fullName: 'Chiranjeev Aashish Pote',
    shortName: 'Aashish',
    familyHeading: "Groom's Family",
    familyLines: [
      'Grandson of Shri. Shivaji Bhikaji Pote, and eldest son of Smt. Vrushali and Shri. Navnath Shivaji Pote.',
    ],
    residenceLabel: 'Residence',
    residence: 'Pimpri Pendhar, Tal. Junnar, Dist. Pune.',
  },
  bride: {
    roleLabel: 'The Bride',
    fullName: 'Chi. Sau. Ka. Shweta Pingale',
    shortName: 'Shweta',
    familyHeading: "Bride's Family",
    familyLines: [
      'Granddaughter of the late Karbhari Govind Pingale, and youngest (dear) daughter of Smt. Aruna and the late Chandrakant Karbhari Pingale.',
    ],
    residenceLabel: 'Residence',
    residence: 'Rajuri, Tal. Junnar, Dist. Pune.',
  },
  weddingDateIso: '2026-12-30T18:31:00+05:30',
  dateDisplay: 'Wednesday, 30 December 2026',
  timeDisplay: '6:31 PM',
  invitationHeading: 'Cordial Invitation',
  invitationParagraphs: [
    'With the blessings of our elders, the Pote family cordially invites all relatives, friends and well-wishers to celebrate the beautiful wedding ceremony of Aashish and Shweta.',
    'Your gracious presence and blessings will make this occasion even more special.',
  ],
  hostsLine: 'With Warm Regards, The Pote Family',
  venue: {
    name: 'Sailila Garden Mangal Karyalay',
    addressLines: ['Narayan Gaon Road, Alephata,', 'Tal. Junnar, Dist. Pune.'],
    fullAddress: 'Sailila Garden Mangal Karyalay, Narayan Gaon Road, Alephata, Tal. Junnar, Dist. Pune.',
    mapsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Sailila+Garden+Mangal+Karyalay%2C+Narayan+Gaon+Road%2C+Alephata%2C+Tal.+Junnar%2C+Dist.+Pune',
    embedUrl:
      'https://maps.google.com/maps?q=Sailila%20Garden%20Mangal%20Karyalay%2C%20Narayan%20Gaon%20Road%2C%20Alephata%2C%20Tal.%20Junnar%2C%20Dist.%20Pune&t=&z=15&ie=UTF8&iwloc=&output=embed',
  },
};
