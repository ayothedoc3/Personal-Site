// Public-source copy for /ai-readiness. Every figure, date and case below was
// checked against the linked page on 2026-12-10. Do not add a number that is
// not in this file.

export const FIGURES_CHECKED_ON = "2026-12-10"
export const FIGURES_CHECKED_ON_LABEL = "10 December 2026"

export type SourceRef = {
  id: string
  name: string
  date: string
  href: string
}

export const sources = {
  woltersRelease: {
    id: "wolters-release",
    name: "Wolters Kluwer Health",
    date: "22 January 2026",
    href: "https://www.wolterskluwer.com/en/news/wolters-kluwer-survey-finds-broad-presence-of-unsanctioned-ai-tools-in-hospitals-and-health-systems",
  },
  woltersReport: {
    id: "wolters-report",
    name: "Wolters Kluwer Health, Shadow AI report",
    date: "Survey conducted December 2025",
    href: "https://assets.contenthub.wolterskluwer.com/api/public/content/shadow-ai-a-hidden-risk-to-healthcare-pdf",
  },
  eurostat: {
    id: "eurostat",
    name: "Eurostat, Statistics Explained",
    date: "Data extracted December 2025",
    href: "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Use_of_artificial_intelligence_in_enterprises",
  },
  vdaiNews: {
    id: "vdai-news",
    name: "State Data Protection Inspectorate of Lithuania (VDAI)",
    date: "26 June 2026",
    href: "https://vdai.lrv.lt/lt/naujienos/bendrovei-uz-asmens-duomenu-saugumo-pazeidimus-skirta-bauda-5Bk/",
  },
  vdaiDecision: {
    id: "vdai-decision",
    name: "VDAI decision No. 3R-1143",
    date: "19 June 2026",
    href: "https://vdai.lrv.lt/public/canonical/1782465015/1462/2026-06-19%20sprendimas%20Nr.%203R-1143%20%282.13-1.E%29.pdf",
  },
  dpcIreland: {
    id: "dpc-ireland",
    name: "Data Protection Commission of Ireland",
    date: "10 June 2026",
    href: "https://www.dataprotection.ie/en/dpc-guidance/decisions/inquiry-midlands-regional-hospital-tullamore",
  },
  uodo: {
    id: "uodo",
    name: "Polish Personal Data Protection Office (UODO)",
    date: "30 June 2025",
    href: "https://uodo.gov.pl/en/553/1976",
  },
  edpbItaly: {
    id: "edpb-italy",
    name: "European Data Protection Board, summarizing the Italian DPA",
    date: "Decision of 7 October 2026",
    href: "https://www.edpb.europa.eu/news/italian-dpa-fines-radiology-centre-and-it-provider-a-combined-eur-28-000-for-exposing-patient_en",
  },
  garante: {
    id: "garante",
    name: "Garante per la protezione dei dati personali",
    date: "7 October 2026",
    href: "https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/10311455",
  },
  aiActDesk: {
    id: "ai-act-desk",
    name: "European Commission, AI Act Service Desk",
    date: "Consulted 10 December 2026",
    href: "https://ai-act-service-desk.ec.europa.eu/en/ai-act/faq/when-does-ai-act-go-effect-what-its-timeline-implementation",
  },
  omnibusNews: {
    id: "omnibus-news",
    name: "European Commission, Shaping Europe’s digital future",
    date: "27 July 2026",
    href: "https://digital-strategy.ec.europa.eu/en/news/ai-omnibus-enters-force",
  },
  omnibusLaw: {
    id: "omnibus-law",
    name: "Regulation (EU) 2026/1744, Digital Omnibus on AI",
    date: "8 July 2026, in force 27 July 2026",
    href: "https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng",
  },
  ehds: {
    id: "ehds",
    name: "Regulation (EU) 2025/327, European Health Data Space",
    date: "Official Journal 5 March 2025",
    href: "https://eur-lex.europa.eu/eli/reg/2025/327/oj/eng",
  },
  nis2Page: {
    id: "nis2-page",
    name: "European Commission, NIS2 policy page",
    date: "Consulted 10 December 2026",
    href: "https://digital-strategy.ec.europa.eu/en/policies/nis2-directive",
  },
  nis2Law: {
    id: "nis2-law",
    name: "Directive (EU) 2022/2555 (NIS2)",
    date: "14 December 2022",
    href: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32022L2555",
  },
  gdprCommission: {
    id: "gdpr-commission",
    name: "European Commission, legal grounds for processing",
    date: "Consulted 10 December 2026",
    href: "https://commission.europa.eu/law/law-topic/data-protection/information-business-and-organisations/legal-grounds-processing-data_en",
  },
  mdrCommission: {
    id: "mdr-commission",
    name: "European Commission, harmonised standards for medical devices",
    date: "Applicable from 26 May 2021",
    href: "https://single-market-economy.ec.europa.eu/single-market/goods/european-standards/harmonised-standards/medical-devices_en",
  },
  emaMdr: {
    id: "ema-mdr",
    name: "European Medicines Agency",
    date: "26 May 2021",
    href: "https://www.ema.europa.eu/en/news/medical-device-regulation-comes-application",
  },
  mdcg: {
    id: "mdcg",
    name: "MDCG 2019-11 Rev.1",
    date: "June 2025",
    href: "https://health.ec.europa.eu/document/download/b45335c5-1679-4c71-a91c-fc7a4d37f12b_en?filename=md_mdcg_2019_11_guidance_qualification_classification_software_en.pdf",
  },
} as const satisfies Record<string, SourceRef>

