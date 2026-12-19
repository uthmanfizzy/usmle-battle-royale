const aliases = {
  Pharm:'Pharmacology', Path:'Pathology', Neuro:'Neurology', Micro:'Microbiology',
  Cardio:'Cardiology', Biochem:'Biochemistry', Heme:'Hematology', Renal:'Nephrology',
  GI:'Gastroenterology', Repro:'Reproductive', Psych:'Psychiatry', Biostats:'Biostatistics',
  Stats:'Biostatistics', Endo:'Endocrinology', Endocrine:'Endocrinology',
  Pulm:'Pulmonology', Resp:'Pulmonology', Respiratory:'Pulmonology',
  MSK:'Musculoskeletal', Derm:'Dermatology', Rheum:'Rheumatology', Peds:'Pediatrics',
  Behavioral:'Behavioral Science', 'Behavioral science':'Behavioral Science',
  'Cell biology':'Cell Biology', Emergency:'Emergency Medicine', Pulmonary:'Pulmonology',
  'Infectious disease':'Infectious Disease', 'Emergency medicine':'Emergency Medicine',
  'Preventive medicine':'Prevention', 'Vascular medicine':'Vascular Medicine',
  'Health systems':'Health Systems', 'Patient safety':'Patient Safety',
};

export function subjectName(label) {
  return Object.hasOwn(aliases, label) ? aliases[label] : label || 'Other';
}
