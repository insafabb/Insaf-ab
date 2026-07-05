import { DocumentTemplate } from '../types';

export const DOCUMENT_TEMPLATES: DocumentTemplate[] = [
  {
    id: 'fir-draft',
    name: 'FIR (First Information Report) Draft',
    description: 'Draft a formal complaint to be submitted to a local Police Station to register an FIR.',
    fields: [
      { id: 'policeStation', label: 'Police Station Name/Area', type: 'text', placeholder: 'e.g. Sector-6, Dwarka Police Station', defaultValue: '' },
      { id: 'district', label: 'District & State', type: 'text', placeholder: 'e.g. South West Delhi, Delhi', defaultValue: '' },
      { id: 'complainantName', label: 'Complainant Full Name', type: 'text', placeholder: 'e.g. Ramesh Chandra Sharma', defaultValue: '' },
      { id: 'complainantFather', label: 'Father\'s/Spouse\'s Name', type: 'text', placeholder: 'e.g. Late Shri Om Prakash Sharma', defaultValue: '' },
      { id: 'complainantAddress', label: 'Complainant Address', type: 'textarea', placeholder: 'Your complete residential address', defaultValue: '' },
      { id: 'accusedName', label: 'Accused Name(s) (If known, else write Unknown)', type: 'text', placeholder: 'e.g. Ramesh Verma or Unknown', defaultValue: 'Unknown' },
      { id: 'incidentDateTime', label: 'Date and Time of Incident', type: 'text', placeholder: 'e.g. 15th August 2026 at approx 4:30 PM', defaultValue: '' },
      { id: 'incidentLocation', label: 'Exact Location of Incident', type: 'text', placeholder: 'e.g. Outside Metro Station Gate 2, Dwarka', defaultValue: '' },
      { id: 'incidentDetails', label: 'Detailed Description of the Incident', type: 'textarea', placeholder: 'Explain exactly what happened, what was stolen or the nature of offense', defaultValue: '' }
    ],
    generateContent: (answers) => `FIRST INFORMATION REPORT DRAFT
(Under Section 173 of Bharatiya Nagarik Suraksha Sanhita, 2023 / Section 154 of CrPC)

To,
The Officer-in-Charge / Station House Officer,
Police Station: ${answers.policeStation || '[Police Station]'},
District: ${answers.district || '[District]'}.

SUBJECT: Complaint for registration of FIR regarding the offense committed against the Complainant.

Respected Sir/Madam,

I, ${answers.complainantName || '[Name]'}, son/daughter of ${answers.complainantFather || '[Father/Spouse Name]'}, residing at ${answers.complainantAddress || '[Address]'}, do hereby bring to your kind notice the following facts for registering an immediate FIR:

1. DATE, TIME & PLACE OF INCIDENT:
The incident occurred on ${answers.incidentDateTime || '[Date & Time]'} at ${answers.incidentLocation || '[Location]'}.

2. ACCUSED DETAILS:
The offense was committed by: ${answers.accusedName || '[Accused Name / Unknown]'}.

3. DESCRIPTION OF THE INCIDENT:
${answers.incidentDetails || '[Detailed description of what occurred]'}

4. ACTIONS REQUESTED:
In light of the above facts, it is respectfully prayed that an FIR (First Information Report) be registered immediately under the relevant sections of the Bharatiya Nyaya Sanhita (BNS), 2023, and a thorough investigation be initiated to apprehend the culprit(s) and recover any lost assets.

Thanking you.

Yours faithfully,

_______________________
(Signature of Complainant)
Name: ${answers.complainantName || '[Name]'}
Contact No: [Your Contact Number]
Date: ${new Date().toLocaleDateString('en-IN')}`
  },
  {
    id: 'complaint-letter',
    name: 'General Complaint Letter',
    description: 'Draft a professional complaint to civic bodies, municipal corporations, or administrative offices.',
    fields: [
      { id: 'authorityTitle', label: 'Authority Designation', type: 'text', placeholder: 'e.g. The Municipal Commissioner', defaultValue: '' },
      { id: 'authorityOffice', label: 'Office/Department Name', type: 'text', placeholder: 'e.g. Municipal Corporation of Delhi (MCD)', defaultValue: '' },
      { id: 'authorityAddress', label: 'Department Address', type: 'textarea', placeholder: 'Address of the administrative office', defaultValue: '' },
      { id: 'senderName', label: 'Your Full Name', type: 'text', placeholder: 'Your Name', defaultValue: '' },
      { id: 'senderAddress', label: 'Your Address', type: 'textarea', placeholder: 'Your complete address', defaultValue: '' },
      { id: 'subject', label: 'Subject of Complaint', type: 'text', placeholder: 'e.g. Complaint regarding overflowing sewage and broken main road', defaultValue: '' },
      { id: 'complaintBody', label: 'Explanation of Grievance', type: 'textarea', placeholder: 'Describe the issue, duration of problem, and how it is affecting residents/you', defaultValue: '' },
      { id: 'remedySought', label: 'Resolution Requested', type: 'text', placeholder: 'e.g. Repair of road and immediate dispatch of sanitation squad', defaultValue: '' }
    ],
    generateContent: (answers) => `FORMAL COMPLAINT LETTER

Date: ${new Date().toLocaleDateString('en-IN')}

To,
${answers.authorityTitle || '[Authority Title]'},
${answers.authorityOffice || '[Office Name]'},
${answers.authorityAddress || '[Office Address]'}.

SUBJECT: ${answers.subject || '[Subject of Complaint]'}

Respected Sir/Madam,

I am writing this letter to bring to your urgent attention a serious grievance affecting us. I am ${answers.senderName || '[Your Name]'}, residing at ${answers.senderAddress || '[Your Address]'}.

I would like to lay down the following details regarding the grievance:

${answers.complaintBody || '[Explanation of Grievance details]'}

This issue is causing immense inconvenience, public hazard, and distress. Despite previous verbal representations, no constructive steps have been taken by the local staff yet.

Therefore, I earnestly request your office to take immediate cognizance of this matter and ensure that ${answers.remedySought || '[Resolution Requested]'} is arranged at the earliest.

I look forward to your prompt response and decisive action.

Thanking you.

Yours sincerely,

_______________________
(Signature)
Name: ${answers.senderName || '[Your Name]'}
Contact No: [Your Contact Number]
Email: [Your Email ID]`
  },
  {
    id: 'rti-application',
    name: 'RTI (Right to Information) Application',
    description: 'Create an application under Section 6(1) of the RTI Act, 2005 to query government departments.',
    fields: [
      { id: 'pioOffice', label: 'Public Information Officer Designation', type: 'text', placeholder: 'e.g. The Public Information Officer (PIO)', defaultValue: 'The Public Information Officer' },
      { id: 'department', label: 'Public Authority / Department', type: 'text', placeholder: 'e.g. Delhi Development Authority (DDA)', defaultValue: '' },
      { id: 'departmentAddress', label: 'Department Address', type: 'textarea', placeholder: 'Address of the department office', defaultValue: '' },
      { id: 'applicantName', label: 'Applicant Name', type: 'text', placeholder: 'Your Name', defaultValue: '' },
      { id: 'applicantAddress', label: 'Applicant Address', type: 'textarea', placeholder: 'Your address for receiving speed post letters', defaultValue: '' },
      { id: 'infoRequested', label: 'Information Required (Specific Questions)', type: 'textarea', placeholder: '1. Specify the details/documents you want.\n2. Keep them clear and numbered.', defaultValue: '' },
      { id: 'period', label: 'Period for which Information is sought', type: 'text', placeholder: 'e.g. Financial Year 2024-2025 to 2025-2026', defaultValue: '' },
      { id: 'feePayment', label: 'RTI Fee Payment Details', type: 'text', placeholder: 'e.g. Indian Postal Order (IPO) of Rs. 10/- bearing No. 12345F', defaultValue: '' }
    ],
    generateContent: (answers) => `APPLICATION UNDER SECTION 6(1) OF THE RIGHT TO INFORMATION ACT, 2005

To,
${answers.pioOffice || 'The Public Information Officer'},
${answers.department || '[Department Name]'},
${answers.departmentAddress || '[Department Address]'}.

1. Name of the Applicant: ${answers.applicantName || '[Applicant Name]'}
2. Address for Correspondence: ${answers.applicantAddress || '[Applicant Address]'}
3. Citizenship: Indian Citizen

4. Particulars of Information Sought:
a) Subject matter of Information: Information regarding [Subject]
b) Period to which information relates: ${answers.period || '[Period]'}
c) Specific description of information required:
${answers.infoRequested || '[List of specific queries]'}

5. I state that the information sought does not fall within any of the exemptions contained in Section 8 or 9 of the RTI Act, 2005 and is related to public interest.

6. Application Fee of Rs. 10/- has been paid via: ${answers.feePayment || '[Specify Postal Order / Demand Draft details]'}.

7. Please send the requested information via Speed Post to the address mentioned above.

Place: [Your City/Town]
Date: ${new Date().toLocaleDateString('en-IN')}

_______________________
(Signature of Applicant)
Name: ${answers.applicantName || '[Your Name]'}`
  },
  {
    id: 'affidavit',
    name: 'General Affidavit',
    description: 'Create a general declaration statement to be sworn before an Executive Magistrate or Oath Commissioner.',
    fields: [
      { id: 'deponentName', label: 'Deponent Name', type: 'text', placeholder: 'Who is swearing the affidavit', defaultValue: '' },
      { id: 'deponentAge', label: 'Deponent Age', type: 'text', placeholder: 'e.g. 28 years', defaultValue: '' },
      { id: 'deponentFather', label: 'Father\'s/Spouse\'s Name', type: 'text', placeholder: 'e.g. Shri Devendra Prasad', defaultValue: '' },
      { id: 'deponentAddress', label: 'Residential Address', type: 'textarea', placeholder: 'Deponent complete address', defaultValue: '' },
      { id: 'affidavitPurpose', label: 'Affidavit Purpose / Subject', type: 'text', placeholder: 'e.g. Affidavit for declaration of correct spelling of name', defaultValue: '' },
      { id: 'declarations', label: 'Declaration Statements (Numbered)', type: 'textarea', placeholder: '1. That my official name in my PAN card is ...\n2. That in my Class X certificate my name is mistakenly spelled ...\n3. That both names refer to one and the same person.', defaultValue: '' }
    ],
    generateContent: (answers) => `AFFIDAVIT

I, ${answers.deponentName || '[Deponent Name]'}, son/daughter/wife of ${answers.deponentFather || '[Father/Spouse]'}, aged about ${answers.deponentAge || '[Age]'} years, residing at ${answers.deponentAddress || '[Address]'}, do hereby solemnly affirm and state on oath as follows:

1. That this Affidavit is being sworn to declare and clarify: ${answers.affidavitPurpose || '[Purpose]'}.

${answers.declarations || '[Declaration Statements]'}

4. That all statements made in this affidavit are true and correct to the best of my personal knowledge and belief, and nothing material has been concealed therefrom.

DEPONENT

VERIFICATION
Verified at [Place] on this ${new Date().getDate()} day of ${new Date().toLocaleString('default', { month: 'long' })}, ${new Date().getFullYear()}, that the contents of my above affidavit are true and correct to my knowledge, no part of it is false and nothing material has been concealed therefrom.

DEPONENT`
  },
  {
    id: 'rental-agreement',
    name: 'Rental Agreement Draft',
    description: 'Draft a standard residential rent agreement for 11 months with basic clauses.',
    fields: [
      { id: 'landlordName', label: 'Landlord Full Name', type: 'text', placeholder: 'Owner of the Property', defaultValue: '' },
      { id: 'landlordAddress', label: 'Landlord Address', type: 'textarea', placeholder: 'Owner Permanent Address', defaultValue: '' },
      { id: 'tenantName', label: 'Tenant Full Name', type: 'text', placeholder: 'Renter\'s Name', defaultValue: '' },
      { id: 'tenantAddress', label: 'Tenant Permanent Address', type: 'textarea', placeholder: 'Renter Permanent Address', defaultValue: '' },
      { id: 'propertyAddress', label: 'Rented Property Address', type: 'textarea', placeholder: 'Full address of flat/house being rented out', defaultValue: '' },
      { id: 'rentAmount', label: 'Monthly Rent (INR)', type: 'text', placeholder: 'e.g. 15,000/-', defaultValue: '' },
      { id: 'securityDeposit', label: 'Security Deposit (INR)', type: 'text', placeholder: 'e.g. 30,000/-', defaultValue: '' },
      { id: 'duration', label: 'Agreement Duration (Months)', type: 'text', placeholder: 'e.g. 11 months', defaultValue: '11 months' },
      { id: 'commenceDate', label: 'Commencement Date', type: 'text', placeholder: 'e.g. 1st August 2026', defaultValue: '' }
    ],
    generateContent: (answers) => `RENTAL AGREEMENT

This Rental Agreement is made and executed on ${new Date().toLocaleDateString('en-IN')} at [Place] by and between:

LANDLORD (Lessor):
${answers.landlordName || '[Landlord Name]'}, residing at ${answers.landlordAddress || '[Landlord Permanent Address]'}, hereinafter referred to as the FIRST PARTY.

AND

TENANT (Lessee):
${answers.tenantName || '[Tenant Name]'}, residing at ${answers.tenantAddress || '[Tenant Permanent Address]'}, hereinafter referred to as the SECOND PARTY.

WHEREAS the First Party is the absolute owner of the premises situated at:
${answers.propertyAddress || '[Rented Property Address]'}

AND WHEREAS the Second Party has agreed to take the said premises on rent for residential purposes.

NOW THIS AGREEMENT WITNESSETH AS UNDER:

1. DURATION: This tenancy is for a fixed period of ${answers.duration || '11 months'} commencing from ${answers.commenceDate || '[Commencement Date]'}.

2. RENT: The Second Party shall pay to the First Party a monthly rent of Rs. ${answers.rentAmount || '[Rent Amount]'} on or before the 5th day of each calendar month.

3. SECURITY DEPOSIT: The Second Party has paid an interest-free refundable security deposit of Rs. ${answers.securityDeposit || '[Deposit Amount]'} to the First Party, which will be returned at the time of vacating after deducting dues, if any.

4. UTILITY BILLS: The Second Party shall pay for electricity, water, internet, and cooking gas consumed during the tenancy.

5. MAINTENANCE: The Second Party shall keep the rented premises in clean and habitable condition. No structural alterations shall be carried out without written consent of the First Party.

IN WITNESS WHEREOF both the parties have signed this Agreement on the day, month, and year first above written.

FIRST PARTY (Landlord): ____________________

SECOND PARTY (Tenant): ____________________

Witness 1: ____________________

Witness 2: ____________________`
  },
  {
    id: 'consumer-complaint',
    name: 'Consumer Commission Complaint Draft',
    description: 'Draft a formal complaint petition to be submitted to the District Consumer Disputes Redressal Commission.',
    fields: [
      { id: 'complainantName', label: 'Complainant Full Name', type: 'text', placeholder: 'Your Name', defaultValue: '' },
      { id: 'complainantAddress', label: 'Complainant Address', type: 'textarea', placeholder: 'Your complete address', defaultValue: '' },
      { id: 'oppositeParty', label: 'Opposite Party (Company/Seller Name)', type: 'text', placeholder: 'Company/Seller Name', defaultValue: '' },
      { id: 'oppositePartyAddress', label: 'Opposite Party Office Address', type: 'textarea', placeholder: 'Company registered office address', defaultValue: '' },
      { id: 'itemDetails', label: 'Product/Service Details & Cost', type: 'text', placeholder: 'e.g. Apple iPhone 15 purchased for ₹79,900/-', defaultValue: '' },
      { id: 'defectDetails', label: 'Defect/Deficiency in Service Description', type: 'textarea', placeholder: 'Describe what went wrong, repair denials, or faulty behavior', defaultValue: '' },
      { id: 'compensation', label: 'Compensation & Refund Claimed (INR)', type: 'text', placeholder: 'e.g. Refund of ₹79,900/- along with ₹15,000/- for mental harassment', defaultValue: '' },
      { id: 'district', label: 'District Commission Location', type: 'text', placeholder: 'e.g. Dwarka District Commission, New Delhi', defaultValue: '' }
    ],
    generateContent: (answers) => `BEFORE THE HONORABLE DISTRICT CONSUMER DISPUTES REDRESSAL COMMISSION AT ${answers.district ? answers.district.toUpperCase() : '[DISTRICT COMMISSION]'}

CONSUMER COMPLAINT NO. _____ OF ${new Date().getFullYear()}

IN THE MATTER OF:
${answers.complainantName || '[Your Name]'}
Residing at: ${answers.complainantAddress || '[Your Address]'}
... COMPLAINANT

VERSUS

${answers.oppositeParty || '[Opposite Party Name]'}
Having office at: ${answers.oppositePartyAddress || '[Opposite Party Address]'}
... OPPOSITE PARTY

COMPLAINT UNDER SECTION 35 OF THE CONSUMER PROTECTION ACT, 2019

Respectfully Sheweth:

1. That the Complainant is a consumer as defined under the Act and purchased: ${answers.itemDetails || '[Product/Service purchased]'} from the Opposite Party.

2. That the Complainant paid the full consideration of the purchase, as evidenced by Invoice No. ________ attached herewith.

3. DETAILS OF DEFECT / DEFICIENCY IN SERVICE:
The Complainant has suffered massive harassment and financial loss due to following defect/deficiency:
${answers.defectDetails || '[Description of defect/deficiency]'}

4. That the Complainant repeatedly contacted the Opposite Party to rectify the issue or refund the amount, but the Opposite Party has flatly refused or ignored all genuine requests.

PRAYER:
In view of the above facts, the Complainant respectfully prays that this Commission may order:
a) The Opposite Party to refund the purchase cost of Rs. ${answers.itemDetails || '[Purchase amount]'}.
b) Pay a compensation of Rs. ${answers.compensation || '[Compensation Amount]'} for mental agony, litigation costs, and unfair trade practices.
c) Pass any other order which this Commission deems fit in the interest of justice.

Place: ________________
Date: ________________

_______________________
(Signature of Complainant)

VERIFICATION
I, ${answers.complainantName || '[Your Name]'}, do hereby verify that the contents of paragraphs 1 to 4 are true and correct to my personal knowledge, and nothing has been concealed.`
  },
  {
    id: 'legal-notice',
    name: 'Legal Notice Draft',
    description: 'Draft a formal legal notice regarding recovery of dues, breach of contract, or tenant disputes.',
    fields: [
      { id: 'clientName', label: 'Sender Full Name (Your Name)', type: 'text', placeholder: 'Who is sending the notice', defaultValue: '' },
      { id: 'clientAddress', label: 'Sender Address', type: 'textarea', placeholder: 'Your complete address', defaultValue: '' },
      { id: 'recipientName', label: 'Recipient Full Name (Opposite Party)', type: 'text', placeholder: 'Defaulter/Breacher Name', defaultValue: '' },
      { id: 'recipientAddress', label: 'Recipient Address', type: 'textarea', placeholder: 'Recipient complete address', defaultValue: '' },
      { id: 'noticeReason', label: 'Reason for Notice', type: 'text', placeholder: 'e.g. Failure to refund security deposit of Rs. 40,000/-', defaultValue: '' },
      { id: 'incidentHistory', label: 'Brief History of Dispute', type: 'textarea', placeholder: 'Explain the facts, agreements, dates of transaction, and breaches', defaultValue: '' },
      { id: 'demand', label: 'Specific Demand and Deadline', type: 'textarea', placeholder: 'e.g. Pay Rs. 40,000/- along with interest @12% within 15 days of receipt of this notice', defaultValue: '' },
      { id: 'noticePeriod', label: 'Notice Period (Days)', type: 'text', placeholder: 'e.g. 15 days', defaultValue: '15 days' }
    ],
    generateContent: (answers) => `FORMAL LEGAL NOTICE
(FOR URGENT ATTENTION AND COMPLIANCE)

Date: ${new Date().toLocaleDateString('en-IN')}

To,
${answers.recipientName || '[Recipient Name]'},
${answers.recipientAddress || '[Recipient Address]'}.

Under instructions from my client, ${answers.clientName || '[Your Name]'}, residing at ${answers.clientAddress || '[Your Address]'}, I hereby serve you with this Legal Notice:

1. That my client and you had entered into a transaction/agreement regarding: ${answers.noticeReason || '[Reason for Notice]'}.

2. CHRONOLOGY OF DISPUTE:
${answers.incidentHistory || '[Chronology of what happened]'}

3. BREACH:
That despite repeated reminders, emails, and phone calls, you have intentionally failed to discharge your liability and committed clear breach of contract.

4. DEMAND:
I hereby call upon you to comply with the following demands:
${answers.demand || '[Specific demands]'}
within ${answers.noticePeriod || '15 days'} of receiving this Legal Notice.

5. CONSEQUENCES OF NON-COMPLIANCE:
Please note that if you fail to comply with the demands as stated above, my client will be constrained to initiate appropriate civil and criminal proceedings against you in competent courts of law, entirely at your risk, cost, and consequence.

Copy of this notice is retained in our files for further action.

Yours faithfully,

_______________________
For: ${answers.clientName || '[Sender Name]'}
(Advocate/Authorized Signatory)`
  }
];
