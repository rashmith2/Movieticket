import EventEmitter from "events";

const bookingEvent = new EventEmitter();

bookingEvent.on("bookingConfirmed", (booking) => {

    console.log("====================================");
    console.log("BOOKING CONFIRMATION EVENT");
    console.log("====================================");

    console.log(`Booking ID : ${booking.booking_id}`);
    console.log(`User ID    : ${booking.user_id}`);
    console.log(`Show ID    : ${booking.show_id}`);
    console.log(`Seats      : ${booking.seat_ids.join(", ")}`);

    console.log("Booking Confirmed Successfully");
    console.log("====================================");

});

export default bookingEvent;