export function daysUntil(isoDate: string, now = new Date()): number {
  const [year, month, day] = isoDate.split("-").map(Number)
  const target = new Date(year, month - 1, day)
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  return Math.round((target.getTime() - today.getTime()) / 86_400_000)
}

export const attemptExamples = [
  {
    attempt: "A clinician pastes patient notes into a free chatbot.",
    control: "An approved tool with a data-processing agreement, and a staff policy that names it.",
  },
  {
    attempt: "An AI scribe writes a dose that was never spoken.",
    control: "A clinician signs the note, and the record keeps a log of what was accepted.",
  },
  {
    attempt: "A vendor’s terms allow the model to train on customer content, including patient data.",
    control: "The contract forbids that use, and someone has actually read the due-diligence file.",
  },
  {
    attempt: "A patient-facing chatbot is pushed to reveal another person’s information.",
    control: "The bot is not given other patients’ records, replies are checked, and a person can see what was said.",
  },
  {
    attempt: "An unvalidated triage tool is used as a medical device, with no MDR conformity work.",
    control: "The intended purpose is written down first, and the tool is not used for triage until that question is answered.",
  },
  {
    attempt: "Staff do clinic work in personal AI accounts.",
    control: "Work stays on an organisation account, and the policy says personal accounts are not for patient information.",
  },
] as const

export const tickerItems = [
  {
    isoDate: "2026-10-07",
    text: "Italian DPA: a radiology centre and its IT provider are fined €28,000 after medical reports could be opened without a login.",
    source: sources.edpbItaly,
  },
  {
    isoDate: "2026-06-26",
    text: "Lithuania: VDAI announces a €450,000 fine for clinic group UAB InMedica after ransomware and missing multi-factor authentication.",
    source: sources.vdaiNews,
  },
  {
    isoDate: "2026-06-10",
    text: "Ireland: the DPC fines the HSE €300,000 over a ransomware attack on a hospital laboratory system.",
    source: sources.dpcIreland,
  },
  {
    isoDate: "2025-06-30",
    text: "Poland: the children’s hospital in Białystok is fined PLN 66,500 after ransomware and a risk analysis that did not start from the people affected.",
    source: sources.uodo,
  },
] as const

