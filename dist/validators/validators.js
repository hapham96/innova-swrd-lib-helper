export const MILE_TO_KM_RATE = 1.60934;
export const MAX_MILEAGE_VALUE = 999999;
export const MAX_MILEAGE_VALUE_KM = MAX_MILEAGE_VALUE * MILE_TO_KM_RATE;
export function ValidateVin(control) {
    let re = new RegExp('^[a-zA-Z0-9]{17}$');
    if (control.value.length && !control.value.match(re)) {
        return { invalidVin: true };
    }
    return null;
}
export function ValidateMileage(control) {
    if (isNaN(control.value) ||
        control.value <= 0 ||
        control.value > MAX_MILEAGE_VALUE) {
        return { invalidMileage: true };
    }
    return null;
}
export function ValidateMileageKm(control) {
    if (isNaN(control.value) ||
        control.value <= 0 ||
        control.value > MAX_MILEAGE_VALUE_KM) {
        return { invalidMileage: true };
    }
    return null;
}
export function ValidateExpiredCard(control) {
    let re = new RegExp('^(0[1-9]|1[0-2])\/2([0-9]{3})$');
    if (control.value.length && !control.value.match(re)) {
        return { invalid: true };
    }
    return null;
}
export function ValidateZipPostalCode(control) {
    let re = new RegExp('^\\d{5}(?:[-\\s]\\d{4})?$');
    if (control.value.length && !control.value.match(re)) {
        return { invalid: true };
    }
    return null;
}
export function ValidateZipPostalCodeCA(control) {
    let re = new RegExp(/^[A-Za-z]\d[A-Za-z] \d[A-Za-z]\d$/);
    if (control.value.length && !control.value.match(re)) {
        return { invalid: true };
    }
    return null;
}
export function ValidateChecked(c) {
    const rv = {};
    if (!c.value) {
        rv.notChecked = true;
    }
    return rv;
}
export function compareValue(controlName, matchingControlName) {
    return (formGroup) => {
        const control = formGroup.controls[controlName];
        const matchingControl = formGroup.controls[matchingControlName];
        if (matchingControl.errors && !matchingControl.errors.notMatch) {
            return;
        }
        if (control.value !== matchingControl.value) {
            matchingControl.setErrors({ notMatch: true });
        }
        else {
            matchingControl.setErrors(null);
        }
    };
}
