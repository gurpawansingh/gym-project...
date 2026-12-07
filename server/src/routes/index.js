import { json, Router } from 'express';
import { createAppointment, getAvailability } from '../controllers/appointments.js';
import { createEnquiry } from '../controllers/contact.js';

const apiRouter = Router();

apiRouter.get('/health', (_request, response) => {
  response.json({ status: 'ok' });
});

apiRouter.post('/contact', json({ limit: '8kb' }), createEnquiry);
apiRouter.get('/appointments/availability', getAvailability);
apiRouter.post('/appointments', json({ limit: '8kb' }), createAppointment);

apiRouter.use('/contact', (error, _request, response, next) => {
  if (error.type === 'entity.parse.failed') {
    return response.status(400).json({ error: 'Send valid JSON with the enquiry.' });
  }
  if (error.type === 'entity.too.large') {
    return response.status(413).json({ error: 'The enquiry exceeded the size limit.' });
  }
  return next(error);
});

apiRouter.use('/appointments', (error, _request, response, next) => {
  if (error.type === 'entity.parse.failed') {
    return response.status(400).json({ error: 'Send valid JSON with the appointment.' });
  }
  if (error.type === 'entity.too.large') {
    return response.status(413).json({ error: 'The appointment exceeded the size limit.' });
  }
  return next(error);
});

export default apiRouter;