export const stats = [
  {
    figure: "17%",
    label: "of US hospital and health-system professionals in the survey admitted using an unauthorised AI tool at work.",
    detail:
      "A further 40% had encountered an unauthorised tool and not used it. The 22 January 2026 press release says nearly 20% admitted using one, and that one in 10 had used an unauthorised tool for a direct patient-care task. This is a United States survey of 518 providers and administrators, conducted by CITE Research for Wolters Kluwer Health in December 2025. It is not a European clinic census.",
    sourceList: [sources.woltersReport, sources.woltersRelease],
  },
  {
    figure: "19.95%",
    label: "of EU enterprises with at least 10 employees used at least one AI technology in 2025.",
    detail:
      "Eurostat’s article covers the NACE sectors in its ICT survey. It is not a count of hospitals or clinics. Large enterprises used AI more often than small ones. The share rose by 6.47 percentage points from 2024.",
    sourceList: [sources.eurostat],
  },
  {
    figure: "12.54 pp",
    label: "was Lithuania’s rise, from 2024 to 2025, in the share of enterprises using AI.",
    detail:
      "Eurostat records that as the third-largest increase in the EU, after Denmark (14.45 percentage points) and Finland (13.45). The figure is for enterprises in the survey, not for clinics.",
    sourceList: [sources.eurostat],
  },
  {
    figure: "70.89%",
    label: "of EU enterprises that had considered AI, and were not using it, cited a lack of relevant expertise.",
    detail:
      "In the same group, 52.52% cited a lack of clarity about the legal consequences, and 48.83% cited concerns about data protection and privacy. Expertise was the most common reason. Legal uncertainty and privacy were the next two.",
    sourceList: [sources.eurostat],
  },
] as const

export const cases = [
  {
    place: "Vilnius",
    title: "Clinic group fined €450,000",
    body: "On 26 June 2026 the State Data Protection Inspectorate announced a €450,000 fine for UAB InMedica. Two inspections were joined. One followed public reporting of unauthorised access to a patient system at UAB Kardiolita, whose rights and obligations InMedica took over on 25 June 2025. The other followed InMedica’s report of a ransomware attack that encrypted data in four systems holding patient and staff information. In both, the inspectorate found that access control and authentication were not adequate: multi-factor authentication was not used for connections over the internet, and access was not limited to authorised people. The decision of 19 June 2026 records the company’s report that the ransomware affected systems holding data on about 383,000 patients and about 10,000 employees. The announcement says the decision can be appealed to a court within one month of service.",
    sourceList: [sources.vdaiNews, sources.vdaiDecision],
  },
  {
    place: "Ireland",
    title: "Hospital laboratory ransomware, €300,000",
    body: "On 10 June 2026 the Data Protection Commission adopted its decision on a ransomware attack against the laboratory information system at Midlands Regional Hospital Tullamore. The breach was detected on 14 November 2018. Attackers encrypted patients’ diagnostic-test data. The Commission fined the Health Service Executive €300,000 for infringements of Articles 5(1)(f) and 32(1) GDPR, reprimanded it, and ordered specified security policies. It also found failures in processor contracts, the record of processing, and the information given to people affected.",
    sourceList: [sources.dpcIreland],
  },
  {
    place: "Italy",
    title: "Radiology reports opened without a login, €28,000",
    body: "On 7 October 2026 the Italian data protection authority fined Centro Radiologico Madonna della Bruna €16,000 and its IT provider, MedStore Saronno, €12,000. Medical reports could be viewed in an ordinary browser, without signing in, by changing the number at the end of the web address. Reports going back to 2020 were still available because automatic deletion had failed. The centre had not adequately overseen the provider, and the provider had not promptly installed an available security patch.",
    sourceList: [sources.edpbItaly, sources.garante],
  },
  {
    place: "Poland",
    title: "Children’s hospital fined PLN 66,500",
    body: "On 30 June 2025 the Polish supervisory authority announced a fine of PLN 66,500 for the L. Zamenhof University Children’s Clinical Hospital in Białystok. Ransomware blocked access to IT systems and affected personal data of about 2,000 employees. The authority said the systems used for patients’ data were not seized. The risk analysis had been written from the hospital’s point of view as an organisation, not from the point of view of the people whose data it held, and the hospital could not show regular tests of its security measures.",
    sourceList: [sources.uodo],
  },
] as const

