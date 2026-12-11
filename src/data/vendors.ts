export type VendorService =
  | 'Integration & Interface Services'
  | 'Migration from Other Engines'
  | 'Cloud Hosting'
  | 'Managed Support'
  | 'Custom Development'
  | 'Training';

export interface Vendor {
  name: string;
  /** The vendor's home page. Used by the homepage logo strip. */
  url: string;
  /**
   * Optional deep link for the Commercial Support listing, when a vendor keeps a
   * page specifically about their OIE offering. Falls back to `url`.
   */
  listingUrl?: string;
  /**
   * Optional further sites the vendor asked to be listed, such as a regional
   * site. Each is shown as its own link after the main one.
   */
  otherSites?: { label: string; url: string }[];
  logo: string;
  tagline: string;
  description: string;
  regions: string;
  /** Country of the vendor's headquarters. Listed on /support/. */
  country: string;
  languages: string;
  services: VendorService[];
}

export const vendors: Vendor[] = [
  {
    name: 'BrightCodeCompany',
    url: 'https://brightcodecompany.com/',
    logo: '/images/vendors/brightcode.png',
    tagline:
      "Plugin development and custom integrations with deep expertise in OIE's internals.",
    description:
      "BrightCodeCompany excels in Mirth Connect/OIE plugin development, offering specialized solutions for custom integrations. Our expertise in Eclipse Open Integration Engine's internals ensures a seamless and efficient integration process, making us your reliable partner for tailored and high-quality solutions.",
    regions: 'HQ in Estonia, operates globally',
    country: 'Estonia',
    languages: 'English, Estonian',
    services: [
      'Integration & Interface Services',
      'Migration from Other Engines',
      'Cloud Hosting',
      'Managed Support',
      'Custom Development',
    ],
  },
  {
    name: 'Technicise',
    url: 'https://technicise.com/',
    logo: '/images/vendors/technicise.png',
    tagline:
      'Healthcare technology specialists in interoperability standards, EHR/EMR integration, and cloud-based enterprise software.',
    description:
      'Technicise Software & Technologies Pvt Ltd is a Healthcare Technology company specialized in Healthcare Platform development, Healthcare Data Interoperability standards implementation, EHR & EMR integration along with cloud-based enterprise software development & integration.',
    regions: 'HQ in India, offices in Germany and USA. Operates globally',
    country: 'India',
    languages: 'English, German, French, Hindi, Bengali',
    services: [
      'Integration & Interface Services',
      'Migration from Other Engines',
      'Cloud Hosting',
      'Managed Support',
      'Custom Development',
      'Training',
    ],
  },
  {
    name: 'Diridium Technologies',
    url: 'https://diridium.com',
    logo: '/images/vendors/diridium.png',
    tagline:
      'Implementation and support for Mirth Connect, OIE, and BridgeLink on AWS, Azure, or on-premises.',
    description:
      'Diridium Technologies provides support and implementation of Mirth Connect, Eclipse Open Integration Engine and BridgeLink. We specialize in using your infrastructure whether that be AWS, Azure or on-premises.',
    regions: 'HQ in USA. Global subject to language constraints',
    country: 'United States',
    languages: 'English',
    services: [
      'Integration & Interface Services',
      'Migration from Other Engines',
      'Cloud Hosting',
      'Managed Support',
      'Custom Development',
    ],
  },
  {
    name: 'NovaMap Health',
    url: 'https://www.novamap.health/',
    logo: '/images/sponsors/novamap.svg',
    tagline:
      'Tackling the hardest healthcare interoperability challenges with reusable, standards-based components.',
    description:
      "NovaMap Health's mission is to simplify healthcare integration. Our tools tackle some of the most complex integration challenges. Poor integration of healthcare IT systems blights lives through poorer health outcomes. The best way forward to improve healthcare integration rests with reusable, standards-based components.",
    regions: 'HQ in England, operates globally',
    country: 'United Kingdom',
    languages: 'English',
    services: ['Cloud Hosting', 'Managed Support'],
  },
  {
    name: 'Meditecs',
    url: 'https://www.meditecs.com/',
    logo: '/images/vendors/meditecs.webp',
    tagline:
      'Spain-based interoperability leader processing 100M+ patient records monthly. Makers of Meditecs Smart Connect, an OIE-compatible integration engine.',
    description:
      "Meditecs, a Spain-based leader in healthcare interoperability solutions since 2009, processes over 100 million patient records per month and provides services to leading healthcare institutions and technology providers across Europe, the UK, the US, and Asia. Flagship products include Meditecs Smart Connect (advanced integration engine 100% compatible with Mirth Connect/OIE), DICOMPath, and ASTM Extension. Organizations like Abbott, NHS, and Quirón trust Meditecs to integrate medical technologies securely, efficiently, and in compliance with HL7, FHIR, and DICOM. ISO and ENS (High Level) certified.",
    regions: 'HQ in Spain, operates globally',
    country: 'Spain',
    languages: 'English, Spanish',
    services: [
      'Integration & Interface Services',
      'Migration from Other Engines',
      'Cloud Hosting',
      'Managed Support',
      'Custom Development',
      'Training',
    ],
  },
  {
    name: 'David Labs',
    url: 'https://www.davidlabs.ca/',
    logo: '/images/vendors/davidlabs.png',
    tagline:
      'Canadian consultancy with an extensive pool of Mirth/BridgeLink/OIE consultants and trainers. Free initial consultation.',
    description:
      'David Labs is a Delaware LLC headquartered in Canada with an extensive pool of Mirth Connect, BridgeLink, and OIE consultants and trainers available at lower cost. Our consulting vertical offers a free initial consultation call. We also operate a products vertical delivered in parallel.',
    regions: 'HQ in Canada, operates in North America, India, and Dubai',
    country: 'Canada',
    languages: 'English',
    services: [
      'Integration & Interface Services',
      'Migration from Other Engines',
      'Custom Development',
      'Training',
    ],
  },
  {
    name: 'Taction Software',
    url: 'https://www.tactionsoft.com/',
    logo: '/images/vendors/taction.webp',
    tagline:
      '20+ years of healthcare IT expertise delivering HIPAA-compliant integrations across HL7, FHIR, and XDS.',
    description:
      'Taction Software brings 20+ years of healthcare IT expertise to Eclipse Open Integration Engine and Mirth Connect projects. We specialize in custom interface development, EHR/EMR integrations, secure data exchange, and HIPAA-compliant workflows. Deep understanding of HL7, FHIR, and XDS ensures reliable, audit-ready integration solutions for hospitals, clinics, and healthtech startups. From legacy engine migration to plugin development and long-term managed support, Taction is your trusted partner for scalable and future-proof integration projects.',
    regions: 'HQ in USA, clients across North America, Europe, and Asia',
    country: 'United States',
    languages: 'English',
    services: [
      'Integration & Interface Services',
      'Migration from Other Engines',
      'Cloud Hosting',
      'Managed Support',
      'Custom Development',
    ],
  },
  {
    name: 'Converge Health',
    url: 'http://www.convergehealth.com.au/',
    otherSites: [{ label: 'UK site', url: 'https://www.convergehealth.co.uk/' }],
    logo: '/images/vendors/converge.png',
    tagline:
      'Australian specialist in digital health and integration engine services across Mirth Connect, OIE, Rhapsody, and IRIS for Health.',
    description:
      'Converge Health delivers specialised digital health and integration engine services, with proven experience in platforms such as Mirth Connect, Eclipse Open Integration Engine, Rhapsody, and InterSystems IRIS for Health. Headquartered in Australia, we serve clients across Asia-Pacific, Europe, the Middle East, and the United Kingdom. As a trusted partner for seamless interoperability, engine migration, and interface development, we help healthcare organisations connect systems, streamline workflows, and enhance patient outcomes.',
    regions: 'HQ in Australia, operates across APAC, Europe, Middle East, UK',
    country: 'Australia',
    languages: 'English, Filipino, Hindi',
    services: [
      'Integration & Interface Services',
      'Migration from Other Engines',
      'Cloud Hosting',
      'Managed Support',
      'Custom Development',
      'Training',
    ],
  },
  {
    name: 'Saga IT',
    url: 'https://saga-it.com',
    listingUrl: 'https://saga-it.com/services/open-integration-engine',
    logo: '/images/vendors/saga.png',
    tagline:
      'US healthcare integration engineers for OIE and Mirth Connect: migration, channel development and 24/7 support. Makers of MirthSync.',
    description:
      'Saga IT is a US healthcare integration and software firm, founded in 2016. We help organizations run Eclipse Open Integration Engine in production: migration from Mirth Connect, channel and code-template development, upgrades, cloud and on-premise deployment, 24/7 managed support, and training.\n\n' +
      'We build and maintain MirthSync, the open-source (EPL-1.0) tool that puts OIE and Mirth Connect configuration under version control, with a VS Code extension and an engine plugin. We also publish OIE Docker images (sagait/engine) and OpenShare, a browser-based administration and data-exchange platform that runs on OIE.',
    regions: 'HQ in USA (Eastern Time), operates globally',
    country: 'United States',
    languages: 'English, Spanish',
    services: [
      'Integration & Interface Services',
      'Migration from Other Engines',
      'Cloud Hosting',
      'Managed Support',
      'Custom Development',
      'Training',
    ],
  },
  {
    name: 'CaboLabs Health Informatics',
    url: 'https://cabolabs.com/',
    logo: '/images/vendors/cabolabs.png',
    tagline:
      'Clinical data is for life. Isolated data silos are the enemy. CaboLabs enables health information to flow and survive beyond systems, vendors, and generations of technology.',
    description:
      'CaboLabs Health Informatics, founded in Uruguay in 2012 by Pablo Pazos Gutierrez, specializes in health information systems, healthcare standards, and interoperability. The team brings deep expertise in openEHR, HL7 v2.x, CDA, and FHIR, and has trained more than 200 professionals on Mirth Connect across 15+ countries. CaboLabs delivers integration and interface services, engine migration, cloud hosting, managed support, custom development, and training for healthcare organizations worldwide, working with customers rather than simply for them.',
    regions: 'HQ in Uruguay, operates worldwide',
    country: 'Uruguay',
    languages: 'Spanish, English',
    services: [
      'Integration & Interface Services',
      'Migration from Other Engines',
      'Cloud Hosting',
      'Managed Support',
      'Custom Development',
      'Training',
    ],
  },
  {
    name: 'Globalesm',
    url: 'https://www.globalesm.com/',
    logo: '/images/vendors/globalesm.png',
    tagline:
      'Healthcare technology consulting and custom software development for integrations and interoperability across HL7, FHIR, and EDI.',
    description:
      "Globalesm, Inc is a healthcare technology consulting and software development company specializing in healthcare integrations, interoperability, and custom software solutions. The team works across HL7, FHIR, EDI transactions, APIs, cloud technologies, and enterprise applications, helping healthcare organizations and technology partners streamline data exchange, improve operational efficiency, and implement reliable, secure solutions.",
    regions: 'HQ in USA, operates worldwide',
    country: 'United States',
    languages: 'English, Spanish, Italian',
    services: [
      'Integration & Interface Services',
      'Migration from Other Engines',
      'Cloud Hosting',
      'Managed Support',
      'Custom Development',
      'Training',
    ],
  },
  {
    name: 'SYSNET International',
    url: 'https://www.sysnetint.com',
    logo: '/images/vendors/sysnet.png',
    tagline:
      'Professional services and managed support for OIE-based interfaces, from the team behind OpenEMPI.',
    description:
      'SYSNET International provides professional services and managed support to organizations using Eclipse Open Integration Engine as part of an OpenEMPI deployment. SYSNET is the company behind OpenEMPI, a master patient/entity index that matches, deduplicates, and links records across systems. The team helps customers implement, configure, operate, and support OIE-based interfaces alongside OpenEMPI, covering interface development, HL7 and healthcare-system integration, architecture and design assessments, custom development, performance testing and tuning, data transformation, and ongoing managed support.',
    regions: 'HQ in USA, operates worldwide',
    country: 'United States',
    languages: 'English',
    services: [
      'Integration & Interface Services',
      'Managed Support',
      'Custom Development',
    ],
  },
  {
    name: 'CENS',
    url: 'https://cens.cl/',
    logo: '/images/vendors/cens.svg',
    tagline:
      'Chilean non-profit digital health center founded by five universities. Interoperability consulting and training in HL7 FHIR and Mirth Connect.',
    description:
      'The Centro Nacional en Sistemas de Información en Salud (CENS) is a Chilean non-profit founded in 2016 by the Universidad de Chile, the Pontificia Universidad Católica de Chile, the Universidad de Concepción, the Universidad de Valparaíso and the Universidad de Talca, with support from CORFO and ANID. Its interoperability team advises health organizations on adopting interoperability standards and implementing health information systems. CENS also trains health and IT professionals from Chile and across Latin America, with courses in HL7 FHIR and a hands-on Mirth Connect workshop on configuring channels, connectors and clinical data flows with HL7 v2, CDA and FHIR.',
    regions: 'HQ in Chile, operates across the Southern Cone of Latin America',
    country: 'Chile',
    languages: 'Spanish, English',
    services: ['Integration & Interface Services', 'Training'],
  },
  {
    name: 'Miriade',
    url: 'https://www.miriade.it/',
    logo: '/images/vendors/miriade.svg',
    tagline:
      'Italian technology partner offering implementation, migration and expert support for OIE and Mirth Connect, from incident recovery to DevOps automation.',
    description:
      'Miriade is an Italian technological partner that has worked with companies to innovate, integrate, and manage their digital platforms. We offer expert support for Eclipse Open Integration Engine, from immediate incident recovery to performance optimization and DevOps automation.\n\n' +
      'Through our R.O.C.E. (Recover, Optimize, Control, Evolve) methodology, we balance security, high performance, and cost control. Miriade delivers expert implementation, migration, and support for Open Integration Engine and Mirth Connect projects.',
    regions: 'HQ in Italy, operates globally',
    country: 'Italy',
    languages: 'Italian, English',
    services: [
      'Integration & Interface Services',
      'Migration from Other Engines',
      'Managed Support',
      'Custom Development',
      'Training',
    ],
  },
  {
    name: 'X Connections',
    url: 'https://x-connections.com/',
    logo: '/images/vendors/xconnections.png',
    tagline:
      'Dutch healthcare integration specialists for OIE, BridgeLink and Mirth Connect, with two-day and online training.',
    description:
      'X Connections empowers healthcare integration with expert support and seamless implementation for Eclipse Open Integration Engine, BridgeLink and Mirth Connect OS, helping you connect systems effortlessly.',
    regions: 'HQ in the Netherlands, serves the European Union',
    country: 'Netherlands',
    languages: 'English, German, Dutch',
    services: [
      'Integration & Interface Services',
      'Migration from Other Engines',
      'Custom Development',
      'Training',
    ],
  },
  {
    name: 'Nirmitee.io',
    url: 'https://nirmitee.io/',
    listingUrl: 'https://nirmitee.io/open-integration-engine-services/',
    logo: '/images/vendors/nirmitee.png',
    tagline:
      'Healthcare integration company for HL7 v2, FHIR and X12. Moves live channels from Mirth Connect to OIE and builds custom OIE plugins and connectors.',
    description:
      'Nirmitee.io is a healthcare software company focused on integration work: HL7 v2, FHIR, X12 and interface engines. For Eclipse Open Integration Engine we build and support channels, and we move live channels from Mirth Connect to OIE. We also build custom OIE plugins and connectors, such as new source and destination connectors, transformer steps and Administrator extensions.\n\n' +
      'Our open-source work for the Mirth and OIE community includes openmirth-console, a browser-based operations console for Mirth Connect, OIE and BridgeLink over the REST API (Apache 2.0), and mirth-connect-cookbook, a collection of channel recipes and transformers (MIT).',
    regions: 'Pune, India (IST) and the United States, serves clients in the US and India',
    country: 'India',
    languages: 'English, Hindi',
    services: [
      'Integration & Interface Services',
      'Migration from Other Engines',
      'Cloud Hosting',
      'Managed Support',
      'Custom Development',
    ],
  },
  {
    name: 'AckHarbor',
    url: 'https://ackharbor.com/',
    logo: '/images/vendors/ackharbor.png',
    tagline: 'Independent US provider of online training for Eclipse Open Integration Engine.',
    description:
      'AckHarbor is an independent provider of online training for Eclipse Open Integration Engine. It is owned and operated by DaRider Tech LLC in the United States.\n\n' +
      'Free and paid online lessons for Eclipse Open Integration Engine 4.7.0 at ackharbor.com. We work with synthetic test data only and never ask for patient data.',
    regions: 'HQ in USA (Eastern Time), serves clients in the United States remotely',
    country: 'United States',
    languages: 'English',
    services: ['Training'],
  },
];
