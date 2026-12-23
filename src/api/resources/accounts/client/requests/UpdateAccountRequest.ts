import { AddressParams, addressParams } from '../../../../types/AddressParams';

export interface UpdateAccountRequest {
  /** The ID of the account, prefixed with `acc_`. */
  id: string;
  /** Your own reference for this account. Up to 255 characters. `null` removes it. */
  reference_id?: string | null;
  /** The person's first name, or given names. Up to 100 characters. Can't be removed. */
  first_name?: string;
  /** The person's last name. Up to 100 characters. Can't be removed. */
  last_name?: string;
  /** The person's date of birth, in `YYYY-MM-DD` format. Can't be in the future. Can't be removed. */
  date_of_birth?: string;
  /** The person's email address. Up to 254 characters. `null` removes it. */
  email?: string | null;
  /** The person's phone number, in E.164 format. A number without a country code is read as a UK number. Up to 32 characters. `null` removes it. */
  phone?: string | null;
  address?: AddressParams | null;
  /** The ID of an artefact [uploaded](/api/v2/upload-artefact) with `purpose` `FACE_SCAN`, prefixed with `art_`. Replaces the account's face scan. `null` removes it. */
  face_scan_id?: string | null;
}