export type ClockItem = {
  id: string
  title: string
  detail: string
  when: string
  deadline: string | null
  sourceList: SourceRef[]
}

export const clockItems: ClockItem[] = [
  {
    id: "ai-act-start",
    title: "AI Act prohibitions and AI literacy",
    when: "Applying since 2 February 2025",
    deadline: "2025-02-02",
    detail:
      "Chapters I and II have applied since 2 February 2025. Regulation (EU) 2026/1744, in force on 27 July 2026, replaced Article 4. Providers and deployers must take measures to support the AI literacy of staff and other people who operate AI systems for them. The obligation does not require a guaranteed level of literacy for any individual. The Commission and Member States are to help, in particular for smaller firms.",
    sourceList: [sources.aiActDesk, sources.omnibusLaw],
  },
  {
    id: "ai-act-new-bans",
    title: "Further AI Act prohibitions",
    when: "Applying since 2 December 2026",
    deadline: "2026-12-02",
    detail:
      "Article 5(1), points (ba) and (bb), and Article 5(1a) and (1b) apply from 2 December 2026. The Commission describes this part of the Omnibus as a ban on AI systems that generate non-consensual sexually explicit or intimate content, or child sexual abuse material.",
    sourceList: [sources.omnibusLaw, sources.omnibusNews],
  },
  {
    id: "gpai",
    title: "General-purpose AI models and governance",
    when: "Applying since 2 August 2025",
    deadline: "2025-08-02",
    detail: "The AI Act Service Desk states that governance rules and the obligations for general-purpose AI models have applied since 2 August 2025.",
    sourceList: [sources.aiActDesk],
  },
  {
    id: "transparency",
    title: "Transparency and innovation measures",
    when: "Applying since 2 August 2026",
    deadline: "2026-08-02",
    detail:
      "The Service Desk states that Article 50 transparency requirements, and the measures in support of innovation, apply from 2 August 2026, and that this is also when enforcement of the AI Act starts.",
    sourceList: [sources.aiActDesk],
  },
  {
    id: "gdpr-art-9",
    title: "GDPR Article 9, health data",
    when: "In force",
    deadline: null,
    detail:
      "Data concerning health is a special category. Processing is prohibited unless a condition in Article 9 applies. One condition the Commission describes is care or diagnosis under the responsibility of a health professional bound by professional secrecy. Explicit consent is another route, and national law can limit it. A clinic chatbot or a vendor training run does not become lawful just because the tool is useful.",
    sourceList: [sources.gdprCommission],
  },
  {
    id: "mdr",
    title: "MDR, software with a medical purpose",
    when: "Applicable since 26 May 2021",
    deadline: "2021-05-26",
    detail:
      "Regulation (EU) 2017/745 has applied since 26 May 2021. MDCG 2019-11 Rev.1, endorsed guidance revised in June 2025, says software is qualified on its intended purpose, including medical-device artificial intelligence, wherever it runs. Not every program used in a clinic is a medical device. The delay to the AI Act’s high-risk product rules does not switch the MDR off.",
    sourceList: [sources.mdrCommission, sources.emaMdr, sources.mdcg],
  },
  {
    id: "ivdr",
    title: "IVDR, in vitro diagnostic software",
    when: "Date of application 26 May 2022",
    deadline: "2022-05-26",
    detail:
      "The European Medicines Agency stated that Regulation (EU) 2017/746 would apply from 26 May 2022. MDCG 2019-11 Rev.1 covers in vitro diagnostic software as well as MDR software. Later transitional arrangements depend on the device and its certificate. A classification memo records that question. It does not guess a class.",
    sourceList: [sources.emaMdr, sources.mdcg],
  },
  {
    id: "nis2",
    title: "NIS2, cybersecurity in health",
    when: "National measures were to apply from 18 October 2024",
    deadline: "2024-10-18",
    detail:
      "Member States had until 17 October 2024 to transpose Directive (EU) 2022/2555, and NIS2 replaced NIS1 from 18 October 2024. Healthcare is one of the critical sectors. As a rule, medium-sized and large entities in those sectors must take cybersecurity risk-management measures and report significant incidents. Whether a particular clinic is in scope depends on its size and on national law. On 20 January 2026 the Commission proposed amendments. That proposal is not itself a new application date.",
    sourceList: [sources.nis2Page, sources.nis2Law],
  },
  {
    id: "ehds-general",
    title: "European Health Data Space, general application",
    when: "26 March 2027",
    deadline: "2027-03-26",
    detail:
      "Regulation (EU) 2025/327 was published in the Official Journal on 5 March 2025 and enters into force on the twentieth day after publication. Article 105 says the Regulation applies from 26 March 2027, with earlier dates only for specified preparatory duties.",
    sourceList: [sources.ehds],
  },
  {
    id: "annex-iii",
    title: "AI Act high-risk rules, Annex III",
    when: "2 December 2027",
    deadline: "2027-12-02",
    detail:
      "The Digital Omnibus on AI moved Chapter III, Sections 1, 2 and 3, except Article 6(5). For systems that are high-risk under Article 6(2) and Annex III, those sections apply from 2 December 2027. The original date was 2 August 2026. The Omnibus is adopted: Regulation (EU) 2026/1744 entered into force on 27 July 2026.",
    sourceList: [sources.omnibusLaw, sources.aiActDesk, sources.omnibusNews],
  },
  {
    id: "annex-i",
    title: "AI Act high-risk rules for MDR and IVDR products",
    when: "2 August 2028",
    deadline: "2028-08-02",
    detail:
      "For systems that are high-risk under Article 6(1) and Annex I, the same chapter applies from 2 August 2028. The Omnibus still names Regulations (EU) 2017/745 and (EU) 2017/746 among the laws in Section A of that annex. MDR and IVDR duties that already apply are not postponed to this date.",
    sourceList: [sources.omnibusLaw, sources.aiActDesk],
  },
  {
    id: "ehds-secondary",
    title: "EHDS secondary use, and the first priority categories",
    when: "26 March 2029",
    deadline: "2029-03-26",
    detail:
      "Article 105 applies Chapter IV, on secondary use of electronic health data, from 26 March 2029. The same article applies the first group of primary-use priority categories, including patient summaries and e-prescriptions, from that date. Medical images, test results and discharge reports follow on 26 March 2031.",
    sourceList: [sources.ehds],
  },
  {
    id: "public-authorities",
    title: "High-risk systems already in use by public authorities",
    when: "2 August 2030",
    deadline: "2030-08-02",
    detail:
      "Amended Article 111(2) says the AI Act applies to high-risk systems placed on the market or put into service before the Chapter III date only if, from that date, their design changes significantly. Providers and deployers of high-risk systems intended for public authorities must still take the necessary steps to comply by 2 August 2030.",
    sourceList: [sources.omnibusLaw],
  },
]

