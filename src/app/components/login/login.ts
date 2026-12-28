import { Component, inject, input, resource, signal } from '@angular/core';
import {
  applyWhen,
  form,
  FormField,
  FormRoot,
  minLength,
  required,
  TreeValidationResult,
} from '@angular/forms/signals';
import { Router } from '@angular/router';
import { consts } from '../../consts';
import { emptyCompany } from '../../models/company';
import { emptyEmployee } from '../../models/employee';
import { AccountService } from '../../services/account-service';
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
import { FieldError } from '../shared/field-error';
import { Spinner } from '../shared/spinner';
import { TextField } from '../shared/text-field';

@Component({
  imports: [FormRoot, FormField, TextField, FieldError, EmployeeFields, CompanyFields, Spinner],
  selector: 'app-login',
  templateUrl: './login.html',
})
export class Login {
  /** Puslapis, į kurį grįžtama prisijungus. */
  public readonly returnUrl = input<string>();

  private readonly account = inject(AccountService);
  private readonly companyService = inject(CompanyService);
  private readonly router = inject(Router);

  protected readonly model = signal({
    email: '',
    password: '',
    register: false,
    employee: emptyEmployee(),
    companyId: '',
    newCompany: false,
    company: emptyCompany(),
  });

  protected readonly form = form(
    this.model,
    (path) => {
      requiredEmail(path.email);
      required(path.password, { message: consts.REQUIRED_VALID_ERROR });
      minLength(path.password, consts.MIN_PASSWORD, {
        message: consts.PASSWORD_VALID_ERROR,
        when: ({ valueOf }) => valueOf(path.register),
      });
      applyWhen(path.employee, ({ valueOf }) => valueOf(path.register), employeeSchema);
      required(path.companyId, {
        message: consts.REQUIRED_VALID_ERROR,
        when: ({ valueOf }) => valueOf(path.register) && !valueOf(path.newCompany),
      });
      applyWhen(
        path.company,
        ({ valueOf }) => valueOf(path.register) && valueOf(path.newCompany),
        companySchema,
      );
    },
    { submission: { action: () => this.submit(), onInvalid: (field) => focusFirstError(field) } },
  );

  protected readonly companies = resource({
    params: () => this.model().register || undefined,
    loader: () => this.companyService.getNames(),
  });

  protected readonly error = signal('');

  private async submit(): Promise<TreeValidationResult> {
    this.error.set('');
    const { email, password, register, employee, companyId, newCompany, company } = this.model();
    try {
      if (!register) {
        await this.account.login(email, password);
      } else {
        if (newCompany && (await this.companyService.isNameTaken(company.company_name))) {
          return {
            fieldTree: this.form.company.company_name,
            kind: 'taken',
            message: consts.COMPANY_NAME_TAKEN,
          };
        }
        await this.account.register({
          email,
          password,
          employee,
          company: newCompany ? company : companyId,
        });
      }
      await this.router.navigateByUrl(this.returnUrl() ?? '/');
    } catch (error) {
      this.error.set(errorMessage(error));
    }
    return undefined;
  }
}
