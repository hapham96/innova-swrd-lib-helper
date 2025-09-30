import { AbstractControl, FormGroup } from '@angular/forms';
export declare const MILE_TO_KM_RATE = 1.60934;
export declare const MAX_MILEAGE_VALUE = 999999;
export declare const MAX_MILEAGE_VALUE_KM: number;
export declare function ValidateVin(control: AbstractControl): {
    invalidVin: boolean;
} | null;
export declare function ValidateMileage(control: AbstractControl): {
    invalidMileage: boolean;
} | null;
export declare function ValidateMileageKm(control: AbstractControl): {
    invalidMileage: boolean;
} | null;
export declare function ValidateExpiredCard(control: AbstractControl): {
    invalid: boolean;
} | null;
export declare function ValidateZipPostalCode(control: AbstractControl): {
    invalid: boolean;
} | null;
export declare function ValidateZipPostalCodeCA(control: AbstractControl): {
    invalid: boolean;
} | null;
export declare function ValidateChecked(c: AbstractControl): {
    [key: string]: boolean;
};
export declare function compareValue(controlName: string, matchingControlName: string): (formGroup: FormGroup) => void;
