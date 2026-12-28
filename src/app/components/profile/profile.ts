import { Component, inject, linkedSignal, resource, signal } from '@angular/core';
import { apply, form, FormRoot, TreeValidationResult } from '@angular/forms/signals';
import { Router } from '@angular/router';
import { consts } from '../../consts';
import { emptyCompany } from '../../models/company';
import { emptyEmployee } from '../../models/employee';
import { Account, AccountService } from '../../services/account-service';
import { AuthService } from '../../services/auth-service';
import { CompanyService } from '../../services/company-service';
import { errorMessage } from '../../utils/errors';
import {
  companySchema,
  employeeSchema,
  focusFirstError,
  requiredEmail,
} from '../../utils/validation';
import { CompanyFields } from '../shared/company-fields';
import { EmployeeFields } from '../shared/employee-fields';
import { Spinner } from '../shared/spinner';
import { TextField } from '../shared/text-field';

function toFormModel(account?: Account) {
  if (!account) return { email: '', employee: emptyEmployee(), company: emptyCompany() };
  const { employee, company } = account;
  return {
    email: employee.email,
    employee: {
      first_name: employee.first_name,
      last_name: employee.last_name,
      phone: employee.phone ?? '',
    },
    company: {
      company_name: company.company_name,
      company_code: String(company.company_code),
      address: company.address ?? '',
      email: company.email ?? '',
      phone: company.phone ?? '',
    },
  };
}

@Component({
  imports: [FormRoot, TextField, EmployeeFields, CompanyFields, Spinner],
  selector: 'app-profile',
  templateUrl: './profile.html',
})
export class Profile {
  private readonly accountService = inject(AccountService);
  private readonly companyService = inject(CompanyService);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly account = resource({ loader: () => this.accountService.get() });
  private readonly model = linkedSignal(() =>
    toFormModel(this.account.hasValue() ? this.account.value() : undefined),
  );

  protected readonly form = form(
    this.model,
    (path) => {
      requiredEmail(path.email);
      apply(path.employee, employeeSchema);
      apply(path.company, companySchema);
    },
    { submission: { action: () => this.save(), onInvalid: (field) => focusFirstError(field) } },
  );

  protected readonly deleting = signal(false);
  protected readonly message = signal('');
  protected readonly error = signal('');

  private async save(): Promise<TreeValidationResult> {
    this.message.set('');
    this.error.set('');
    const { email, employee, company } = this.model();
    const previousName = this.account.value()?.company.company_name ?? '';
    try {
      if (await this.companyService.isNameTaken(company.company_name, this.auth.companyId())) {
        return {
          fieldTree: this.form.company.company_name,
          kind: 'taken',
          message: consts.COMPANY_NAME_TAKEN,
        };
      }
      const emailSaved = await this.accountService.update(email, employee, company, previousName);
      this.account.set(await this.accountService.get());
      this.message.set(emailSaved ? consts.SAVE_OK : consts.EMAIL_CONFIRM);
    } catch (error) {
      this.error.set(errorMessage(error));
    }
    return undefined;
  }

  protected async deleteAccount() {
    this.message.set('');
    this.error.set('');
    this.deleting.set(true);
    try {
      await this.accountService.delete();
      await this.router.navigate(['/']);
    } catch (error) {
      this.error.set(errorMessage(error));
      this.deleting.set(false);
    }
  }
}
