import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://localhost:5132',
  headers: {
    'Content-Type': 'application/json',
  },
});

export default {
  // Patients
  getPatients() {
    return apiClient.get('/Patient/GetAll');
  },
  getPatient(id) {
    return apiClient.get(`/Patient/GetById?id=${id}`);
  },
  createOrEditPatient(patient) {
    return apiClient.post('/Patient/CreateOrEditPatient', patient);
  },
  deletePatient(id) {
    return apiClient.delete(`/Patient/Desactive?id=${id}`);
  },
  // Agreements
  getAgreements() {
    return apiClient.get('/Patient/GetAllAgreements');
  },
};
