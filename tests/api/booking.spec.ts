import { test, expect } from '@playwright/test';
import { BookingHelper } from '../../api/helpers/BookingHelper';

test.describe('Restful-Booker API Tests @api', () => {
  
  test('Create and Get Booking', async ({ request }) => {
    const helper = new BookingHelper(request);
    const bookingData = {
      firstname: "John",
      lastname: "Doe",
      totalprice: 111,
      depositpaid: true,
      bookingdates: { checkin: "2024-01-01", checkout: "2024-01-02" },
      additionalneeds: "Breakfast"
    };

    const created = await helper.createBooking(bookingData);
    expect(created.booking, "Booking was not created successfully").toMatchObject({ firstname: "John", lastname: "Doe" });
    
    const retrieved = await helper.getBooking(created.bookingid);
    expect(retrieved.firstname, "Retrieved firstname did not match expected value").toBe("John");
  });

  test('Delete Booking - Negative Case @api', async ({ request }) => {
    const helper = new BookingHelper(request);
    // Attempting to delete a non-existent booking ID
    const status = await helper.deleteBooking(999999, 'fake-token');
    expect(status, "Status code was not 405 for non-existent booking").toBe(405);
  });
});
