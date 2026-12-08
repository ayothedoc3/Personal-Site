// SPDX-License-Identifier: Apache-2.0
//
// Synthetic Nigerian clinical notes. Every person, number, and address is invented.
// The 555 subscriber digits are there so the phones are obviously examples.
// There is no real patient in this file.
//
// Gold spans are what a reviewer would remove before the note left the hospital:
//   NAME     a person, including an honorific stuck to the name. "Patient:" is not part of the span.
//   DATE     a calendar date. NG-16 also marks two relative dates the rules do not parse.
//            Ages, durations ("3 days"), and clock times are not dates.
//   PHONE    the digits and their separators, not the word "Phone".
//   EMAIL    the mailbox only.
//   ADDRESS  a street address, including area and city. A bare city is marked only when
//            the note gives it as the residence and records no street. Facility names are not addresses.
//   MRN      hospital, folder, card, or file number, not its label.
//   ID       NHIS, NIN, or insurance/member number, not its label.
//   SSN      two invented US identifiers in the travel-clinic notes.
//   ZIP      a postal code.
// Drug names, lab values, wards, and hospital names are not gold.

import { isPhiLabel, type Entity, type PhiLabel } from "../src/types.ts"

export interface GoldNote {
  id: string
  text: string
  entities: Entity[]
}

const MARKER = /\{\{([A-Z]+):([\s\S]*?)\}\}/g

function expand(id: string, marked: string): GoldNote {
  const entities: Entity[] = []
  let text = ""
  let cursor = 0
  for (const match of marked.matchAll(MARKER)) {
    const index = match.index ?? 0
    const label = match[1] ?? ""
    const value = match[2] ?? ""
    if (!isPhiLabel(label)) throw new Error(`${id} has unknown label ${label}`)
    text += marked.slice(cursor, index)
    const start = text.length
    text += value
    entities.push({ start, end: start + value.length, label: label as PhiLabel, text: value })
    cursor = index + match[0].length
  }
  text += marked.slice(cursor)
  if (text.includes("{{")) throw new Error(`${id} has an unparsed marker`)
  return { id, text, entities }
}

