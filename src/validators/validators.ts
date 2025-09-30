import {
  AbstractControl,
  FormGroup
} from '@angular/forms';

export const MILE_TO_KM_RATE = 1.60934;
export const MAX_MILEAGE_VALUE = 999999;
export const MAX_MILEAGE_VALUE_KM = MAX_MILEAGE_VALUE * MILE_TO_KM_RATE;

export function ValidateVin(control: AbstractControl) {
  let re = new RegExp('^[a-zA-Z0-9]{17}$');
  if (control.value.length && !control.value.match(re)) {
    return { invalidVin: true };
  }
  return null;
}

export function ValidateMileage(control: AbstractControl) {
  if (
    isNaN(control.value) ||
    control.value <= 0 ||
    control.value > MAX_MILEAGE_VALUE
  ) {
    return { invalidMileage: true };
  }
  return null;
}

export function ValidateMileageKm(control: AbstractControl) {
  if (
    isNaN(control.value) ||
    control.value <= 0 ||
    control.value > MAX_MILEAGE_VALUE_KM
  ) {
    return { invalidMileage: true };
  }
  return null;
}

export function ValidateExpiredCard(control: AbstractControl) {
  let re = new RegExp('^(0[1-9]|1[0-2])\/2([0-9]{3})$');
  if (control.value.length && !control.value.match(re)) {
    return { invalid: true };
  }
  return null;
}

export function ValidateZipPostalCode(control: AbstractControl) {
  let re = new RegExp('^\\d{5}(?:[-\\s]\\d{4})?$');
  if (control.value.length && !control.value.match(re)) {
    return { invalid: true };
  }
  return null;
}
export function ValidateZipPostalCodeCA(control: AbstractControl) {
  let re = new RegExp(/^[A-Za-z]\d[A-Za-z] \d[A-Za-z]\d$/);
  if (control.value.length && !control.value.match(re)) {
    return { invalid: true };
  }
  return null;
}

export function ValidateChecked(c: AbstractControl): {
  [key: string]: boolean;
} {
  const rv: { [key: string]: boolean } = {};
  if (!c.value) {
    rv.notChecked = true;
  }
  return rv;
}

export function compareValue(controlName: string, matchingControlName: string) {
  return (formGroup: FormGroup) => {
    const control = formGroup.controls[controlName];
    const matchingControl = formGroup.controls[matchingControlName];
    if (matchingControl.errors && !matchingControl.errors.notMatch) {
      return;
    }
    if (control.value !== matchingControl.value) {
      matchingControl.setErrors({ notMatch: true });
    } else {
      matchingControl.setErrors(null);
    }
  };
}
