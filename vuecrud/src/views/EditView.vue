<template>
  <div class="container">
    <div class="card shadow-sm mx-auto">
      <div class="card-header bg-white py-3">
         <h4 class="mb-0 fw-bold text-primary">{{ isEditing ? 'Edit' : 'Create' }} Patient</h4>
      </div>
      <div class="card-body p-4">
        <form @submit.prevent="savePatient">
          <div class="row g-3">
            <div class="col-md-6">
              <label for="name" class="form-label">Name <span class="text-danger">*</span></label>
              <input type="text" class="form-control" id="name" v-model="patient.name" required placeholder="First Name">
            </div>
            <div class="col-md-6">
              <label for="surName" class="form-label">Surname</label>
              <input type="text" class="form-control" id="surName" v-model="patient.surName" placeholder="Last Name">
            </div>
            
            <div class="col-md-6">
              <label for="email" class="form-label">Email</label>
              <input type="email" class="form-control" id="email" v-model="patient.email" placeholder="name@example.com">
            </div>
             <div class="col-md-6">
              <label for="cpf" class="form-label">CPF</label>
              <input type="text" class="form-control" id="cpf" v-model="patient.cpf" placeholder="000.000.000-00" v-maska="'###.###.###-##'">
            </div>
            
             <div class="col-md-6">
              <label for="dateBirth" class="form-label">Date of Birth</label>
              <input type="datetime-local" class="form-control" id="dateBirth" v-model="patient.dateBirth">
            </div>
            <div class="col-md-6">
              <label for="agreement" class="form-label">Agreement</label>
              <select class="form-select" id="agreement" v-model="patient.agreementId">
                <option :value="null" disabled>Select an agreement</option>
                <option v-for="agreement in agreements" :key="agreement.agreementId" :value="agreement.agreementId">
                  {{ agreement.agreementName }}
                </option>
              </select>
            </div>
          </div>

          <div class="d-flex justify-content-end gap-2 mt-4">
            <router-link to="/" class="btn btn-secondary">Cancel</router-link>
            <button type="submit" class="btn btn-primary px-4">Save</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>


<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { vMaska } from "maska/vue" 
import api from '../services/api';

const route = useRoute();
const router = useRouter();

const patient = ref({
  name: '',
  surName: '',
  email: '',
  cpf: '',
  dateBirth: '',
  agreementId: null
});
const agreements = ref([]);

const isEditing = computed(() => !!route.params.id);

const fetchAgreements = async () => {
  try {
    const response = await api.getAgreements();
    agreements.value = response.data;
  } catch (err) {
    console.error('Failed to fetch agreements', err);
  }
};

const fetchPatient = async (id) => {
  try {
    const response = await api.getPatient(id);
    patient.value = response.data;
    // Format date for input if necessary, currently assuming API returns ISO format compatible or handled
  } catch (err) {
    console.error('Failed to fetch patient', err);
    alert('Failed to load patient data.');
  }
};

const savePatient = async () => {
    try {
        const patientData = { ...patient.value };
        // Remove mask from CPF before sending
        if (patientData.cpf) {
             patientData.cpf = patientData.cpf.replace(/\D/g, '');
        }

        await api.createOrEditPatient(patientData);
        router.push('/');
    } catch (err) {
        console.error('Failed to save patient', err);
        alert('Failed to save patient.');
    }
};

onMounted(async () => {
    await fetchAgreements();
    if (isEditing.value) {
        await fetchPatient(route.params.id);
    }
});
</script>
