export interface Employee {
  email: string;
  first_name: string;
  last_name: string;
  phone?: string;
  company: string;
}

export interface EmployeeFormModel {
  first_name: string;
  last_name: string;
  phone: string;
}

export const emptyEmployee = (): EmployeeFormModel => ({
  first_name: '',
  last_name: '',
  phone: '',
});
