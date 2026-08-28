export const TEMPLATE_PROJECT_ID = "template";

export const isTemplateProject = (
  projectId: string | string[] | null | undefined
): boolean => {
  return projectId === TEMPLATE_PROJECT_ID;
};

export const templateProject = {
  id: TEMPLATE_PROJECT_ID,
  name: "Optimizing Water Use Efficiency",
  description:
    "A completed read-only Theory of Change example focused on optimizing water use efficiency.",

  impactRows: [
    {
      id: "template-impact-1",
      hierarchyLevel: "LONG_TERM_IMPACT",
      resultStatement: "Sustainable and equitable access to water",
      indicator:
        "% of households with reliable access to safe drinking water",
      indicatorDefinition:
        "Measures the proportion of households in the service area that consistently have access to safe water, ensuring availability, reliability, and fairness across all populations.",
      meansOfMeasurement:
        "Household surveys, community feedback, service records",
      baseline:
        "40% of the population currently have access to water as of the baseline year. [Reference]",
    },

    {
      id: "template-impact-2",
      hierarchyLevel: "MID_TERM_IMPACT",
      resultStatement:
        "Improved operational response to leak incidents and maintenance",
      indicator:
        "Number of fixed leaks per year. Decrease in detection and repair time.",
      indicatorDefinition:
        "Measures the time taken to respond to detected leaks and how quickly utility teams respond to and repair leaks after detection.",
      meansOfMeasurement:
        "Reports on leak location and repair; system database",
      baseline:
        "Existing water-company system database",
    },

    {
      id: "template-impact-3",
      hierarchyLevel: "MID_TERM_IMPACT",
      resultStatement:
        "Efficient water distribution network and water usage/consumption",
      indicator:
        "% increase in water distribution across the distribution network; efficiency across the network",
      indicatorDefinition:
        "Measures improvement in how water is distributed throughout the network and improvements in consumption patterns.",
      meansOfMeasurement:
        "Utility performance reports",
      baseline:
        "Existing utility reports",
    },

    {
      id: "template-impact-4",
      hierarchyLevel: "MID_TERM_IMPACT",
      resultStatement: "Reduced water loss",
      indicator:
        "Percentage decrease in litres of water leaked",
      indicatorDefinition:
        "Calculates the total reduction in the volume of water lost due to undetected leaks.",
      meansOfMeasurement:
        "System database",
      baseline:
        "30% of water is lost due to inefficiency. [Reference]",
    },

    {
      id: "template-impact-5",
      hierarchyLevel: "SHORT_TERM_IMPACT",
      resultStatement:
        "Faster identification of leaks and anomalies",
      indicator:
        "Increased number of leaks detected within 24 hours on a daily basis",
      indicatorDefinition:
        "Measures how effectively the system detects water leaks within 24 hours of occurrence.",
      meansOfMeasurement:
        "Sensor alerts; system database",
      baseline:
        "Existing water-company system database",
    },

    {
      id: "template-impact-6",
      hierarchyLevel: "SHORT_TERM_IMPACT",
      resultStatement:
        "Increased responsiveness in leak management",
      indicator:
        "Increased number of alerts acted on within one day",
      indicatorDefinition:
        "Measures the response of the utility team to leak alerts.",
      meansOfMeasurement:
        "Response reports",
      baseline:
        "Existing water-company system database",
    },

    {
      id: "template-impact-7",
      hierarchyLevel: "SHORT_TERM_IMPACT",
      resultStatement:
        "Increased visibility of water usage, flow patterns, and system performance",
      indicator:
        "% coverage of the water distribution network with real-time water-flow and usage data",
      indicatorDefinition:
        "Measures how much of the water distribution network is covered by real-time monitoring that provides continuous insights into flow rates and consumption patterns.",
      meansOfMeasurement:
        "Monitoring reports; system database",
      baseline:
        "Existing utility database",
    },

    {
      id: "template-output-1",
      hierarchyLevel: "OUTPUT",
      resultStatement:
        "Optimized sensor-placement model validated for effective leak detection",
      indicator:
        "Placement of a defined number of sensors simulated, tested, and validated",
      indicatorDefinition:
        "Tracks results identifying where to optimally place sensors within the water network.",
      meansOfMeasurement:
        "Simulation test reports",
      baseline:
        "Stochastic model results used by the water company",
    },

    {
      id: "template-output-2",
      hierarchyLevel: "OUTPUT",
      resultStatement:
        "Optimized leak-detection system operational across the water distribution network",
      indicator:
        "Percentage of the water distribution network with an active leak-detection system",
      indicatorDefinition:
        "Measures leak-detection-system coverage across the water distribution network.",
      meansOfMeasurement:
        "System database; reports",
      baseline:
        "Existing water-company system database",
    },

    {
      id: "template-output-3",
      hierarchyLevel: "OUTPUT",
      resultStatement:
        "Fully operational detection and distribution system providing real-time data",
      indicator:
        "% coverage of water-distribution networks actively transmitting and generating real-time data",
      indicatorDefinition:
        "Measures the proportion of the total water-distribution network where the detection and distribution system is fully operational and continuously providing real-time data.",
      meansOfMeasurement:
        "Systems-management database",
      baseline:
        "40% coverage of networks with real-time data before implementation",
    },

    {
      id: "template-output-4",
      hierarchyLevel: "OUTPUT",
      resultStatement:
        "Installed functional water meters for data generation and usage insights",
      indicator:
        "Number of installed water meters that are operational and transmitting usage data",
      indicatorDefinition:
        "Measures the number of functional water meters installed and actively collecting and transmitting usage data.",
      meansOfMeasurement:
        "Installation reports; data logs",
      baseline:
        "Existing utility database",
    },

    {
      id: "template-output-5",
      hierarchyLevel: "OUTPUT",
      resultStatement:
        "Digitally mapped water distribution network",
      indicator:
        "% coverage of digitally mapped water-distribution networks",
      indicatorDefinition:
        "Measures the percentage of the water-distribution network that has been mapped and digitized.",
      meansOfMeasurement:
        "GIS; mapping reports",
      baseline:
        "Existing utility database",
    },
  ],
assumptionsAndActivities: [
  {
    id: "template-activity-1",
    type: "ACTIVITY",
    text: "Run simulations to model optimal sensor placement.",
  },
  {
    id: "template-activity-2",
    type: "ACTIVITY",
    text: "Develop a quantum computing solution to optimize sensor deployment.",
  },
  {
    id: "template-activity-3",
    type: "ACTIVITY",
    text: "Install and configure leak-detection sensors.",
  },
  {
    id: "template-activity-4",
    type: "ACTIVITY",
    text: "Install bulk water meters for flow and consumption tracking.",
  },
  {
    id: "template-activity-5",
    type: "ACTIVITY",
    text: "Map the water-distribution network.",
  },

  {
    id: "template-assumption-1",
    type: "ASSUMPTION",
    text: "Collaborating stakeholders will actively participate and fulfil their roles.",
  },
  {
    id: "template-assumption-2",
    type: "ASSUMPTION",
    text: "The required technical skills and infrastructure are available to carry out the activities.",
  },
  {
    id: "template-assumption-3",
    type: "ASSUMPTION",
    text: "Sufficient existing data on the water-distribution network and water consumption is available to train the quantum model.",
  },
  {
    id: "template-assumption-4",
    type: "ASSUMPTION",
    text: "The system will function as designed and produce accurate, usable data.",
  },
  {
    id: "template-assumption-5",
    type: "ASSUMPTION",
    text: "There is trust and cooperation from the community toward the technology.",
  },
  {
    id: "template-assumption-6",
    type: "ASSUMPTION",
    text: "Long-term funding is available for operational and maintenance processes.",
  },
  {
    id: "template-assumption-7",
    type: "ASSUMPTION",
    text: "There is buy-in from stakeholders at city, government, community, and other levels.",
  },
  {
    id: "template-assumption-8",
    type: "ASSUMPTION",
    text: "Technical experts are available to carry out the tasks.",
  },
  {
    id: "template-assumption-9",
    type: "ASSUMPTION",
    text: "Institutional support and funding are available to sustain system use and improvements.",
  },
],
risks: [
  {
    id: "template-risk-1",
    text: "Uneven adoption of the solution within the population.",
    hierarchyLevels: ["LONG_TERM_IMPACT"],
  },
  {
    id: "template-risk-2",
    text: "Policy or funding shifts that could disrupt water infrastructure support.",
    hierarchyLevels: ["LONG_TERM_IMPACT"],
  },
  {
    id: "template-risk-3",
    text: "Socio-economic inequalities that could hinder access across the population.",
    hierarchyLevels: ["LONG_TERM_IMPACT"],
  },
  {
    id: "template-risk-4",
    text: "Availability of funding for ongoing maintenance and operations.",
    hierarchyLevels: ["MID_TERM_IMPACT"],
  },
  {
    id: "template-risk-5",
    text: "Climate events or instability that may disrupt installed water infrastructure and services.",
    hierarchyLevels: ["MID_TERM_IMPACT"],
  },
  {
    id: "template-risk-6",
    text: "Community trust and engagement may be insufficient.",
    hierarchyLevels: ["MID_TERM_IMPACT"],
  },
  {
    id: "template-risk-7",
    text: "Delays in data transmission could slow real-time detection.",
    hierarchyLevels: ["SHORT_TERM_IMPACT"],
  },
  {
    id: "template-risk-8",
    text: "Digital infrastructure may not be stable enough to support real-time data flow.",
    hierarchyLevels: ["SHORT_TERM_IMPACT"],
  },
  {
    id: "template-risk-9",
    text: "Local support for system maintenance may be limited.",
    hierarchyLevels: ["SHORT_TERM_IMPACT"],
  },

],

  stakeholders: [
    {
      id: "template-stakeholder-1",
      name: "Water distribution company",
      role: "Ensure that the water-distribution network is working properly.",
      interest:
        "Efficient infrastructure and optimized costs.",
      stakeholderType: "DIRECT",
      engagementStrategy:
        "Demonstrate how the solution can optimize infrastructure and operations.",
      hierarchyLevel: "LONG_TERM_IMPACT",
    },

    {
      id: "template-stakeholder-2",
      name: "City",
      role: "Implement government priorities.",
      interest:
        "Cost savings and efficient use of water.",
      stakeholderType: "DIRECT",
      engagementStrategy:
        "Position the city as a leader in using emerging technologies for infrastructure and equitable water access. Conduct awareness campaigns, gather feedback, and build trust.",
      hierarchyLevel: "LONG_TERM_IMPACT",
    },

    {
      id: "template-stakeholder-3",
      name: "Utility water company",
      role:
        "Provide access to water for end users and manage billing.",
      interest:
        "Operational efficiency and financial sustainability.",
      stakeholderType: "DIRECT",
      engagementStrategy:
        "Demonstrate potential economic and operational gains.",
      hierarchyLevel: "MID_TERM_IMPACT",
    },

    {
      id: "template-stakeholder-4",
      name: "Private consumers",
      role: "Use and consume water services.",
      interest:
        "Fair and reliable access to water.",
      stakeholderType: "DIRECT",
      engagementStrategy:
        "Demonstrate how the solution can support more equitable and reliable access to water.",
      hierarchyLevel: "LONG_TERM_IMPACT",
    },

    {
      id: "template-stakeholder-5",
      name: "Institutional consumers",
      role:
        "Consume water for institutional operations, including hospitals and universities.",
      interest:
        "Sufficient access to water to fulfil their institutional role.",
      stakeholderType: "DIRECT",
      engagementStrategy:
        "Collect feedback on water-service levels and on new mechanisms introduced to monitor water availability.",
      hierarchyLevel: "LONG_TERM_IMPACT",
    },

    {
      id: "template-stakeholder-6",
      name: "Government",
      role:
        "Set strategies and priorities for water access and provide grants supporting water programmes.",
      interest:
        "Equitable water distribution and optimized costs.",
      stakeholderType: "DIRECT",
      engagementStrategy:
        "Conduct awareness campaigns, gather feedback, and build trust.",
      hierarchyLevel: "LONG_TERM_IMPACT",
    },

    {
      id: "template-stakeholder-7",
      name: "Quantum computing and AI solution provider",
      role:
        "Develop optimization solutions for water-leak detection and maintenance.",
      interest:
        "Demonstrating the value and applicability of its solutions.",
      stakeholderType: "DIRECT",
      engagementStrategy:
        "Demonstrate the complexity of the use case, integration feasibility, and potential value of the solution.",
      hierarchyLevel: "MID_TERM_IMPACT",
    },

    {
      id: "template-stakeholder-8",
      name: "Sensor companies",
      role: "Develop and supply water-leak sensors.",
      interest:
        "Business opportunities and product validation.",
      stakeholderType: "INDIRECT",
      engagementStrategy:
        "Offer the project as a test environment for sensor products.",
      hierarchyLevel: "SHORT_TERM_IMPACT",
    },

    {
      id: "template-stakeholder-9",
      name: "UN-Habitat",
      role:
        "Support equitable access to water and efficient water management in urban environments.",
      interest:
        "Equitable distribution of access to water.",
      stakeholderType: "DIRECT",
      engagementStrategy:
        "Demonstrate a cost-efficient approach to advancing its objectives through emerging technology.",
      hierarchyLevel: "LONG_TERM_IMPACT",
    },
  ],


templateSdgs: [
  {
    id: 3,
    code: "3",
    name: "Good Health and Well-Being",
  },
  {
    id: 6,
    code: "6",
    name: "Clean Water and Sanitation",
  },
  {
    id: 9,
    code: "9",
    name: "Industry, Innovation and Infrastructure",
  },
  {
    id: 11,
    code: "11",
    name: "Sustainable Cities and Communities",
  },
  {
    id: 15,
    code: "15",
    name: "Life on Land",
  },
],

templateSdgTargets: [
  {
    id: "template-target-3-6",
    sdgId: 3,
    code: "3.6",
    title:
      "Reduce deaths and injuries from road traffic accidents.",
    sdg: {
      code: "3",
      name: "Good Health and Well-Being",
    },
  },
  {
    id: "template-target-6-1",
    sdgId: 6,
    code: "6.1",
    title:
      "Achieve universal and equitable access to safe and affordable drinking water for all.",
    sdg: {
      code: "6",
      name: "Clean Water and Sanitation",
    },
  },
  {
    id: "template-target-6-4",
    sdgId: 6,
    code: "6.4",
    title:
      "Substantially increase water-use efficiency across all sectors and ensure sustainable withdrawals and supply of freshwater.",
    sdg: {
      code: "6",
      name: "Clean Water and Sanitation",
    },
  },
  {
    id: "template-target-6-5",
    sdgId: 6,
    code: "6.5",
    title:
      "Implement integrated water-resources management at all levels.",
    sdg: {
      code: "6",
      name: "Clean Water and Sanitation",
    },
  },
  {
    id: "template-target-6-6",
    sdgId: 6,
    code: "6.6",
    title:
      "Protect and restore water-related ecosystems.",
    sdg: {
      code: "6",
      name: "Clean Water and Sanitation",
    },
  },
  {
    id: "template-target-6-a",
    sdgId: 6,
    code: "6.a",
    title:
      "Expand international cooperation and capacity-building support in water- and sanitation-related activities.",
    sdg: {
      code: "6",
      name: "Clean Water and Sanitation",
    },
  },
  {
    id: "template-target-9-1",
    sdgId: 9,
    code: "9.1",
    title:
      "Develop quality, reliable, sustainable and resilient infrastructure.",
    sdg: {
      code: "9",
      name: "Industry, Innovation and Infrastructure",
    },
  },
  {
    id: "template-target-11-2",
    sdgId: 11,
    code: "11.2",
    title:
      "Provide access to safe, affordable, accessible and sustainable transport systems for all.",
    sdg: {
      code: "11",
      name: "Sustainable Cities and Communities",
    },
  },
  {
    id: "template-target-15-2",
    sdgId: 15,
    code: "15.2",
    title:
      "Promote sustainable management of forests and halt deforestation.",
    sdg: {
      code: "15",
      name: "Life on Land",
    },
  },
],
selectedSDGs: {
  "template-impact-1": 6,
  "template-impact-2": 6,
  "template-impact-3": 6,
  "template-impact-4": 6,
  "template-impact-5": 9,
  "template-impact-6": 11,
  "template-impact-7": 9,
},

sdgTargets: {
  "template-impact-1": [
    "template-target-6-1",
    "template-target-6-4",
  ],

  "template-impact-2": [
    "template-target-6-5",
  ],

  "template-impact-3": [
    "template-target-6-4",
    "template-target-6-6",
  ],

  "template-impact-4": [
    "template-target-6-4",
  ],

  "template-impact-5": [
    "template-target-9-1",
  ],

  "template-impact-6": [
    "template-target-11-2",
  ],

  "template-impact-7": [
    "template-target-9-1",
  ],
},

freeSdgRows: [
  {
    id: "template-free-sdg-1",
    sdgId: 3,
    sdgTargetIds: ["template-target-3-6"],
  },
  {
    id: "template-free-sdg-2",
    sdgId: 6,
    sdgTargetIds: ["template-target-6-a"],
  },
  {
    id: "template-free-sdg-3",
    sdgId: 15,
    sdgTargetIds: ["template-target-15-2"],
  },
],

  matrixEntries: [
  {
    sourceSdgTargetId: "template-target-3-6",
    targetSdgTargetId: "template-target-6-1",
    score: 3,
    rationale:
      "Reliable access to safe water can strongly support public health and reduce preventable health risks.",
  },
  {
    sourceSdgTargetId: "template-target-3-6",
    targetSdgTargetId: "template-target-6-6",
    score: 2,
    rationale:
      "Improved public-health planning may reinforce protection of water sources and ecosystems.",
  },
  {
    sourceSdgTargetId: "template-target-3-6",
    targetSdgTargetId: "template-target-6-a",
    score: -2,
    rationale:
      "Competing public-sector priorities may constrain available capacity-building resources.",
  },
  {
    sourceSdgTargetId: "template-target-3-6",
    targetSdgTargetId: "template-target-11-2",
    score: -1,
    rationale:
      "Resources directed toward one infrastructure priority may temporarily constrain another.",
  },
  {
    sourceSdgTargetId: "template-target-3-6",
    targetSdgTargetId: "template-target-15-2",
    score: -3,
    rationale:
      "Poorly planned infrastructure expansion could place pressure on surrounding land ecosystems.",
  },

  {
    sourceSdgTargetId: "template-target-6-1",
    targetSdgTargetId: "template-target-6-4",
    score: 1,
    rationale:
      "Universal access benefits from more efficient management of available water.",
  },
  {
    sourceSdgTargetId: "template-target-6-1",
    targetSdgTargetId: "template-target-6-5",
    score: 0,
    rationale:
      "The relationship depends on how access programmes are governed and coordinated.",
  },
  {
    sourceSdgTargetId: "template-target-6-1",
    targetSdgTargetId: "template-target-9-1",
    score: 0,
    rationale:
      "Access alone does not automatically change broader infrastructure resilience.",
  },
  {
    sourceSdgTargetId: "template-target-6-1",
    targetSdgTargetId: "template-target-15-2",
    score: 3,
    rationale:
      "Sustainable access can reduce pressure on unmanaged water and land resources.",
  },

  {
    sourceSdgTargetId: "template-target-6-4",
    targetSdgTargetId: "template-target-6-1",
    score: 3,
    rationale:
      "Reduced leakage and improved efficiency make more water available for equitable access.",
  },
  {
    sourceSdgTargetId: "template-target-6-4",
    targetSdgTargetId: "template-target-6-5",
    score: 2,
    rationale:
      "Efficiency data supports integrated water-resource planning.",
  },
  {
    sourceSdgTargetId: "template-target-6-4",
    targetSdgTargetId: "template-target-9-1",
    score: 0,
    rationale:
      "Water efficiency may have no direct effect on unrelated infrastructure unless integrated into planning.",
  },
  {
    sourceSdgTargetId: "template-target-6-4",
    targetSdgTargetId: "template-target-15-2",
    score: 1,
    rationale:
      "Lower water loss can modestly reduce environmental pressure.",
  },

  {
    sourceSdgTargetId: "template-target-6-5",
    targetSdgTargetId: "template-target-3-6",
    score: -2,
    rationale:
      "Complex governance processes can slow immediate implementation and public-health benefits.",
  },
  {
    sourceSdgTargetId: "template-target-6-5",
    targetSdgTargetId: "template-target-6-1",
    score: 2,
    rationale:
      "Integrated management supports more reliable and equitable service provision.",
  },
  {
    sourceSdgTargetId: "template-target-6-5",
    targetSdgTargetId: "template-target-6-4",
    score: 2,
    rationale:
      "Coordinated planning reinforces efficient allocation and consumption.",
  },
  {
    sourceSdgTargetId: "template-target-6-5",
    targetSdgTargetId: "template-target-6-6",
    score: 0,
    rationale:
      "The environmental effect depends on whether ecosystem protection is explicitly included.",
  },
  {
    sourceSdgTargetId: "template-target-6-5",
    targetSdgTargetId: "template-target-9-1",
    score: 1,
    rationale:
      "Coordinated governance can enable more resilient infrastructure decisions.",
  },
  {
    sourceSdgTargetId: "template-target-6-5",
    targetSdgTargetId: "template-target-15-2",
    score: 2,
    rationale:
      "Integrated water planning can reinforce sustainable land and ecosystem management.",
  },

  {
    sourceSdgTargetId: "template-target-6-6",
    targetSdgTargetId: "template-target-6-1",
    score: 0,
    rationale:
      "Ecosystem restoration may not immediately translate into household access.",
  },
  {
    sourceSdgTargetId: "template-target-6-6",
    targetSdgTargetId: "template-target-6-5",
    score: 1,
    rationale:
      "Healthy ecosystems enable stronger integrated water-resource management.",
  },

  {
    sourceSdgTargetId: "template-target-6-a",
    targetSdgTargetId: "template-target-3-6",
    score: -3,
    rationale:
      "Capacity-building programmes may divert limited short-term resources from other interventions.",
  },
  {
    sourceSdgTargetId: "template-target-6-a",
    targetSdgTargetId: "template-target-6-5",
    score: 1,
    rationale:
      "International cooperation can enable better water governance.",
  },
  {
    sourceSdgTargetId: "template-target-6-a",
    targetSdgTargetId: "template-target-11-2",
    score: 2,
    rationale:
      "Shared technical capacity may support broader urban infrastructure planning.",
  },

  {
    sourceSdgTargetId: "template-target-9-1",
    targetSdgTargetId: "template-target-6-1",
    score: 2,
    rationale:
      "Reliable digital and physical infrastructure strengthens water-service delivery.",
  },
  {
    sourceSdgTargetId: "template-target-9-1",
    targetSdgTargetId: "template-target-6-4",
    score: 2,
    rationale:
      "Sensors, meters and resilient networks directly support water-use efficiency.",
  },
  {
    sourceSdgTargetId: "template-target-9-1",
    targetSdgTargetId: "template-target-6-5",
    score: 0,
    rationale:
      "Infrastructure only supports integrated management when governance mechanisms use its data.",
  },
  {
    sourceSdgTargetId: "template-target-9-1",
    targetSdgTargetId: "template-target-6-6",
    score: 3,
    rationale:
      "Monitoring infrastructure can strongly improve detection of environmental stress.",
  },
  {
    sourceSdgTargetId: "template-target-9-1",
    targetSdgTargetId: "template-target-6-a",
    score: 2,
    rationale:
      "Infrastructure development creates practical opportunities for technical cooperation.",
  },
  {
    sourceSdgTargetId: "template-target-9-1",
    targetSdgTargetId: "template-target-15-2",
    score: 0,
    rationale:
      "The effect on land management depends on where and how the infrastructure is deployed.",
  },

  {
    sourceSdgTargetId: "template-target-11-2",
    targetSdgTargetId: "template-target-6-a",
    score: 1,
    rationale:
      "Urban coordination and shared systems can enable cross-sector capacity building.",
  },
  {
    sourceSdgTargetId: "template-target-11-2",
    targetSdgTargetId: "template-target-9-1",
    score: 0,
    rationale:
      "The connection is indirect unless urban infrastructure initiatives are coordinated.",
  },
  {
    sourceSdgTargetId: "template-target-11-2",
    targetSdgTargetId: "template-target-15-2",
    score: -2,
    rationale:
      "Urban expansion and infrastructure construction can place pressure on land ecosystems.",
  },

  {
    sourceSdgTargetId: "template-target-15-2",
    targetSdgTargetId: "template-target-6-1",
    score: 1,
    rationale:
      "Sustainable land management can improve long-term water availability.",
  },
  {
    sourceSdgTargetId: "template-target-15-2",
    targetSdgTargetId: "template-target-6-4",
    score: 0,
    rationale:
      "Land management has no guaranteed direct effect on distribution-network efficiency.",
  },
  {
    sourceSdgTargetId: "template-target-15-2",
    targetSdgTargetId: "template-target-6-5",
    score: 0,
    rationale:
      "The relationship depends on whether watershed and land governance are integrated.",
  },
  {
    sourceSdgTargetId: "template-target-15-2",
    targetSdgTargetId: "template-target-6-6",
    score: -3,
    rationale:
      "Poorly coordinated land interventions can seriously damage water-related ecosystems.",
  },
  {
    sourceSdgTargetId: "template-target-15-2",
    targetSdgTargetId: "template-target-9-1",
    score: 2,
    rationale:
      "Sustainable land planning can reinforce resilient infrastructure development.",
  },
],
  diagramNodes: [],
  diagramEdges: [],
};