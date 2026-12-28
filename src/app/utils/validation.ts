import {
  applyEach,
  FieldTree,
  minLength,
  pattern,
  required,
  schema,
  SchemaPath,
  validate,
} from '@angular/forms/signals';
import { consts, lengthError } from '../consts';
import { BusRouteFormModel } from '../models/bus-route';
import { CompanyFormModel } from '../models/company';
import { EmployeeFormModel } from '../models/employee';

/** Tikrina ilgį be tarpų pradžioje ir gale, nes tokia reikšmė ir išsaugoma. */
function textLength(path: SchemaPath<string>, min: number, max: number) {
  validate(path, ({ value }) => {
    const raw = value();
    const length = raw.trim().length;
    if (!raw || (length >= min && length <= max)) return undefined;
    return { kind: 'length', message: lengthError(min, max) };
  });
}

function requiredText(path: SchemaPath<string>, min: number, max: number) {
  required(path, { message: consts.REQUIRED_VALID_ERROR });
  textLength(path, min, max);
}

export function requiredEmail(path: SchemaPath<string>) {
  required(path, { message: consts.REQUIRED_VALID_ERROR });
  pattern(path, consts.EMAIL_REGEX, { message: consts.EMAIL_VALID_ERROR });
}

export const companySchema = schema<CompanyFormModel>((path) => {
  requiredText(path.company_name, 3, 30);
  required(path.company_code, { message: consts.REQUIRED_VALID_ERROR });
  pattern(path.company_code, consts.COMPANY_CODE_REGEX, {
    message: consts.COMPANY_CODE_VALID_ERROR,
  });
  textLength(path.address, 3, 90);
  pattern(path.email, consts.EMAIL_REGEX, { message: consts.EMAIL_VALID_ERROR });
  pattern(path.phone, consts.PHONE_REGEX, { message: consts.PHONE_VALID_ERROR });
});

export const employeeSchema = schema<EmployeeFormModel>((path) => {
  requiredText(path.first_name, 1, 20);
  requiredText(path.last_name, 1, 20);
  pattern(path.phone, consts.PHONE_REGEX, { message: consts.PHONE_VALID_ERROR });
});

export const routeSchema = schema<BusRouteFormModel>((path) => {
  requiredText(path.route_number, 1, 4);
  for (const stops of [path.fwd, path.back]) {
    minLength(stops, consts.MIN_STOPS);
    applyEach(stops, (stop) => requiredText(stop, 5, 30));
  }
});

export function focusFirstError(field: FieldTree<unknown>) {
  field().errorSummary()[0]?.fieldTree().focusBoundControl();
}