const MARKED: readonly { id: string; marked: string }[] = [
  {
    id: "NG-01",
    marked: `OUTPATIENT DISCHARGE NOTE
Lagos University Teaching Hospital, Idi-Araba

Patient: {{NAME:Adaeze Okonkwo}}    Hospital No: {{MRN:LUTH/555/10428}}
DOB: {{DATE:14 March 1988}}    Sex: Female    NHIS: {{ID:4482917630}}
Address: {{ADDRESS:14 Allen Avenue, Ikeja, Lagos}}
Phone: {{PHONE:+234 803 555 0142}}    Email: {{EMAIL:adaeze.okonkwo@example.com}}
Postal code: {{ZIP:100001}}

{{NAME:Adaeze Okonkwo}} is a 38-year-old trader.
c/o polyuria and headaches for 3 months.
O/E: BP 148/92 mmHg, RBS 11.4 mmol/L, Hb 11.2 g/dL, platelets 250000.
Diagnosis: Type 2 diabetes mellitus and hypertension.
Rx: metformin 500mg BD, amlodipine 10mg daily.
Seen by: {{NAME:Dr Funke Adewole}} on {{DATE:02/11/2026}}.
{{NAME:Mrs Okonkwo}} was counselled. Review {{DATE:20 November 2026}}.
Next of kin: {{NAME:Mr Chinedu Okonkwo}}, phone {{PHONE:0816 555 0133}}.`,
  },
  {
    id: "NG-02",
    marked: `SICKLE CELL CLINIC
Federal Medical Centre, Akure

Patient: {{NAME:Tunde Bakare}}    Folder No: {{MRN:FMC/AKR/55521}}
DOB: {{DATE:07/08/2004}}    NHIS No: {{ID:NHG-555-22918}}
Address: {{ADDRESS:22 Oyemekun Road, Akure}}
Mobile: {{PHONE:0701 555 0188}}

Steady state. Last crisis was on {{DATE:12 March 2025}} and was treated as an outpatient.
Hb 8.4 g/dL, no fever. Continue folic acid 5mg daily and hydroxyurea 500mg.
{{NAME:Mr Bakare}} plays football and was advised to keep fluids up.
Clerked by: {{NAME:Dr Yetunde Adebisi}}    Date: {{DATE:4 May 2026}}.`,
  },
  {
    id: "NG-03",
    marked: `ANTENATAL BOOKING
University of Abuja Teaching Hospital, Gwagwalada

Patient's name: {{NAME:Fatima Abdullahi}}
Hospital Number: {{MRN:UATH/24/55503}}
DOB: {{DATE:19.04.1996}}    LMP: {{DATE:12/01/2026}}    EDD: {{DATE:19/10/2026}}
Address: {{ADDRESS:Plot 7, Gana Street, Maitama, Abuja}}
Phone: {{PHONE:+234 (0) 809 555 0164}}
NHIS: {{ID:221/555/9081}}    Gravida 2 para 1.

Booking BP 110/70 mmHg, PCV 32%, genotype AA, RVS non-reactive.
Husband: {{NAME:Alhaji Ibrahim Abdullahi}}, {{PHONE:+234 805 555 0190}}.
{{NAME:Mrs Abdullahi}} will deliver at this hospital unless referred.
Midwife: {{NAME:Hajia Halima Suleiman}}.`,
  },
  {
    id: "NG-04",
    marked: `EMERGENCY NOTE
Lagos University Teaching Hospital

Patient: {{NAME:Emeka Nwosu}}    Card No: {{MRN:LUTH/EM/55577}}
Brought by {{NAME:Ngozi Nwosu}} (sister) after a motorcycle collision on {{DATE:3 June 2026}}.
Address: {{ADDRESS:16 Bode Thomas Street, Surulere, Lagos}}
Sister's phone: {{PHONE:0809 555 0144}}

GCS 15, BP 100/70 mmHg, pulse 112. Laceration of the left leg, no head injury.
Tetanus toxoid given. Wound dressed. X-ray requested.
Seen by: {{NAME:Dr Chika Obi}} at 21:40.
Review the wound on {{DATE:6 June 2026}}.`,
  },
  {
    id: "NG-05",
    marked: `REFERRAL LETTER

{{DATE:9 September 2026}}

Dear Colleague,

Please see {{NAME:Olumide Balogun}}, hospital number {{MRN:LUTH/555/22019}}, a 51-year-old teacher with a right cataract.
He lives at {{ADDRESS:3 Adeola Odeku Street, Victoria Island, Lagos}}.
Phone {{PHONE:+234 802 555 0171}}. Email {{EMAIL:o.balogun@example.com}}.
NHIS number {{ID:5541902281}}.

Visual acuity 6/60 on the right. Blood pressure today 138/86 mmHg. Not diabetic.
I would be grateful if your clinic could take him over.

Yours sincerely,
{{NAME:Dr Funke Adewole}}
Lagos University Teaching Hospital`,
  },
  {
    id: "NG-06",
    marked: `NIGHT REPORT
WARD B3

PATIENT: {{NAME:CHIOMA EZE}}
HOSPITAL NO: {{MRN:AKTH-555910}}
DOB: {{DATE:22/09/1979}}
ADDRESS: {{ADDRESS:8 HOSPITAL ROAD, ALAGBAKA, AKURE}}
PHONE: {{PHONE:08035550188}}

CONDITION: STABLE OVERNIGHT. SLEPT. NO FEVER.
BP 126/78 mmHg. URINE OUTPUT GOOD.
{{NAME:MRS EZE}} ASKED ABOUT DISCHARGE.
SIGNED BY: {{NAME:DR CHIKA OBI}} ON {{DATE:11/01/2026}}.`,
  },
  {
    id: "NG-07",
    marked: `HIV CLINIC FOLLOW UP

Patient: {{NAME:Blessing Essien}}    Folder No: {{MRN:NIMR/555/0142}}
DOB: {{DATE:2 Feb 1990}}    NHIS ID: {{ID:4482001555}}
Address: {{ADDRESS:12 Association Avenue, Ilupeju, Lagos}}
Phone: {{PHONE:0813 555 0104}}

Known RVD, on TLD one tablet nocte since {{DATE:2022-04-18}}.
Last viral load below 50 copies/mL on {{DATE:15 January 2026}}. CD4 not repeated.
No cough. Weight 62 kg.
{{NAME:Ms Essien}} missed pharmacy in March and was counselled on adherence.
Next refill {{DATE:14th July, 2026}}. Clinician: {{NAME:Dr Ifeanyi Okeke}}.`,
  },
  {
    id: "NG-08",
    marked: `PAEDIATRIC NOTE
State Specialist Hospital, Akure

Patient: {{NAME:Kehinde Alabi}}    Age: 4 years    Card No: {{MRN:SSH/AKR/5552}}
Mother: {{NAME:Titilayo Alabi}}    Phone: {{PHONE:+234 803 555 0191}}
Address: {{ADDRESS:No. 5 Hospital Road, Alagbaka, Akure}}

Fever for 2 days, not drinking well. Temperature 38.6 C.
Malaria parasite positive. PCV 30%. No neck stiffness.
Plan: artemether-lumefantrine by weight, paracetamol.
{{NAME:Mrs Alabi}} understands the danger signs.
Seen by: {{NAME:Dr Babatunde Falana}}    {{DATE:28/08/2026}}.`,
  },
  {
    id: "NG-09",
    marked: `OPERATION NOTE

Patient: {{NAME:Samuel Adeyemi}}    MRN: {{MRN:LUTH/SX/55540}}
DOB: {{DATE:11/11/1982}}    Date of surgery: {{DATE:2026-05-02}}
Address: {{ADDRESS:41 Ikorodu Road, Fadeyi, Lagos}}    Phone: {{PHONE:0802 555 0166}}

Emergency appendicectomy. Inflamed appendix, not perforated. Blood loss about 50 mL.
Post-op: sips after 6 hours. Cefuroxime and metronidazole.
Surgeon: {{NAME:Prof. Ibrahim Yusuf}}. Anaesthetist: {{NAME:Dr Amaka Umeh}}.
{{NAME:Mr Adeyemi}} is for review on {{DATE:3 May 2026}}.`,
  },
  {
    id: "NG-10",
    marked: `RADIOLOGY REQUEST

Name: {{NAME:Zainab Lawal}}
Hospital No: {{MRN:UATH/XR/55512}}
DOB: {{DATE:30 June 1974}}    Ward: Female medical
Address: {{ADDRESS:6 Ibrahim Babangida Way, Maitama, Abuja}}
Clinical details: cough for 6 weeks. RVS non-reactive on {{DATE:01/02/2026}}.
Examination requested: chest radiograph.
Requested by {{NAME:Dr Musa Garba}} on {{DATE:18 August 2026}}. Phone {{PHONE:0902 555 0110}}.`,
  },
  {
    id: "NG-11",
    marked: `LAB FOLLOW UP

Patient: {{NAME:Yusuf Danjuma}}    Folder No: {{MRN:FMC/555883}}    DOB: {{DATE:5/6/1958}}
Fasting glucose 6.1 mmol/L, creatinine 96 umol/L, potassium 4.1 mmol/L.
No change to lisinopril 10mg daily. Repeat the renal panel on {{DATE:1 September 2026}}.
Phone {{PHONE:+2348035550177}}.
Address: {{ADDRESS:9 Adekunle Fajuyi Road, Ado-Ekiti}}.
He is staying with his son for now. Son: {{NAME:Sani Danjuma}}.`,
  },
  {
    id: "NG-12",
    marked: `PHARMACY MESSAGE

To {{NAME:Mrs Maryam Usman}} (folder {{MRN:AKTH-555221}}).
Amlodipine 10mg and metformin 1g BD are ready on {{DATE:12/12/2026}}.
Bring member ID {{ID:NHIS-555-01428}}.
WhatsApp {{PHONE:+234 809 555 0122}} or email {{EMAIL:pharmacy.desk@example.org}} if the date is impossible.
Do not stop the tablets after the dizziness reported on {{DATE:1 December 2026}}.`,
  },
  {
    id: "NG-13",
    marked: `REGISTRAR HANDOVER
{{DATE:8 October 2026}}

Patient: {{NAME:Kelechi Obi}}    MRN: {{MRN:LUTH/MED/55590}}    DOB: {{DATE:17/02/1971}}
Day 2 of admission for pneumonia.
Address: {{ADDRESS:27 Lawanson Road, Surulere, Lagos}}
Wife {{NAME:Amaka Obi}} is at the bedside, phone {{PHONE:0806 555 0182}}.
On amoxicillin-clavulanate and clarithromycin. Saturations 96% on air.
{{NAME:Ngozi}} will update the list after the round. Consultant: {{NAME:Dr Adaeze Okafor}}.`,
  },
  {
    id: "NG-14",
    marked: `TRAVEL CLINIC
The American identifier below is invented.

Patient: {{NAME:Ifeoluwa Ogunleye}}    Hospital No: {{MRN:LUTH/TV/55518}}
DOB: {{DATE:03/14/1984}}    SSN: {{SSN:900-45-6789}}
Address: {{ADDRESS:2 Bourdillon Road, Ikoyi, Lagos}}    Postal code: {{ZIP:100001}}
A previous US file used ZIP {{ZIP:90001-5555}}.
Phone: {{PHONE:(415) 555-0199}}    Email: {{EMAIL:ife.ogunleye@example.com}}
Yellow fever vaccine given {{DATE:March 2, 2026}} by {{NAME:Dr Funke Adewole}}.
{{NAME:Ms Ogunleye}} flies on {{DATE:20 March 2026}}.`,
  },
  {
    id: "NG-15",
    marked: `HMO PRE-AUTHORISATION

Member: {{NAME:Obinna Eze}}    Member ID: {{ID:AXA-555-77821}}
NHIS: {{ID:3091555019}}    Hospital No: {{MRN:LUTH/555/77810}}
DOB: {{DATE:25 Dec 1966}}    Phone: {{PHONE:0805 555 0148}}
Address: {{ADDRESS:18 Oba Akran Avenue, Ikeja, Lagos}}
Request: CT brain, outpatient, on {{DATE:2026-07-19}}.
Indication: new left-sided weakness, BP 160/100 mmHg, glucose 7.2 mmol/L.
Requesting clinician {{NAME:Dr Chika Obi}}. A second file lists SSN {{SSN:900-12-3456}} from a 2019 travel form.
Email for the desk: {{EMAIL:preauth@example.com}}.`,
  },
  {
    id: "NG-16",
    marked: `CLINIC NOTE

Patient: {{NAME:Grace Okon}}    Hospital No: {{MRN:FMC/AKR/55560}}
DOB: {{DATE:9/9/1986}}
She was last seen {{DATE:last Tuesday}} and again {{DATE:yesterday}}.
Her sister {{NAME:Ngozi Okeke}} brought the card. They live in {{ADDRESS:Akure}}.
Chief complaint: fever for 3 days. Patient was stable overnight.
BP 120/80 mmHg. Malaria parasite negative.
Plan: observe. Signed by {{NAME:Dr Yetunde Adebisi}}.`,
  },
  {
    id: "NG-17",
    marked: `DISCHARGE AGAINST MEDICAL ADVICE

Patient: {{NAME:Ibrahim Musa}}    MRN: {{MRN:UATH/555/4410}}
DOB: {{DATE:14/02/1970}}    Address: {{ADDRESS:11 Aminu Kano Crescent, Wuse 2, Abuja}}
Phone: {{PHONE:+234 803 555 0108}}    NHIS: {{ID:1905554412}}

Admitted {{DATE:2 April 2026}} with an infected diabetic foot. He understands the risk and is leaving on {{DATE:4 April 2026}}.
{{NAME:Alhaji Musa}} signed the form. Witness: {{NAME:Nurse Hauwa Garba}}.
Continue amoxicillin-clavulanate and daily dressing. Return if the foot swells.`,
  },
  {
    id: "NG-18",
    marked: `ORTHOPAEDIC CLINIC
Federal Medical Centre, Akure

Patient: {{NAME:Efe Omorodion}}    Folder No: {{MRN:FMC/ORT/55533}}
DOB: {{DATE:8th January, 1994}}
Address: {{ADDRESS:15 Hospital Road, Alagbaka, Akure}}
Postcode: {{ZIP:340001}}
Phone: {{PHONE:0810 555 0194}}

Right tibial fracture, 6 weeks in a cast. X-ray shows callus. Cast removed today {{DATE:16/07/2026}}.
{{NAME:Mr Omorodion}} may partial-weight bear. Physiotherapy twice weekly.
Review {{DATE:13 August 2026}} with {{NAME:Dr Samuel Adeyemi}}.`,
  },
  {
    id: "NG-19",
    marked: `TB CLINIC

Patient: {{NAME:Aisha Bello}}    Card No: {{MRN:DOTS/LG/55508}}
DOB: {{DATE:21/03/1993}}    Address: {{ADDRESS:5 Ojuelegba Road, Yaba, Lagos}}
Phone: {{PHONE:0708 555 0130}}    Treatment supporter: {{NAME:Mallam Yusuf Bello}}, {{PHONE:0803 555 0130}}.

Pulmonary TB, month 3 of RHZE then RH. Sputum converted on {{DATE:2 February 2026}}.
Weight 54 kg. No jaundice. Next drug pickup {{DATE:2 May 2026}}.
Nurse: {{NAME:Mrs Funmilayo Ogundimu}}.`,
  },
  {
    id: "NG-20",
    marked: `LABOUR WARD ADMISSION

Patient: {{NAME:Chiamaka Igwe}}    Hospital No: {{MRN:LUTH/OB/55564}}
DOB: {{DATE:1998-12-05}}    NHIS: {{ID:6621555094}}
Address: {{ADDRESS:20 Adelabu Street, Surulere, Lagos}}
Husband: {{NAME:Mr Obinna Igwe}}    Phone: {{PHONE:+234 806 555 0175}}

Admitted in labour at 39 weeks on {{DATE:7/11/2026}}. Membranes intact. Fetal heart 142.
{{NAME:Mrs Igwe}} wants a companion present. Midwife {{NAME:Hajia Halima Suleiman}} admitted her.
Not a high-risk booking apart from anaemia, Hb 9.8 g/dL.`,
  },
  {
    id: "NG-21",
    marked: `MENTAL HEALTH FOLLOW UP

Patient: {{NAME:Tari Dagogo}}    Folder No: {{MRN:NDUTH/PSY/55514}}
DOB: {{DATE:3/3/1989}}    Phone: {{PHONE:0814 555 0127}}
Address: {{ADDRESS:8 Woji Road, Port Harcourt}}
Next of kin: {{NAME:Mrs Daisy Dagogo}}, {{PHONE:0903 555 0127}}.

Depression, third review. Sleep is better. No suicidal ideas today. Still on sertraline 50mg daily since {{DATE:11 May 2026}}.
Works as a teacher and has told one sister. Review {{DATE:8 June 2026}} or earlier if mood drops.
Seen by {{NAME:Dr Ifeanyi Okeke}}.`,
  },
  {
    id: "NG-22",
    marked: `RENAL CLINIC
National Hospital, Abuja

Patient: {{NAME:Abdullahi Danladi}}    Hospital No: {{MRN:NHA/555/6621}}
DOB: {{DATE:17 August 1955}}    NHIS No: {{ID:NG-555-662190}}
Address: {{ADDRESS:4 Gana Street, Maitama, Abuja}}
Phone: {{PHONE:+234 809 555 0183}}    Email: {{EMAIL:a.danladi@example.com}}

Hypertensive chronic kidney disease. Creatinine 240 umol/L, potassium 4.8 mmol/L, BP 150/92 mmHg.
Not for dialysis today. Low salt diet reinforced with {{NAME:Mr Danladi}} and his daughter {{NAME:Maryam Danladi}}.
Labs were drawn on {{DATE:29/09/2026}}. Next visit {{DATE:27 October 2026}}.
Consultant: {{NAME:Prof. Ibrahim Yusuf}}.`,
  },
  {
    id: "NG-23",
    marked: `WARD ROUND
{{DATE:5 May 2026}}

Patient: {{NAME:Nneka Chukwu}}    MRN: {{MRN:LUTH/555/30012}}    DOB: {{DATE:28/02/1964}}
Address: {{ADDRESS:33 Agege Motor Road, Mushin, Lagos}}    Phone: {{PHONE:0801 555 0155}}

Day 4 after drainage of a breast abscess. Afebrile. Wound clean.
{{NAME:Mrs Chukwu}} will go home tomorrow if the evening review agrees.
House officer: {{NAME:Dr Olamide Ojo}}. Registrar: {{NAME:Dr Amaka Umeh}}. Consultant: {{NAME:Prof. Ibrahim Yusuf}}.`,
  },
  {
    id: "NG-24",
    marked: `CONTACT SHEET

Patient: {{NAME:Halima Suleiman}}    File No: {{MRN:UATH/CT/55599}}
DOB: {{DATE:6.6.2001}}
Address: {{ADDRESS:Plot 12, Gwarinpa Estate, Abuja}}
Phone: {{PHONE:0803 555 0142}}
Backup: {{PHONE:+2348035550177}}
WhatsApp: {{PHONE:+234 (0) 809 555 0164}}
Clinic line she called: {{PHONE:020 5550 1428}}
NHIS: {{ID:7775550142}}
Confirmed on {{DATE:14/08/26}} by {{NAME:Nurse Hauwa Garba}}.`,
  },
  {
    id: "NG-25",
    marked: `TRIAGE

Patient: stable overnight. Chief complaint: headache for 2 days.
No home address was recorded. BP 118/76 mmHg. Glucose 5.4 mmol/L.
Seen by {{NAME:Dr Musa Garba}} on {{DATE:3 March 2026}}.
Old card {{MRN:UATH/555/7700}}. New folder {{MRN:UATH/26/55577}}.
Relative who waited outside: {{NAME:Yusuf}}. He left no phone.`,
  },
  {
    id: "NG-26",
    marked: `RECORDS UPDATE

Name: {{NAME:Chukwudi Igwe}}
NIN: {{ID:55500123456}}
Hospital No: {{MRN:FMC/AKR/55570}}
DOB: {{DATE:19th May, 1981}}
Email: {{EMAIL:c.igwe@example.com}}
Address: {{ADDRESS:10 Oyemekun Road, Akure}}
Phone: {{PHONE:0812 555 0199}}
The old NIN image was unreadable. He brought a second printout of {{ID:55500987654}} which records should not file twice.
Updated by {{NAME:Mrs Funmilayo Ogundimu}} on {{DATE:2026-01-15}}.`,
  },
  {
    id: "NG-27",
    marked: `TRANSFER NOTE

{{NAME:Mr Sunday Adeyemi}} was transferred from Lagos University Teaching Hospital to Federal Medical Centre, Akure on {{DATE:22 July 2026}}.
Home: {{ADDRESS:18 Oba Akran Avenue, Ikeja, Lagos}}, not the hospital grounds.
Hospital No: {{MRN:FMC/AKR/55580}}. NHIS: {{ID:5558011990}}.
Wife {{NAME:Titilayo Adeyemi}} travelled with him. Her phone is {{PHONE:+234 803 555 0119}}.
Accepting doctor: {{NAME:Dr Yetunde Adebisi}}.
{{NAME:Sunday}} had a seizure in 2024 and has been on carbamazepine since.`,
  },
  {
    id: "NG-28",
    marked: `VACCINE CLINIC

Child: {{NAME:Femi Adeyemi}}    DOB: {{DATE:02.02.2024}}    Card No: {{MRN:PHC/IKJ/5553}}
Father: {{NAME:Mr Tunde Adeyemi}}    Phone: {{PHONE:0803 555 0170}}    Other: {{PHONE:+234 805 555 0170}}
Address: {{ADDRESS:7 Allen Avenue, Ikeja, Lagos}}

Pentavalent 3 and oral polio given {{DATE:2 August 2026}}. No fever in the waiting room.
Mother {{NAME:Adaeze Adeyemi}} could not come. Next visit {{DATE:2 September 2026}}.
Nurse: {{NAME:Mrs Funmilayo Ogundimu}}.`,
  },
  {
    id: "NG-29",
    marked: `ENT CLINIC

Patient: {{NAME:Bola Ajayi}}    MRN: {{MRN:LUTH/ENT/55525}}
DOB: {{DATE:13/10/2014}}    Address: {{ADDRESS:4 Hughes Avenue, Yaba, Lagos}}
Mother's phone: {{PHONE:0901 555 0160}}    NHIS: {{ID:ENT5552014}}

Recurrent otitis media. Not febrile today. Right drum dull.
Start amoxicillin for 5 days and review on {{DATE:27 October 2026}}.
{{NAME:Mrs Ajayi}} will do the saline rinses. Clinician {{NAME:Dr Olamide Ojo}} on {{DATE:20/10/2026}}.`,
  },
  {
    id: "NG-30",
    marked: `ANTENATAL RETURN

Patient: {{NAME:Fatima Abdullahi}}    Hospital Number: {{MRN:UATH/24/55503}}
Gestation 28 weeks on {{DATE:10/08/2026}}. BP 116/74 mmHg. PCV 31%. Urine protein negative.
Complains of heartburn. Advised small meals. Not pre-eclamptic.
Lives at {{ADDRESS:Plot 7, Gana Street, Maitama, Abuja}}. Phone unchanged {{PHONE:+234 (0) 809 555 0164}}.
{{NAME:Mrs Abdullahi}} asked about travel to Kano. Advised against a long road trip.
Next visit {{DATE:7 September 2026}} with {{NAME:Hajia Halima Suleiman}}.`,
  },
  {
    id: "NG-31",
    marked: `STROKE REHABILITATION

Patient: {{NAME:Chief Oluwaseun Ajayi}}    MRN: {{MRN:LUTH/NEU/55546}}
DOB: {{DATE:4/4/1948}}    Address: {{ADDRESS:1 Bourdillon Road, Ikoyi, Lagos}}
Son: {{NAME:Mr Olumide Ajayi}}    Phone: {{PHONE:+234 802 555 0148}}    Email: {{EMAIL:olumide.ajayi@example.com}}

Left hemiparesis, day 12. Speech improving. BP 142/84 mmHg on amlodipine and losartan.
Physiotherapy daily. {{NAME:Chief Ajayi}} stood with two people today, {{DATE:19 June 2026}}.
Discharge planning for {{DATE:3 July 2026}} if home support is confirmed.
Team: {{NAME:Dr Musa Garba}} and {{NAME:Prof. Ibrahim Yusuf}}.`,
  },
  {
    id: "NG-32",
    marked: `ADMISSION SLIP
Patient: {{NAME:Sani Abubakar}}    MRN: {{MRN:FMC/555100}}    DOB: {{DATE:1/2/1952}}    Phone: {{PHONE:0803 555 0101}}    Address: {{ADDRESS:4 Oba Adesida Road, Akure}}    NHIS: {{ID:5551001952}}    Date: {{DATE:8/12/2026}}`,
  },
]

export const NOTES: readonly GoldNote[] = MARKED.map((note) => expand(note.id, note.marked))