export const careTabs = [
  {
    id: "inventory",
    label: "AI inventory and shadow AI",
    look: "Which tools people can actually open, including personal accounts, browser add-ons, and bots inside email or the record system. Who uses each one, for what, and whether patient information can be pasted in.",
    good: "A named owner, a stated purpose, and a rule that unlisted tools are not used for health data.",
    limit: "A list of purchased licences is not an inventory of what staff use on a Tuesday afternoon.",
  },
  {
    id: "clinical",
    label: "Clinical validation and human oversight",
    look: "Where an AI draft can change a record, a dose, a triage suggestion or a message to a patient, and which person is accountable for accepting it.",
    good: "The clinician can see the draft, change it, and the system keeps a log of what was accepted.",
    limit: "We do not validate a device, and we do not tell a clinician to trust an output.",
  },
  {
    id: "dpia",
    label: "Data protection and DPIA",
    look: "Whether health data is processed, who the controller and processor are, the basis, how long data is kept, and whether a data-protection impact assessment is required before the tool goes further.",
    good: "A DPIA starter that names the processing, the risks to people, and the questions that are still open.",
    limit: "We do not sign the DPIA. That stays with the controller and, where you have one, the data-protection officer.",
  },
  {
    id: "vendor",
    label: "Vendor and model due diligence",
    look: "The contract, the data-processing terms, whether the vendor may train on customer content, where the data sits, and what happens when the model changes.",
    good: "Training on patient data is refused in the contract unless a separate lawful decision allows it, and a person is named to review vendor changes.",
    limit: "We do not certify the vendor, and a slide from the sales team is not due diligence.",
  },
  {
    id: "classification",
    label: "AI Act and MDR classification",
    look: "The intended purpose in plain language, who the user is, and whether the tool is a general assistant, an Annex III use, or software with a medical or in vitro diagnostic purpose.",
    good: "A memo that says which rules apply, which dates apply, and which questions need a lawyer or a notified body.",
    limit: "We are not a notified body. The memo is not a CE mark and not a conformity assessment.",
  },
  {
    id: "literacy",
    label: "Staff literacy and policy",
    look: "Whether people know which tools are approved, what must not be pasted, and what the current Article 4 asks for: measures that support AI literacy, not a guaranteed score for every person.",
    good: "A short staff policy, and a literacy session built around the tools you actually use.",
    limit: "We do not issue a certificate of AI literacy.",
  },
] as const

