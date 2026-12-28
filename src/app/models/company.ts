export interface Company {
  company_name: string;
  company_code: number;
  address?: string;
  email?: string;
  phone?: string;
  employees?: Record<string, true>;
  routes?: Record<string, true>;
}

/** Viešas įrašas, naudojamas registracijos sąraše ir pavadinimo unikalumui. */
export interface CompanyName {
  id: string;
  name: string;
}

export interface CompanyFormModel {
  company_name: string;
  company_code: string;
  address: string;
  email: string;
  phone: string;
}

export const emptyCompany = (): CompanyFormModel => ({
  company_name: '',
  company_code: '',
  address: '',
  email: '',
  phone: '',
});
