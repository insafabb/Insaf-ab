import { LibraryCategory } from '../types';

export const LIBRARY_CATEGORIES: LibraryCategory[] = [
  {
    id: 'consumer-rights',
    title: 'Consumer Rights',
    description: 'Protection against unfair trade practices, defective products, and deficient services in India.',
    iconName: 'ShoppingBag',
    rights: [
      'Right to Safety: Protection against hazardous goods and services.',
      'Right to Information: Access to details about quality, quantity, potency, purity, standard, and price of goods.',
      'Right to Choose: Assurance of access to a variety of goods and services at competitive prices.',
      'Right to be Heard: Assurance that consumers interests will receive due consideration.',
      'Right to Seek Redressal: Right to seek settlement against unfair trade practices or exploitation.',
      'Right to Consumer Awareness: Access to consumer education program.'
    ],
    faqs: [
      {
        question: 'Where can I file a complaint if a product is defective?',
        answer: 'You can file a complaint with the District, State, or National Consumer Disputes Redressal Commission depending on the value of the product/service. For values up to ₹50 Lakhs, complaints are filed at the District Commission.'
      },
      {
        question: 'Is it necessary to hire a lawyer to file a consumer complaint?',
        answer: 'No, a consumer can file and argue their own case without a lawyer in the Consumer Commission. You can also file online via the E-Daakhil portal.'
      },
      {
        question: 'What is the time limit for filing a consumer case?',
        answer: 'A complaint must be filed within 2 years from the date on which the cause of action (defect, deficiency, or issue) arose.'
      }
    ],
    tips: [
      'Always ask for a cash memo/invoice for every purchase.',
      'Check expiry dates, manufacture details, and MRP before buying.',
      'File complaints online through the National Consumer Helpline (NCH) app before going to court.',
      'Keep copies of all communication, emails, and bills safe.'
    ],
    resources: [
      'National Consumer Helpline: 1915 (Toll-Free)',
      'E-Daakhil Portal: https://edaakhil.nic.in',
      'Department of Consumer Affairs: https://consumeraffairs.nic.in'
    ],
    laws: [
      {
        actName: 'The Consumer Protection Act, 2019',
        section: 'Section 2(9)',
        description: 'Defines consumer rights, including protection against hazardous goods/services, access to information, right to choose competitive products, and right to consumer education.'
      },
      {
        actName: 'The Consumer Protection Act, 2019',
        section: 'Sections 34 & 47',
        description: 'Establishes the pecuniary limits: District Commission handles claims up to ₹50 Lakhs, State Commission up to ₹2 Crores, and National Commission above ₹2 Crores.'
      }
    ],
    articles: [
      {
        title: 'A Complete Guide to using the E-Daakhil Portal',
        content: 'The E-Daakhil portal is an online consumer grievance redressal platform launched by the National Consumer Disputes Redressal Commission (NCDRC). It allows citizens to register complaints digitally, pay requisite fees online via integrated payment gateways, and track their case progress. It reduces dependency on physical filings or hired lawyers, making justice accessible right from home.',
        readTime: '4 min read'
      },
      {
        title: 'What Constitutes a "Deficiency in Service"?',
        content: 'Under Indian Consumer Law, "Deficiency" refers to any fault, shortcoming, or inadequacy in the quality, nature, or manner of performance required under contract or law. Examples include airline flight cancellations without compensation, unauthorized bank debits without resolution, or structural defects in newly constructed apartments.',
        readTime: '5 min read'
      }
    ]
  },
  {
    id: 'cyber-crime',
    title: 'Cyber Crime & Digital Safety',
    description: 'Understanding laws around online fraud, identity theft, harassment, and data protection.',
    iconName: 'ShieldAlert',
    rights: [
      'Right to report online harassment or cyberstalking to cyber cells.',
      'Right to lock digital evidence and have social media platforms remove non-consensual private content within 24-36 hours under IT Rules.',
      'Right to receive compensation for unauthorized disclosure of personal sensitive data (IT Act, Sec 43A).'
    ],
    faqs: [
      {
        question: 'What should I do if I fall victim to a financial cyber fraud?',
        answer: 'Immediately call the National Cyber Crime Helpline at 1930 to freeze the transaction. Also register a complaint at www.cybercrime.gov.in and report it to your bank within 3 days for zero liability.'
      },
      {
        question: 'Is online trolling or cyberstalking punishable under Indian law?',
        answer: 'Yes, cyberstalking and online harassment are punishable under Section 67 of the IT Act (publishing obscene material) and various provisions of the Bharatiya Nyaya Sanhita (BNS) (formerly IPC Sections 354D, 509).'
      }
    ],
    tips: [
      'Never share OTPs, UPI PINs, or passwords with anyone.',
      'Enable two-factor authentication (2FA) on all your social media and email accounts.',
      'If you are scammed, take screenshots of chat history, transaction IDs, and profile details immediately.',
      'Do not click on unverified links offering lotteries or job offers.'
    ],
    resources: [
      'National Cyber Crime Reporting Portal: www.cybercrime.gov.in',
      'Cyber Crime Helpline: 1930 (Toll-Free)',
      'Indian Computer Emergency Response Team (CERT-In): www.cert-in.org.in'
    ],
    laws: [
      {
        actName: 'Information Technology Act, 2000',
        section: 'Section 66D',
        description: 'Prescribes punishment for cheating by personation using computer resources (e.g., phishing or online profile spoofing), carrying up to 3 years in prison.'
      },
      {
        actName: 'Information Technology Act, 2000',
        section: 'Section 67 & 67A',
        description: 'Imposes strict penalties for publishing or transmitting sexually explicit content, deepfakes, or obscene material electronically without consent.'
      }
    ],
    articles: [
      {
        title: 'How to Safeguard Against UPI and QR Code Scams',
        content: 'With the popularity of UPI-based digital payments, fraudsters use "request collect" schemes or fake scratch-cards containing QR codes. Remember: you never need to scan a QR code or enter your UPI PIN to RECEIVE money. Entering your PIN always results in a DEBIT from your account. If scammed, dial 1930 immediately.',
        readTime: '5 min read'
      },
      {
        title: 'Non-Consensual Media Removal and IT Rules',
        content: 'Under the IT Intermediary Guidelines, social media networks are legally bound to delete non-consensual sexually explicit content, morphed photos, or deepfakes within 24 to 36 hours of receipt of a report from the victim. You do not need a lawyer or court warrant to raise this removal request directly on the platform\'s portal.',
        readTime: '3 min read'
      }
    ]
  },
  {
    id: 'womens-rights',
    title: "Women's Rights",
    description: 'Legal protection against domestic violence, workplace harassment, and unequal treatment.',
    iconName: 'UserCheck',
    rights: [
      'Right to Equality: Equal pay for equal work under the Equal Remuneration Act.',
      'Right against Domestic Violence: Immediate protection orders, residence orders, and monetary relief under the PWDV Act 2005.',
      'Right at Workplace: Protection against sexual harassment (POSH Act), mandatory Internal Complaints Committee (ICC) in organizations with 10+ employees.',
      'Maternity Benefits: 26 weeks of paid maternity leave for female employees.',
      'Right to Free Legal Aid: Free legal representation for all women under Section 12 of the Legal Services Authorities Act.'
    ],
    faqs: [
      {
        question: 'What is a Zero FIR, and how does it help women?',
        answer: 'A Zero FIR can be filed in any police station regardless of where the crime took place. The police cannot refuse to register it. It is later transferred to the appropriate jurisdiction.'
      },
      {
        question: 'What are the rights of a woman during arrest?',
        answer: 'A woman cannot be arrested before sunrise or after sunset except under extraordinary circumstances with a judicial magistrate\'s written permission. Arrest must be performed only by a female officer.'
      }
    ],
    tips: [
      'Memorize emergency numbers (1091 for women helpline).',
      'Keep records of any abusive messages, physical injuries (medical reports), or financial deprivation for domestic violence claims.',
      'Every workplace must have a clearly visible POSH policy and committee contact details.'
    ],
    resources: [
      'National Commission for Women: http://ncw.nic.in',
      'Women Helpline: 1091 or 181',
      'National Legal Services Authority (NALSA): https://nalsa.gov.in'
    ],
    laws: [
      {
        actName: 'Protection of Women from Domestic Violence Act, 2005',
        section: 'Section 12',
        description: 'Aggrieved women can directly petition a magistrate for protection from abuse, right to secure residence, child custody, and monthly financial compensation.'
      },
      {
        actName: 'POSH Act, 2013',
        section: 'Section 4',
        description: 'Mandates all corporate and public offices with 10+ employees to constitute an Internal Complaints Committee (ICC) headed by a senior female employee to resolve sexual harassment cases.'
      }
    ],
    articles: [
      {
        title: 'Step-by-Step Guide to Filing a POSH Complaint',
        content: 'If you face sexual harassment at work, you can submit a written complaint to the ICC within 3 months of the event. The ICC must finish the official inquiry within 90 days. The employer must enforce the committee\'s recommendations, which may range from formal warnings or termination to deducting salaries for compensation.',
        readTime: '6 min read'
      },
      {
        title: 'Your Absolute Legal Protections During Arrest',
        content: 'To safeguard dignity, women in India cannot be arrested before 6:00 AM or after 6:00 PM without special magistrate orders. Any physical search or medical inspection must be handled strictly by another woman. Free legal defense is also an absolute statutory right from the moment of custody.',
        readTime: '4 min read'
      }
    ]
  },
  {
    id: 'child-rights',
    title: 'Child Rights & Protection',
    description: 'Protection of children from abuse, exploitation, labor, and ensuring right to education.',
    iconName: 'Baby',
    rights: [
      'Right to Free & Compulsory Education: Free education for children aged 6 to 14 under the RTE Act 2009.',
      'Right against Exploitation: Prohibition of child labor in factories and hazardous environments under Article 24.',
      'Protection from Sexual Offences: Strong safeguards and child-friendly legal procedures under the POCSO Act.'
    ],
    faqs: [
      {
        question: 'What is the legal working age for a child in India?',
        answer: 'The Child Labour (Prohibition and Regulation) Act prohibits the employment of children below 14 years in all occupations, and adolescents (14-18 years) in hazardous occupations.'
      },
      {
        question: 'How can I report a child who is lost or in distress?',
        answer: 'You can immediately call the Childline helpline at 1098. It is a 24/7 free emergency phone service for children in need of care and protection.'
      }
    ],
    tips: [
      'Educate children about "Safe Touch" and "Unsafe Touch".',
      'Report any child labor in commercial setups to the local labor commissioner or police.',
      'Ensure children\'s privacy is strictly maintained; publishing details of a minor victim of any crime is illegal.'
    ],
    resources: [
      'Childline India: 1098 (Toll-Free)',
      'National Commission for Protection of Child Rights (NCPCR): http://ncpcr.gov.in',
      'PENCIL Portal (for child labor complaints): https://pencil.gov.in'
    ],
    laws: [
      {
        actName: 'The Right to Education (RTE) Act, 2009',
        section: 'Section 3',
        description: 'Guarantees every child aged 6-14 years the fundamental right to free, compulsory elementary education in a neighborhood school.'
      },
      {
        actName: 'POCSO Act, 2012',
        section: 'Section 19',
        description: 'Mandates that any person with knowledge or suspicion of child sexual abuse must report it to the Special Juvenile Police Unit or risk penal liability.'
      }
    ],
    articles: [
      {
        title: 'Child-Friendly Criminal Procedures under POCSO',
        content: 'The POCSO Act ensures children are not re-traumatized during investigations. Police officers recording a minor\'s statement must not wear uniforms or carry weapons. Under no circumstance can a minor spend the night at a police station. Trials must take place in an informal, comfortable setting outside the visual presence of the accused.',
        readTime: '4 min read'
      },
      {
        title: 'How to Report Violations using the PENCIL Portal',
        content: 'PENCIL (Platform for Effective Enforcement for No Child Labour) connects central, state, and district bodies with NGOs. Any citizen who witnesses a child working in tea stalls, brick kilns, or commercial establishments can upload a picture. A rescue team is dispatched immediately to secure the child\'s release and rehabilitate them.',
        readTime: '3 min read'
      }
    ]
  },
  {
    id: 'property-law',
    title: 'Property Law & Tenants Rights',
    description: 'Understanding buying, selling, inheritance, and landlord-tenant rules under RERA and local acts.',
    iconName: 'Home',
    rights: [
      'Right to Title: Guarantee of genuine ownership details through registrations and title search.',
      'RERA Protection: Protection against delay in real-estate handovers, unfair contract terms, and structural defects.',
      'Tenant Protection: Safe occupancy, protection against arbitrary eviction, and cap on security deposits under Model Tenancy Act.'
    ],
    faqs: [
      {
        question: 'What is RERA, and how does it safeguard home buyers?',
        answer: 'The Real Estate Regulatory Authority (RERA) mandates that all builders register their projects, maintain 70% funds in an escrow account, and pay compensation for delays in possession.'
      },
      {
        question: 'Can a landlord evict a tenant overnight?',
        answer: 'No, a landlord must follow the due legal process, which includes serving a written eviction notice (typically 15 to 30 days) stating valid grounds as per the tenancy agreement.'
      }
    ],
    tips: [
      'Never buy a property without doing a "Title Search" for the past 30 years to check for mortgages.',
      'Always execute a written, registered Rent Agreement for tenancies exceeding 11 months.',
      'Verify the builder\'s RERA registration number on the state RERA portal before booking any flat.'
    ],
    resources: [
      'RERA Delhi: https://rera.delhi.gov.in (and respective state portals)',
      'Land Records (Bhulekh): Respective state land record websites'
    ],
    laws: [
      {
        actName: 'Real Estate (Regulation and Development) Act, 2016',
        section: 'Section 18',
        description: 'Entitles a buyer to claim a full refund of their amount with heavy interest and legal compensation if a developer delays handing over the flat.'
      },
      {
        actName: 'Transfer of Property Act, 1882',
        section: 'Section 106',
        description: 'Provides that in the absence of written contracts, residential leases require a minimum 15-day prior written notice for valid termination.'
      }
    ],
    articles: [
      {
        title: 'The Critical Steps in Conducting a Property Title Search',
        content: 'Before spending life savings on a house, executing a Title Search at the Sub-Registrar\'s office is paramount. It ensures the seller has clean title rights, checks if the property is mortgaged to banks, and prevents buyouts on properties embroiled in partition litigations. Always inspect records spanning the last 30 years.',
        readTime: '5 min read'
      },
      {
        title: 'Tenant Security Capped: The Model Tenancy Act',
        content: 'The Model Tenancy Act ensures tenants are protected from exploitative agreements. Residential security deposits are capped at a maximum of two months\' rent. Landlords are forbidden from stopping essential supplies (water/electricity) or entering premises without a 24-hour notice.',
        readTime: '4 min read'
      }
    ]
  },
  {
    id: 'family-law',
    title: 'Family & Personal Law',
    description: 'Understand laws regarding marriage, divorce, maintenance, adoption, and succession.',
    iconName: 'Heart',
    rights: [
      'Right to Maintenance: Wife, children, and parents can claim maintenance for survival under Section 125 CrPC.',
      'Equal Succession: Daughters have equal coparcenary rights in ancestral Hindu Undivided Family (HUF) property under the 2005 Amendment.',
      'Guardianship & Adoption: Legal procedures to ensure the welfare of the child is the paramount consideration.'
    ],
    faqs: [
      {
        question: 'What is Mutual Consent Divorce, and how long does it take?',
        answer: 'Mutual Consent Divorce (e.g., Sec 13B of Hindu Marriage Act) is when both parties agree to separate. It typically takes 6 to 18 months, which includes a mandatory 6-month cooling-off period (which can be waived in some cases).'
      },
      {
        question: 'Are daughters entitled to equal shares in parent\'s property?',
        answer: 'Yes, under the Hindu Succession (Amendment) Act 2005, daughters are recognized as coparceners from birth and have equal rights in ancestral property as sons.'
      }
    ],
    tips: [
      'Register your marriage immediately under the relevant Marriage Act; it acts as vital proof for passports and joint assets.',
      'Wills can be written on plain paper, but must be signed by the testator in the presence of at least two independent witnesses.'
    ],
    resources: [
      'Ministry of Women and Child Development: https://wcd.nic.in',
      'Family Courts in India Portal: Respective High Court directories'
    ],
    laws: [
      {
        actName: 'Bharatiya Nagarik Suraksha Sanhita (formerly CrPC)',
        section: 'Section 144 (formerly Section 125 CrPC)',
        description: 'Empowers magistrates to grant monthly subsistence maintenance allowances to a wife, children, or elderly parents who are unable to support themselves.'
      },
      {
        actName: 'Hindu Succession Act, 1956',
        section: 'Section 6',
        description: 'Recognizes daughters as coparceners from birth, granting them identical inheritance and partition rights in HUF ancestral properties as sons.'
      }
    ],
    articles: [
      {
        title: 'Procedure for Mutual Consent Divorce',
        content: 'If both spouses agree to separate, they file a joint petition under Section 13B. The Court records declarations in the First Motion. After a 6-month cooling period, they move the Second Motion. The court validates that they lived separately for 1+ year and passes the formal dissolution decree.',
        readTime: '5 min read'
      },
      {
        title: 'Drafting a Legally sound Will without a Lawyer',
        content: 'A Will distributes your assets after death. It can be written by hand on standard white paper. No stamp paper is required. It becomes legally valid when signed in front of at least two independent witnesses. Registering it at the local Sub-Registrar\'s office is optional but strongly recommended to prevent forgery challenges.',
        readTime: '5 min read'
      }
    ]
  },
  {
    id: 'employment-labour-law',
    title: 'Employment & Labour Law',
    description: 'Rights of employees and laborers concerning minimum wages, working hours, and termination.',
    iconName: 'Briefcase',
    rights: [
      'Right to Minimum Wages: Employers must pay wages not less than the government-notified minimum rate.',
      'Safe Working Environment: Reasonable working hours, clean drinking water, ventilation, and sanitation at workplaces.',
      'Severance/Notice Pay: Right to receive appropriate notice or pay in lieu of notice upon retrenchment.'
    ],
    faqs: [
      {
        question: 'What should I do if my employer suddenly terminates me without notice?',
        answer: 'Check your employment agreement first. If you are a "workman" under the Industrial Disputes Act, you are entitled to notice or notice pay, and retrenchment compensation. You can raise a dispute in the Labor Commission.'
      },
      {
        question: 'Is it legal to work more than 48 hours a week?',
        answer: 'Under the Factories Act and most Shops and Establishments Acts, the standard work hours are 9 hours a day or 48 hours a week. Any extra hours must be compensated with double the ordinary wage as overtime.'
      }
    ],
    tips: [
      'Always read and keep a signed copy of your appointment letter and employment handbook.',
      'Ensure PF (Provident Fund) and ESIC contributions are credited and check slips regularly.',
      'Report safety or wage violations to the local Labor Inspectorate.'
    ],
    resources: [
      'Ministry of Labour & Employment: https://labour.gov.in',
      'Employees\' Provident Fund Organisation (EPFO): www.epfindia.gov.in'
    ],
    laws: [
      {
        actName: 'Industrial Disputes Act, 1947',
        section: 'Section 25F',
        description: 'Mandates that no workman employed in any industry who has been in continuous service for 1+ year shall be retrenched until they receive 1 month\'s written notice and retrenchment compensation.'
      },
      {
        actName: 'Factories Act, 1948',
        section: 'Section 51 & 59',
        description: 'Sets standard weekly hours to 48 and mandates overtime wages to be paid at exactly twice the normal wage rate for excess work hours.'
      }
    ],
    articles: [
      {
        title: 'Protections Against Sudden Layoffs and Arbitrary Firing',
        content: 'Workmen under Indian labor law are heavily protected against arbitrary termination. Firing employees without clearing their gratuity, earned leaves, or outstanding PF contributions is illegal. Employees can raise a formal dispute before the Assistant Labour Commissioner to seek reinstatement or full severance package payout.',
        readTime: '5 min read'
      },
      {
        title: 'Provident Fund (PF) and Gratuity: Am I Eligible?',
        content: 'Under the Payment of Gratuity Act, employees completing 5 continuous years of service in firms with 10+ workers are legally entitled to gratuity payouts. Similarly, PF is mandatory for firms with 20+ staff. Knowing how to calculate these retirement security amounts is vital for safeguarding career earnings.',
        readTime: '4 min read'
      }
    ]
  },
  {
    id: 'traffic-rules',
    title: 'Traffic & Road Rules',
    description: 'Essential driving rules, challan procedures, and rights when stopped by traffic police.',
    iconName: 'Car',
    rights: [
      'Right to see Police ID: A traffic officer must wear a uniform with a name badge or show an identity card.',
      'Challan Details: A receipt/challan must specify the violations, fine amount, court details, or online payment link.',
      'No Spot Confiscation: The police cannot take away your keys or search your vehicle unless they have reasonable suspicion of a crime.'
    ],
    faqs: [
      {
        question: 'Can a traffic police officer arrest me on the spot?',
        answer: 'A traffic officer can arrest you without a warrant only for severe offenses like drunken driving (exceeding 30mg of alcohol per 100ml blood on breathalyzer), racing, or causing fatal accidents.'
      },
      {
        question: 'What is the procedure if I receive an e-challan?',
        answer: 'You can check and pay e-challans online through the official Parivahan Virtual Court portal or state traffic police website within 60 days.'
      }
    ],
    tips: [
      'Always carry digital copies of your Driving License, RC, Insurance, and PUC certificate in DigiLocker or mParivahan; these are legally valid.',
      'If stopped, stay polite, do not bribe, and ask for a printed/electronic receipt for any fine.'
    ],
    resources: [
      'Ministry of Road Transport and Highways: https://morth.nic.in',
      'Parivahan Sewa E-Challan Portal: https://echallan.parivahan.gov.in'
    ],
    laws: [
      {
        actName: 'Motor Vehicles Act, 1988',
        section: 'Section 185',
        description: 'Declares drunken driving a severe offense. A blood-alcohol concentration exceeding 30mg per 100ml is punishable by up to 6 months in jail or a ₹10,000 fine.'
      },
      {
        actName: 'Motor Vehicles Act, 1988',
        section: 'Section 130',
        description: 'Requires drivers to display their Driving License, RC, Pollution (PUC), and Insurance certificates when requested by any uniformed officer.'
      }
    ],
    articles: [
      {
        title: 'Rights When Confronted by Traffic Authorities',
        content: 'Knowing your traffic rights protects you from unlawful spot harassment. Only officers wearing proper uniforms showing their buckle IDs can issue official challans. Furthermore, no officer can forcefully snatch vehicle keys or seize documents without generating a digital or physical inventory receipt.',
        readTime: '4 min read'
      },
      {
        title: 'How to Dispute a Wrongful Automated E-Challan',
        content: 'Automated cameras sometimes misread license plates, leading to wrongful fines. Do not rush to pay them. You can use the grievance sub-portal on the Parivahan Virtual Court website, submit photos of your vehicle model, and ask the virtual magistrate to strike off the wrong entry online.',
        readTime: '4 min read'
      }
    ]
  },
  {
    id: 'constitution-basics',
    title: 'Constitution Basics',
    description: 'Fundamental Rights, Fundamental Duties, and how the sovereign Indian Republic functions.',
    iconName: 'BookOpen',
    rights: [
      'Right to Equality (Articles 14-18): Equal treatment before the law.',
      'Right to Freedom (Articles 19-22): Includes freedom of speech, expression, assembly, and personal liberty.',
      'Right against Exploitation (Articles 23-24): Bans human trafficking and child labor.',
      'Right to Freedom of Religion (Articles 25-28): Freedom of conscience and practice.',
      'Right to Constitutional Remedies (Article 32): Directly petition the Supreme Court if Fundamental Rights are violated.'
    ],
    faqs: [
      {
        question: 'What is Article 21 of the Indian Constitution?',
        answer: 'Article 21 guarantees the "Protection of Life and Personal Liberty". Courts have expanded this to include the right to privacy, right to clean environment, right to livelihood, and right to speedy trial.'
      },
      {
        question: 'What is a Writ Petition?',
        answer: 'A writ is a formal order issued by the Supreme Court (Art 32) or High Courts (Art 226) to enforce fundamental rights. Examples include Habeas Corpus (against illegal detention) and Mandamus (ordering a public official to do their duty).'
      }
    ],
    tips: [
      'Understand that your fundamental rights are subject to reasonable restrictions for public order and national security.',
      'Remember that Article 51A outlines 11 Fundamental Duties to respect the flag, protect the environment, and safeguard public property.'
    ],
    resources: [
      'Legislative Department (Constitution Draft): https://legislative.gov.in/constitution-of-india',
      'National Portal of India: https://india.gov.in'
    ],
    laws: [
      {
        actName: 'The Constitution of India',
        section: 'Article 21',
        description: 'Guarantees protection of life and personal liberty, preventing any citizen from deprivation except through due processes of law.'
      },
      {
        actName: 'The Constitution of India',
        section: 'Article 32',
        description: 'Vests the Supreme Court with the authority to issue writs (Habeas Corpus, Mandamus, etc.) to enforce fundamental rights.'
      }
    ],
    articles: [
      {
        title: 'The Evolution of Right to Privacy in India',
        content: 'In the landmark K.S. Puttaswamy judgment, a 9-judge bench of the Supreme Court declared the Right to Privacy an intrinsic part of Article 21. This decision reshaped digitisation policies, biometric collection, data processing, and individual choices, anchoring them securely within constitutional safeguards.',
        readTime: '6 min read'
      },
      {
        title: 'Understanding the Five Constitutional Writs',
        content: 'Writs are commands issued to public bodies. Habeas Corpus safeguards against unlawful state detention. Mandamus orders a negligent officer to fulfill their legal duties. Certiorari quashes unauthorized orders from lower courts, ensuring strict judicial hierarchy compliance.',
        readTime: '5 min read'
      }
    ]
  },
  {
    id: 'banking-finance',
    title: 'Banking & Finance Law',
    description: 'Safety against banking scams, rights of borrowers, and resolving financial grievances under RBI Ombudsman.',
    iconName: 'Landmark',
    rights: [
      'Right to Fair Treatment: Banks must treat all customers with dignity, without discrimination.',
      'Right to Grievance Redressal: If a bank fails to respond to a complaint within 30 days, customers have the right to approach the RBI Integrated Ombudsman for free resolution.',
      'Protection from Harassment: Loan recovery agents cannot contact borrowers before 8 AM or after 7 PM, nor harass or threaten them.'
    ],
    faqs: [
      {
        question: 'What should I do if money is debited from my account in an unauthorized online transaction?',
        answer: 'Report it to your bank within 3 working days. If you notify the bank immediately, your liability is zero as per RBI guidelines. If you report in 4-7 days, your liability is limited to a maximum of ₹10,000-₹25,000.'
      },
      {
        question: 'What is the RBI Integrated Ombudsman Scheme?',
        answer: 'It is a single window utility to register complaints against banks, NBFCs, and digital payment systems for deficiencies in service. Complaints can be filed online at cms.rbi.org.in.'
      }
    ],
    tips: [
      'Never write your ATM PIN on the card or store it in your phone.',
      'If recovery agents threaten you physical harm, record the calls and file a police complaint as well as an RBI grievance.',
      'Check your credit score (CIBIL) regularly for unauthorized loans registered in your name.'
    ],
    resources: [
      'RBI Complaint Management System (CMS): https://cms.rbi.org.in',
      'Reserve Bank of India: https://www.rbi.org.in'
    ],
    laws: [
      {
        actName: 'Banking Regulation Act, 1949',
        section: 'Section 35A',
        description: 'Vests the RBI with absolute administrative authority to direct banking companies to prevent activities detrimental to customer and depositor interests.'
      },
      {
        actName: 'SARFAESI Act, 2002',
        section: 'Section 13',
        description: 'Stipulates a compulsory 60-day notice period to a defaulting borrower before a bank or financial institution can initiate foreclosure actions on a mortgaged asset.'
      }
    ],
    articles: [
      {
        title: 'Zero Liability Policy for Unauthorized Electronic Transactions',
        content: 'Under RBI rules, if an unauthorized transaction occurs and you notify your bank within 3 working days, your liability is zero. The bank must credit the lost sum back to your account within 10 days. Delaying the report, however, increases personal liability caps progressively.',
        readTime: '5 min read'
      },
      {
        title: 'Approaching the RBI Integrated Ombudsman for Quick Relief',
        content: 'When banks ignore grievances or raise unfair charges, customers can appeal directly to the RBI Ombudsman at cms.rbi.org.in. The process is completely free, does not require lawyers, and can award payouts up to ₹20 Lakhs for structural service deficiencies.',
        readTime: '5 min read'
      }
    ]
  },
  {
    id: 'senior-citizens',
    title: 'Senior Citizen Rights',
    description: 'Maintenance rights, welfare policies, and concessions for senior citizens in India.',
    iconName: 'UserCheck',
    rights: [
      'Right to Maintenance: Senior citizens can claim monthly maintenance from children or legal heirs under the Maintenance and Welfare of Parents and Senior Citizens Act 2007.',
      'Protection of Property: If property was transferred on condition of care, senior citizens can claim it back if children neglect them.',
      'Special Bank/Tax benefits: Higher interest rates on deposits and tax exemptions on income.'
    ],
    faqs: [
      {
        question: 'How can a senior citizen claim maintenance from children?',
        answer: 'A senior citizen can file an application before the Maintenance Tribunal. The tribunal can order children or relatives to pay a monthly allowance (up to ₹10,000 or more depending on state amendments).'
      },
      {
        question: 'What happens if children abandon their elderly parents after receiving property?',
        answer: 'Under Section 23 of the 2007 Act, if a senior citizen transfers property via gift or deed with a condition to provide basic amenities, and the transferee fails to do so, the tribunal can declare the transfer void.'
      }
    ],
    tips: [
      'Senior citizens should consider drafting a "Life Interest" clause in property transfers to ensure lifelong shelter.',
      'Use senior citizen queues and concessions provided in government offices, hospitals, railways, and airports.'
    ],
    resources: [
      'National Helpline for Senior Citizens (Elderline): 14567',
      'Ministry of Social Justice and Empowerment: https://socialjustice.gov.in'
    ],
    laws: [
      {
        actName: 'Maintenance and Welfare of Parents and Senior Citizens Act, 2007',
        section: 'Section 4',
        description: 'Imposes a legal obligation on heirs, adult children, and grandchildren to pay monthly sustenance maintenance to aged parents.'
      },
      {
        actName: 'Maintenance and Welfare of Parents and Senior Citizens Act, 2007',
        section: 'Section 23',
        description: 'Allows a senior citizen to void property gift deeds if their children fail to provide basic necessities or neglect their physical well-being.'
      }
    ],
    articles: [
      {
        title: 'Reclaiming Property from Neglectful Children under Section 23',
        content: 'Section 23 of the 2007 Welfare Act offers a rapid, cost-free mechanism before a Maintenance Tribunal. Parents can strike off gift deeds of properties made to children if the children fail to support them, restoring absolute ownership back to the parents.',
        readTime: '5 min read'
      },
      {
        title: 'The Indian National Elderline (14567) Services',
        content: 'Elderline is a free helpline operating 8 AM to 8 PM nationwide. It provides support for legal queries, facilitates elderly pension issues, provides temporary shelter arrangements, and operates rescue dispatches for senior citizens suffering active abuse.',
        readTime: '4 min read'
      }
    ]
  }
];