export const deliverables = [
  {
    title: "An AI inventory",
    body: "The tools in use, including the ones that never went through procurement, with an owner, a purpose and the kind of data each one can see.",
  },
  {
    title: "A prioritised risk list",
    body: "The paths that can reach a patient or a health record first, written so a leadership meeting can choose what to stop, what to fix and what can wait.",
  },
  {
    title: "An AI Act and MDR classification memo",
    body: "Intended purpose, the AI Act question, and the MDR or IVDR question, with the items that need a lawyer or a notified body marked as such.",
  },
  {
    title: "A DPIA starter",
    body: "The processing, the people affected, the risks and the gaps. It is a starter for the controller. It is not a signed DPIA.",
  },
  {
    title: "A staff AI policy",
    body: "Which tools are approved, which uses are prohibited, and what to do when someone finds a new one.",
  },
  {
    title: "A 30-minute call with leadership",
    body: "We walk through the pack with the people who can decide. The call is part of the check, not a separate sales meeting.",
  },
] as const

export const illustrationRows = [
  {
    topic: "Tools in use",
    before: "No one can list them. Two clinicians mention a personal chatbot.",
    after: "An inventory names each tool, its owner, its purpose and whether health data can reach it.",
  },
  {
    topic: "Clinical draft",
    before: "Scribe text sits in the draft record with no sign-off rule.",
    after: "A named clinician accepts or edits the draft, and the change is logged.",
  },
  {
    topic: "Vendor terms",
    before: "The order form was signed. Nobody has read the training clause.",
    after: "The contract forbids training on patient data, and the open questions are written down.",
  },
  {
    topic: "Intended purpose",
    before: "A triage bot is described as “just a chatbot”.",
    after: "The purpose is written in one paragraph, and the MDR and AI Act questions are assigned.",
  },
  {
    topic: "Staff rule",
    before: "People have been told, in a meeting, to “be careful with AI”.",
    after: "A one-page policy names the approved tools and the uses that are not allowed.",
  },
  {
    topic: "Patient-facing bot",
    before: "There is no record of what the bot told a patient.",
    after: "Replies are logged, other patients’ records are not in the prompt, and a person owns the channel.",
  },
] as const

