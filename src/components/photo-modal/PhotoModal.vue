<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import styles from './PhotoModal.module.css'

interface Props {
  imageUrl: string
  isOpen: boolean
}

const {isOpen, imageUrl} = defineProps<Props>();


const emit = defineEmits<{
  close: []
}>()

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape') {
    emit('close')
  }
}

onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <Transition name="modal">
    <div v-if="isOpen" :class="styles.overlay" @click="emit('close')">
      <div :class="styles.modal" @click.stop>
        <button :class="styles.closeButton" @click="emit('close')" aria-label="Close">
          ✕
        </button>
        <img :src="imageUrl" alt="Cat photo enlarged" :class="styles.image" />
      </div>
    </div>
  </Transition>
</template>
