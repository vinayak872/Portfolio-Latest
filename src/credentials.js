const credly = (id) => 'https://www.credly.com/badges/' + id + '/public_url'
const microsoft = (id) =>
  'https://learn.microsoft.com/en-us/users/vinayakkumar-8440/credentials/' + id
const automation = (id) => 'https://certificates.automationanywhere.com/' + id

export const credentials = [
  {
    category: 'Cloud',
    items: [
      [
        'AWS',
        'AWS Certified Cloud Practitioner',
        'Core AWS services, cloud architecture and security fundamentals.',
        credly('62ed512f-2c33-4553-b8b2-1e25a21b11f2'),
      ],
      [
        'AWS',
        'AWS Certified Solutions Architect – Associate (SAA-C03)',
        'Designing resilient, secure AWS applications within a cost budget.',
        credly('c2335609-a7f9-4e65-a7c3-515377075096'),
      ],
      [
        'AWS',
        'AWS Certified CloudOps Engineer – Associate',
        'Automating AWS operations and monitoring cost, security and performance.',
        credly('1f98d3bf-6108-4ffe-9b68-5d66d210c2a3'),
      ],
      [
        'AWS',
        'AWS Certified Data Engineer – Associate',
        'Designing and implementing data pipelines and storage on AWS.',
        credly('d6ecea8f-cfd8-4c98-8b19-85fc1b50eac3'),
      ],
      [
        'Azure',
        'Microsoft Certified: Azure Fundamentals (AZ-900)',
        'Cloud concepts, core Azure services, pricing and support.',
        microsoft('d7eafe32293e6bd0'),
      ],
      [
        'Azure',
        'Microsoft Certified: Azure Administrator Associate',
        'Deploying, managing and monitoring Azure environments.',
        microsoft('9fc83d7713e2e4a4'),
      ],
    ],
  },
  {
    category: 'Multicloud & DevOps',
    items: [
      [
        'Microsoft',
        'Microsoft Certified: DevOps Engineer Expert',
        'Connecting development and operations through continuous delivery.',
        microsoft('3c25cd0f68e853fc'),
      ],
      [
        'GitHub',
        'GitHub Foundations',
        'Version control, branching, pull requests and collaboration in GitHub.',
        microsoft('b59090e41b914faf'),
      ],
      [
        'Aviatrix',
        'Aviatrix Certified Engineer (ACE) – Multicloud Network Associate',
        'Managing networks and infrastructure across cloud providers.',
        credly('940cecba-0229-408b-88ba-7bceef0dbf7f'),
      ],
      [
        'RPA',
        'Automation Anywhere Certified Essentials RPA Professional (Automation 360)',
        'Designing, implementing and deploying robotic process automation.',
        automation('c41c11f9-0a18-45c2-83b4-ef739079226f#acc.7TlkKqNF'),
      ],
      [
        'Automation',
        'Essentials Automation Certification',
        'Identifying business processes that benefit from automation.',
        automation('2149fb3a-abfe-4cbc-832c-057de124ed62#acc.DdXGtT2M'),
      ],
      [
        'Automation',
        'Advanced Automation Certification',
        'Designing complex workflows and improving enterprise processes.',
        automation('766d41ec-36e8-41ff-8733-bb6af75b3dea#acc.Rm0XUVhg'),
      ],
    ],
  },
  {
    category: 'Data & Platforms',
    items: [
      [
        'MongoDB',
        'MongoDB Associate Developer',
        'Developing MongoDB applications with the MERN stack.',
        credly('2b9b52be-c564-4302-952e-bb97a6ec3d12'),
      ],
      [
        'MongoDB',
        'MongoDB Associate Database Administrator',
        'Deploying, securing and tuning MongoDB databases.',
        credly('e79632eb-44ad-4f67-9f29-704cfd0ab803'),
      ],
      [
        'Oracle',
        'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
        'AI concepts, Oracle Cloud AI services and enterprise applications.',
        'https://catalog-education.oracle.com/ords/certview/sharebadge?id=D8266F6D8A7AA7CB9644BBF1BB063C2C0D44808D0D72F55E3DE6B30A97A99BED',
      ],
      [
        'ServiceNow',
        'ServiceNow CIS – Data Foundations',
        'Configuration Management Database (CMDB) and Common Service Data Model (CSDM).',
        credly('152f6b6c-35ab-4e6d-b646-21218f66ce5c'),
      ],
      [
        'Language',
        'Linguaskill Certificate',
        'English language proficiency for professional communication.',
        'https://drive.google.com/file/d/1gXB6Cu-XCtX-5pVAj5fup0KsmNUVqt_p/view',
      ],
    ],
  },
]
