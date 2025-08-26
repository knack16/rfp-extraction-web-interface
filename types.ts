
export interface GeneralInfo {
  bid_submission_date: string | null;
  pre_bid_meeting_date: string | null;
  emd_value_in_inr: number | null;
  bid_value_in_inr: number | null;
}

export interface AnalysisResult {
  general_info: GeneralInfo;
  brief_scope_of_work: string;
  security_scope_of_work: string;
  deployment_model: 'onsite' | 'remote' | 'hybrid' | 'not_specified';
  manpower_expectation: string;
  compliance_requirement: string[];
  audit_certifications: string[];
  sla_and_penalties: string;
  payment_terms: string;
}
