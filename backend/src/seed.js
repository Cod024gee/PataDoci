const hospitals = [
  {
    id: 'h1',
    name: 'Kenyatta National Hospital',
    county: 'Nairobi',
    type: 'Referral',
    active: true
  },
  {
    id: 'h2',
    name: 'Aga Khan University Hospital',
    county: 'Nairobi',
    type: 'Private',
    active: true
  },
  {
    id: 'h3',
    name: 'Moi Teaching & Referral Hospital',
    county: 'Uasin Gishu',
    type: 'Referral',
    active: true
  }
];

const responders = [
  {
    id: 'r1',
    displayName: 'Dr. Muthoni Njeri',
    type: 'DOCTOR',
    specialty: 'cardiology',
    hospitalId: 'h1',
    channels: ['APP'],
    active: true
  },
  {
    id: 'r2',
    displayName: 'Dr. Achieng Otieno',
    type: 'DOCTOR',
    specialty: 'dermatology',
    hospitalId: 'h2',
    channels: ['APP'],
    active: true
  },
  {
    id: 'r3',
    displayName: 'Dr. Wanjiku Kamau',
    type: 'DOCTOR',
    specialty: 'pulmonology',
    hospitalId: 'h1',
    channels: ['APP'],
    active: true
  },
  {
    id: 'r4',
    displayName: 'Dr. Hassan Ali',
    type: 'DOCTOR',
    specialty: 'gastroenterology',
    hospitalId: 'h3',
    channels: ['APP'],
    active: true
  },
  {
    id: 'r5',
    displayName: 'Dr. Naliaka Saina',
    type: 'DOCTOR',
    specialty: 'orthopedics',
    hospitalId: 'h2',
    channels: ['APP'],
    active: true
  },
  {
    id: 'r6',
    displayName: 'Dr. Josephine Mwende',
    type: 'DOCTOR',
    specialty: 'general_medicine',
    hospitalId: 'h3',
    channels: ['APP'],
    active: true
  },
  {
    id: 'n1',
    displayName: 'Nurse Akinyi Odhiambo',
    type: 'NURSE',
    specialty: 'triage',
    hospitalId: 'h1',
    channels: ['APP', 'USSD'],
    active: true
  },
  {
    id: 'c1',
    displayName: 'CHP Otieno Okello',
    type: 'CHP',
    specialty: 'chronic_follow_up',
    hospitalId: null,
    channels: ['USSD'],
    active: true
  }
];

const patients = [
  {
    id: 'p1',
    fullName: 'Jane M.',
    phone: '+254712345678',
    ageBand: '25-34',
    preferredLanguage: 'en'
  },
  {
    id: 'p2',
    fullName: 'Peter K.',
    phone: '+254798765432',
    ageBand: '35-44',
    preferredLanguage: 'en'
  },
  {
    id: 'p3',
    fullName: 'Asha N.',
    phone: '+254701112233',
    ageBand: '45-54',
    preferredLanguage: 'sw'
  }
];

const triageRules = [
  {
    id: 'RF_CARDIO_1',
    version: 1,
    active: true,
    priority: 1,
    type: 'RED_FLAG',
    name: 'Chest pain radiation',
    when: {
      category: 'cardiovascular',
      symptomsAny: ['chest_pain_radiation', 'severe_shortness_breath'],
      redFlagKeys: ['rf_chest_radiation']
    },
    outputs: {
      urgency: 'URGENT_RED_FLAG',
      specialty: 'cardiology'
    },
    explanation: 'Chest pain that spreads to the arm or jaw can indicate a serious heart problem.'
  },
  {
    id: 'RF_RESP_1',
    version: 1,
    active: true,
    priority: 2,
    type: 'RED_FLAG',
    name: 'Severe shortness of breath',
    when: {
      category: 'respiratory',
      symptomsAny: ['severe_shortness_breath', 'chest_tightness'],
      redFlagKeys: ['rf_severe_sob']
    },
    outputs: {
      urgency: 'URGENT_RED_FLAG',
      specialty: 'pulmonology'
    },
    explanation: 'Severe breathing difficulty is a red-flag symptom that needs urgent review.'
  },
  {
    id: 'RF_SKIN_1',
    version: 1,
    active: true,
    priority: 3,
    type: 'RED_FLAG',
    name: 'Sudden rash with fever',
    when: {
      category: 'skin',
      symptomsAny: ['sudden_widespread_rash_fever'],
      redFlagKeys: ['rf_sudden_rash_fever']
    },
    outputs: {
      urgency: 'URGENT_RED_FLAG',
      specialty: 'dermatology'
    },
    explanation: 'A sudden widespread rash with fever may need urgent clinical review.'
  },
  {
    id: 'SP_CARDIO_1',
    version: 1,
    active: true,
    priority: 10,
    type: 'SPECIALTY_MATCH',
    name: 'Cardiovascular specialty mapping',
    when: {
      category: 'cardiovascular'
    },
    outputs: {
      specialty: 'cardiology'
    },
    explanation: 'Cardiovascular symptoms map to cardiology.'
  },
  {
    id: 'SP_RESP_1',
    version: 1,
    active: true,
    priority: 11,
    type: 'SPECIALTY_MATCH',
    name: 'Respiratory specialty mapping',
    when: {
      category: 'respiratory'
    },
    outputs: {
      specialty: 'pulmonology'
    },
    explanation: 'Respiratory symptoms map to pulmonology.'
  },
  {
    id: 'SP_SKIN_1',
    version: 1,
    active: true,
    priority: 12,
    type: 'SPECIALTY_MATCH',
    name: 'Skin specialty mapping',
    when: {
      category: 'skin'
    },
    outputs: {
      specialty: 'dermatology'
    },
    explanation: 'Skin symptoms map to dermatology.'
  },
  {
    id: 'SP_MSK_1',
    version: 1,
    active: true,
    priority: 13,
    type: 'SPECIALTY_MATCH',
    name: 'Musculoskeletal specialty mapping',
    when: {
      category: 'musculoskeletal'
    },
    outputs: {
      specialty: 'orthopedics'
    },
    explanation: 'Musculoskeletal symptoms map to orthopedics.'
  },
  {
    id: 'SP_DIG_1',
    version: 1,
    active: true,
    priority: 14,
    type: 'SPECIALTY_MATCH',
    name: 'Digestive specialty mapping',
    when: {
      category: 'digestive'
    },
    outputs: {
      specialty: 'gastroenterology'
    },
    explanation: 'Digestive symptoms map to gastroenterology.'
  },
  {
    id: 'SP_CHRONIC_1',
    version: 1,
    active: true,
    priority: 15,
    type: 'CHRONIC_CARE',
    name: 'Chronic follow-up to CHP',
    when: {
      category: 'chronic_care'
    },
    outputs: {
      responderType: 'CHP',
      serviceType: 'CHP_FOLLOW_UP'
    },
    explanation: 'Chronic care entries are routed to a community health promoter for follow-up.'
  },
  {
    id: 'CF_MISSING_1',
    version: 1,
    active: true,
    priority: 20,
    type: 'CONFIDENCE_MODIFIER',
    name: 'Missing red-flag answers',
    when: {
      missingRedFlagAnswers: true
    },
    outputs: {
      confidencePenalty: 20
    },
    explanation: 'The red-flag screening was incomplete, which lowers routing confidence.'
  },
  {
    id: 'CF_MULTI_1',
    version: 1,
    active: true,
    priority: 21,
    type: 'CONFIDENCE_MODIFIER',
    name: 'Multiple specialty signals',
    when: {
      multipleSpecialties: true
    },
    outputs: {
      confidencePenalty: 15
    },
    explanation: 'More than one specialty signal was present, so the match is less certain.'
  },
  {
    id: 'CF_FALLBACK_1',
    version: 1,
    active: true,
    priority: 22,
    type: 'CONFIDENCE_MODIFIER',
    name: 'Fallback specialty',
    when: {
      fallbackSpecialty: true
    },
    outputs: {
      confidencePenalty: 25
    },
    explanation: 'No precise specialty was found, so the result falls back to general medicine.'
  }
];

