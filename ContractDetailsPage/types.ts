export interface ICurrentValues {
  contractName?: string;
  alias?: string;
  description?: string;
  status?: string;
  productCategory?: string;
  startDate?: Date;
  endDate?: Date;
  establishmentCost?: number | null;
  annualContractValue?: number | null;
  totalContractValue?: number | null;
  autoRenewal?: boolean;
  cancellationNoticePeriod?: number | null;
}
