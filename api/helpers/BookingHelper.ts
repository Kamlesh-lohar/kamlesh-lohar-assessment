import { APIRequestContext, expect } from '@playwright/test';

export class BookingHelper {
  readonly request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async createBooking(data: object) {
    const response = await this.request.post('/booking', { data });
    expect(response.status(), "Booking creation failed with status code " + response.status()).toBe(200);
    return await response.json();
  }

  async getBooking(id: number) {
    const response = await this.request.get(`/booking/${id}`);
    expect(response.status()).toBe(200);
    return await response.json();
  }

  async deleteBooking(id: number, token: string) {
    const response = await this.request.delete(`/booking/${id}`, {
      headers: { Cookie: `token=${token}` }
    });
    return response.status();
  }
}
