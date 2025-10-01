<script setup lang="ts">
import PhotoItem from '../photo-item/PhotoItem.vue';
import PhotoModal from '../photo-modal/PhotoModal.vue';

import styles from './GalleryPhotos.module.css';
import { ref } from 'vue'
import type { CatImage } from '@/services/cats.service.ts'

interface Props {
  cats: CatImage[]
  loading: boolean
}

const {cats, loading} = defineProps<Props>();

const selectedImage = ref<string | null>(null)
const isModalOpen = ref(false)

const handlePhotoClick = (url: string) => {
  selectedImage.value = url
  isModalOpen.value = true
}

const closeModal = () => {
  isModalOpen.value = false
  selectedImage.value = null
}

</script>

<template>
  <div :class="styles.container">
    <div :class="styles.grid">
      <template v-if="loading">
        <PhotoItem v-for="i in 6" :key="`skeleton-${i}`" :loading="true" />
      </template>
      <template v-else>
        <PhotoItem
          v-for="cat in cats"
          :key="cat.id"
          :url="cat.url"
          :alt="`Cat ${cat.id}`"
          @click="handlePhotoClick"
        />
      </template>
    </div>

    <PhotoModal
      v-if="selectedImage"
      :image-url="selectedImage"
      :is-open="isModalOpen"
      @close="closeModal"
    />
  </div>
</template>
