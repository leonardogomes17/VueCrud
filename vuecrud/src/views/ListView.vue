<template>
  <div class="container">
    <div class="card shadow-sm">
      <div class="card-header bg-white py-3 d-flex justify-content-between align-items-center">
        <h4 class="mb-0 fw-bold text-primary">List of Patients</h4>
        <router-link to="/create" class="btn btn-primary d-flex align-items-center gap-2">
            <span class="fs-5">+</span> Add New
        </router-link>
      </div>
      
      <div class="card-body">
        <div v-if="loading" class="text-center py-5">
          <div class="spinner-border text-primary" role="status" style="width: 3rem; height: 3rem;">
            <span class="visually-hidden">Loading...</span>
          </div>
          <p class="mt-2 text-muted">Loading patients...</p>
        </div>

        <div v-else-if="error" class="alert alert-danger d-flex align-items-center" role="alert">
          <div>{{ error }}</div>
        </div>

        <div v-else class="table-responsive">
          <table class="table table-hover table-bordered align-middle">
            <thead class="table-light">
              <tr>
                <th class="py-3">Name</th>
                <th class="py-3">Email</th>
                <th class="py-3">CPF</th>
                <th class="py-3 text-center" style="width: 200px;">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="patient in patients" :key="patient.patientId">
                <td class="fw-medium">{{ patient.name }} {{ patient.surName }}</td>
                <td>{{ patient.email }}</td>
                <td>{{ patient.cpf }}</td>
                <td class="text-center">
                  <div class="btn-group" role="group">
                    <router-link :to="`/edit/${patient.patientId}`" class="btn btn-outline-warning btn-sm">Edit</router-link>
                    <button @click="deletePatient(patient.patientId)" class="btn btn-outline-danger btn-sm">Delete</button>
                  </div>
                </td>
              </tr>
              <tr v-if="patients.length === 0">
                <td colspan="4" class="text-center py-5 text-muted">
                    No patients found.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>


<script setup>
import { ref, onMounted } from 'vue';
import api from '../services/api';

const patients = ref([]);
const loading = ref(true);
const error = ref(null);

const fetchPatients = async () => {
    loading.value = true;
    error.value = null;
    try {
        const response = await api.getPatients();
        patients.value = response.data;
    } catch (err) {
        error.value = 'Failed to load patients.';
        console.error(err);
    } finally {
        loading.value = false;
    }
};

const deletePatient = async (id) => {
    if (!confirm('Are you sure you want to delete this patient?')) return;
    
    try {
        await api.deletePatient(id);
        await fetchPatients(); // Refresh list
    } catch (err) {
        alert('Failed to delete patient.');
        console.error(err);
    }
};

onMounted(fetchPatients);
</script>
