import { EmergencyContact } from '../types';

export const EMERGENCY_CONTACTS: EmergencyContact[] = [
  {
    id: 'e1',
    name: 'National Emergency Response (All-in-One)',
    number: '112',
    description: 'Single emergency support number across India, connecting to police, fire, health, and disaster services.',
    iconName: 'PhoneCall',
    actionGuide: [
      'Dial 112 from any mobile or landline even without a SIM card or active cellular plan.',
      'State your exact location, the nature of emergency (e.g. fire, medical, crime), and who is involved.',
      'Keep your line free so that dispatchers can call you back for landmark confirmations.'
    ]
  },
  {
    id: 'e2',
    name: 'Police Support',
    number: '100',
    description: 'Direct contact to local police control rooms (PCR) for reporting crimes, security threats, or distress.',
    iconName: 'ShieldAlert',
    actionGuide: [
      'Call 100 for immediate localized police protection, accident report, or suspicious activity reporting.',
      'Ask for the dispatcher\'s name if possible, and demand a PCR vehicle dispatch to your GPS location.',
      'Remember, you can register a "Zero FIR" later if you are not at your resident district.'
    ]
  },
  {
    id: 'e3',
    name: 'Women Helpline',
    number: '1091',
    description: 'Dedicated national helpline for women in distress, facing physical violence, domestic abuse, or cyber harassment.',
    iconName: 'UserCheck',
    actionGuide: [
      'Call 1091 (or 181 in select states) for instant support from the Protection Squad / Women Cell.',
      'Explain if you are under physical locks, severe threat, or requiring emergency rescue shelter.',
      'Under the PWDV Act 2005, you can request temporary accommodation immediately from Protection Officers.'
    ]
  },
  {
    id: 'e4',
    name: 'Child Helpline (Childline)',
    number: '1098',
    description: '24-hour national emergency outreach service for children in need of care, rescue, or protection.',
    iconName: 'Baby',
    actionGuide: [
      'Call 1098 to report child labor, trafficking, physical abuse, abandoned children, or runaway kids.',
      'Your identity remains strictly confidential.',
      'Childline squads work with Child Welfare Committees (CWC) to secure legal custody and safety.'
    ]
  },
  {
    id: 'e5',
    name: 'Cyber Crime Helpline',
    number: '1930',
    description: 'National financial cyber fraud helpline to register complaints and block stolen funds.',
    iconName: 'Lock',
    actionGuide: [
      'Call 1930 IMMEDIATELY (within golden hours, ideally within 2 hours of transaction) if you are scammed.',
      'Provide your bank name, card or UPI details, transaction timestamp, and amount.',
      'File the full technical complaint at www.cybercrime.gov.in as follow-up.'
    ]
  },
  {
    id: 'e6',
    name: 'Ambulance & Medical Emergency',
    number: '102',
    description: 'National ambulance service for free medical dispatch, or dial 108 for emergency trauma ambulance.',
    iconName: 'Activity',
    actionGuide: [
      'Dial 102 for maternity, child health, and general transport ambulances.',
      'Dial 108 for advanced life support (ALS) trauma ambulances for heavy accidents and heart attacks.',
      'Clear the path for dispatchers and prepare basic identification cards of the patient.'
    ]
  },
  {
    id: 'e7',
    name: 'Disaster Management Support',
    number: '1078',
    description: 'National Disaster Response Force (NDRF) for severe floods, earthquakes, structural collapses, or gas leaks.',
    iconName: 'FlameKindling',
    actionGuide: [
      'Dial 1078 to reach National Disaster Management Authority (NDMA) rooms.',
      'Identify if there are people trapped inside debris or affected by chemicals.',
      'Follow standard drill instructions: drop, cover, and hold on; never use elevators.'
    ]
  },
  {
    id: 'e8',
    name: 'Elderline (Senior Citizens)',
    number: '14567',
    description: 'National helpline for elderly citizens to receive emotional support, legal guidance, and protection against abuse.',
    iconName: 'UserPlus',
    actionGuide: [
      'Call 14567 to report abandonment, mental abuse, or physical starvation by heirs.',
      'Enquire about temporary shelters, pension queries, and Maintenance Tribunal filings.',
      'Senior citizens have the right to revoke property gifts under Section 23 of the 2007 Act.'
    ]
  }
];
