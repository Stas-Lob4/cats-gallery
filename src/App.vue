<script setup lang="ts">
import GalleryPhotos from '@/components/gallery-photos/GalleryPhotos.vue'
import { onMounted, ref } from 'vue'
import CatService, { type CatImage } from '@/services/cats.service.ts'

import styles from './App.module.css'

const cats = ref<CatImage[]>([])
const loading = ref(true)

const loadCats = async () => {
  loading.value = true
  try {
    const data = await CatService.fetchCats(6)

    cats.value = data
  } catch (error) {
    console.error('Failed to load cats:', error)
  } finally {
    loading.value = false
  }
}

const refreshCats = () => {
  loadCats()
}

onMounted(() => {
  loadCats()
})
</script>

<template>
  <div id="app">
    <div :class="styles.container">
      <div :class="styles.header">
        <h1 :class="styles.title">HappyCats</h1>
        <button :class="styles.refreshButton" @click="refreshCats" :disabled="loading">
          {{ loading ? 'Loading...' : 'Refresh cats' }}
        </button>
      </div>
      <GalleryPhotos :cats="cats.slice(0, 6)" :loading="loading" />
    </div>
  </div>
</template>
