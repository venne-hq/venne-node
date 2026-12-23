import { VenneApiError } from '../../http/errors/throwable-error';
import { RawResponse } from '../../http/utils/fetcher';
import { HttpErrorBody } from '../types/HttpErrorBody';

export class TooManyRequestsError extends VenneApiError {
  public declare readonly body: HttpErrorBody;

  constructor(body: HttpErrorBody, rawResponse?: RawResponse) {
    super({ message: 'TooManyRequestsError', statusCode: 429, body, rawResponse });
    Object.setPrototypeOf(this, new.target.prototype);
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }

    this.name = 'TooManyRequestsError';
  }
}
