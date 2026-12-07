# API

The Express API uses the `/api` prefix. Vite proxies requests to that prefix to the server during development.

| Method | Path | Response |
| --- | --- | --- |
| GET | `/api/health` | HTTP 200 with `{"status":"ok"}` |
| POST | `/api/contact` | HTTP 201 with the saved enquiry ID |
| GET | `/api/appointments/availability?date=YYYY-MM-DD` | Appointment types, booking window, and time slots for the selected date |
| POST | `/api/appointments` | HTTP 201 with the booking reference, or HTTP 409 if the slot was taken |

The health endpoint checks that the API process responds. Unknown routes return HTTP 404 with `{"error":"Route not found"}`.

Send callback enquiries as JSON with `name`, `email`, `phone`, and `topic`. The supported topics are `gym`, `equipment`, `academy`, `software`, `apparel`, `franchise`, and `careers`. `city` and `interest` are optional. Development enquiries are stored as individual JSON files in the ignored `server/.data/enquiries` directory.

Availability uses a sample Monday through Saturday schedule in `Asia/Kolkata` and a rolling 30-day booking window. Omitting the date selects the next scheduled day with a future slot.

Send an appointment as JSON with `serviceId`, `date`, `time` (24-hour HH:mm), `name`, `email`, and a UUID `requestId`. `phone` is optional. An exact retry for a reserved slot returns the existing reference with HTTP 200. All appointment types share one slot at each start time. Development bookings are stored in the ignored `server/.data/appointments` directory.

The planned API routes are listed in the [README](../README.md#-rest-api-requirements).