const availabilitySlots = [
  {
    id: 'slot-1',
    responderId: 'r1',
    day: 'Mon',
    start: '09:00',
    end: '09:30',
    state: 'available'
  },
  {
    id: 'slot-2',
    responderId: 'r1',
    day: 'Mon',
    start: '10:00',
    end: '10:30',
    state: 'available'
  },
  {
    id: 'slot-3',
    responderId: 'r1',
    day: 'Wed',
    start: '14:00',
    end: '14:30',
    state: 'available'
  },
  {
    id: 'slot-4',
    responderId: 'r2',
    day: 'Tue',
    start: '11:00',
    end: '11:30',
    state: 'available'
  },
  {
    id: 'slot-5',
    responderId: 'r2',
    day: 'Thu',
    start: '15:00',
    end: '15:30',
    state: 'available'
  },
  {
    id: 'slot-6',
    responderId: 'r3',
    day: 'Mon',
    start: '08:00',
    end: '08:30',
    state: 'available'
  },
  {
    id: 'slot-7',
    responderId: 'r3',
    day: 'Fri',
    start: '13:00',
    end: '13:30',
    state: 'available'
  },
  {
    id: 'slot-8',
    responderId: 'r4',
    day: 'Tue',
    start: '09:30',
    end: '10:00',
    state: 'available'
  },
  {
    id: 'slot-9',
    responderId: 'r5',
    day: 'Wed',
    start: '10:30',
    end: '11:00',
    state: 'available'
  },
  {
    id: 'slot-10',
    responderId: 'r6',
    day: 'Thu',
    start: '12:00',
    end: '12:30',
    state: 'available'
  }
];

const bookings = [
  {
    id: 'b1',
    patientId: 'p1',
    patientName: 'Jane M.',
    sourceFlow: 'WEB',
    serviceType: 'CONSULT',
    specialty: 'cardiology',
    hospitalId: 'h1',
    responderId: 'r1',
    slotId: 'slot-1',
    status: 'PENDING_CONFIRMATION',
    urgency: 'NORMAL',
    confidence: 84,
    isLowConfidence: false,
    triageWhy: 'Cardiovascular symptoms mapped directly to cardiology.',
    coordinatorOverride: null,
    createdAt: new Date().toISOString()
  },
  {
    id: 'b2',
    patientId: 'p2',
    patientName: 'Peter K.',
    sourceFlow: 'WEB',
    serviceType: 'CONSULT',
    specialty: 'dermatology',
    hospitalId: 'h2',
    responderId: 'r2',
    slotId: null,
    status: 'PENDING_CONFIRMATION',
    urgency: 'URGENT_RED_FLAG',
    confidence: 48,
    isLowConfidence: true,
    triageWhy: 'Rash plus fever is a red-flag presentation and needs coordinator review.',
    coordinatorOverride: null,
    createdAt: new Date().toISOString()
  }
];

const matchDecisions = [];
const auditEvents = [];
const ussdSessions = [];

function buildSeedState() {
  return {
    hospitals,
    responders,
    patients,
    triageRules,
    availabilitySlots,
    bookings,
    matchDecisions,
    auditEvents,
    ussdSessions
  };
}

module.exports = {
  buildSeedState
};
