<script setup lang="ts">
import { ref } from 'vue';
import styles from './PhotoItem.module.css'

interface Props {
  url?: string;
  alt?: string;
  loading?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  alt: 'Cat photo-item',
  loading: false
});

const emit = defineEmits<{
  click: [url: string]
}>();

const imageLoaded = ref(false);

const handleImageLoad = () => {
  imageLoaded.value = true;
};

const handleClick = () => {
  if (props.url && !props.loading) {
    emit('click', props.url);
  }
};
</script>

<template>
  <div :class="styles.photoContainer" @click="handleClick">
    <div v-if="loading" :class="styles.skeleton"></div>
    <template v-else>
      <div v-if="!imageLoaded" :class="styles.skeleton"></div>
      <img
        :src="url"
        :alt="alt"
        :class="[styles.photo, { [styles.loaded as string]: imageLoaded }]"
        @load="handleImageLoad"
      />
    </template>
  </div>
</template>