export const workSteps = [
  {
    step: "01",
    title: "Check",
    body: "Two weeks. The inventory, the risk list, the classification memo, the DPIA starter, the staff policy and the leadership call. We start from tools, purposes and contracts. Do not send patient-identifiable data.",
  },
  {
    step: "02",
    title: "Safe deployment",
    body: "Only for a use the check has bounded. An approved tool, a person who can stop or change the output, and a data path that has been agreed. Where the check says a lawyer, a DPO or a notified body has to go first, deployment waits.",
  },
  {
    step: "03",
    title: "Ongoing oversight",
    body: "The inventory is reopened when a tool, a vendor or a model changes, and when staff start using something that is not on the list. Oversight is a rhythm, not a certificate that expires on a shelf.",
  },
] as const

export const selfCheckQuestions = [
  {
    id: "inventory",
    prompt: "Do you have a written inventory of the AI tools staff actually use, including personal accounts?",
  },
  {
    id: "block",
    prompt: "Are staff kept from putting patient or health data into tools that have no approval and no data-processing agreement?",
  },
  {
    id: "signoff",
    prompt: "Does a named clinician review AI-drafted clinical text before anyone relies on it or files it?",
  },
  {
    id: "purpose",
    prompt: "Is the intended purpose of each clinical AI tool written down, so the AI Act and MDR or IVDR questions can be answered?",
  },
  {
    id: "policy",
    prompt: "Is there a staff policy that names the approved tools and the uses that are not allowed?",
  },
] as const

export const limits = [
  "We do not invent threats, and we do not dress up a generic risk as a finding about your organisation.",
  "We do not claim a certification, a notified-body designation, or a regulatory approval we do not hold.",
  "This work is not legal advice, not a signed DPIA, and not a conformity assessment.",
  "Where a lawyer, a data-protection officer, a clinical safety officer or a notified body is required, we say so and work beside them.",
  "We do not build systems that diagnose or treat a patient on their own.",
] as const

export const faqs = [
  {
    question: "Is the readiness check legal advice?",
    answer:
      "No. It is a practical look at the AI tools in use, the data they can see, and the controls around them. Decisions that belong to a lawyer, a data-protection officer or a notified body are marked for those people. They are not taken by us.",
  },
  {
    question: "Are you a notified body, or a certified AI Act assessor?",
    answer:
      "No. Ayothedoc does not claim a certification or a notified-body status. A classification memo can tell you that a notified body is required. It cannot stand in for one.",
  },
  {
    question: "Will you sign our DPIA or our CE file?",
    answer:
      "No. The check produces a DPIA starter and a classification memo. Signing a DPIA stays with the controller. Conformity assessment stays with the route the MDR, the IVDR or the AI Act actually requires.",
  },
  {
    question: "Do you need patient data to start?",
    answer:
      "No. Do not send patient-identifiable data, credentials or other sensitive personal information in the form or by email. The check starts from the tools, the purposes and the contracts.",
  },
  {
    question: "How is this different from the Pilot Readiness Sprint?",
    answer:
      "The Pilot Readiness Sprint takes one defined use case and, after complete kickoff inputs, aims to deliver a decision-ready pilot plan in five business days. This check takes two weeks and looks across the AI already in use: inventory, risk, classification, a DPIA starter, a staff policy and a leadership call.",
  },
  {
    question: "Where do the numbers on this page come from?",
    answer:
      "Each figure, date and case is taken from a public source that is named and linked under it. They were checked on 10 December 2026. The before-and-after report is an illustration, and it is labelled as one. The self-check score is not a statistic.",
  },
  {
    question: "What does the self-check store?",
    answer:
      "Nothing. The answers stay in the browser tab. They are not uploaded, and the score is not a certification.",
  },
  {
    question: "Who reads the form?",
    answer:
      "A person at Ayothedoc reads the organisation, the concerns and the note, and replies by email. The form is not a medical service and not an emergency line.",
  },
] as const

export const concernOptions = [
  "Shadow AI or personal accounts",
  "An AI scribe or clinical documentation",
  "A patient-facing chatbot",
  "A vendor or a model using patient data",
  "AI Act or MDR classification",
  "A DPIA or a health-data question",
  "Not sure yet",
] as const

export const sourceCatalogue: SourceRef[] = Object.values(sources)
