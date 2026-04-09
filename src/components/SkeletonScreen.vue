<script setup lang="ts">
/**
 * Skeleton Screen Component
 *
 * Displays loading animation while content is being fetched
 *
 * @author lvdaxianerplus
 * @date 2026-04-09
 */
</script>

<template>
  <div class="skeleton-screen">
    <div class="skeleton-line skeleton-title"></div>
    <div class="skeleton-line skeleton-subtitle"></div>
    <div class="skeleton-line"></div>
    <div class="skeleton-line"></div>
    <div class="skeleton-line skeleton-short"></div>
    <div class="skeleton-spacer"></div>
    <div class="skeleton-line skeleton-title"></div>
    <div class="skeleton-line"></div>
    <div class="skeleton-line skeleton-medium"></div>
    <div class="skeleton-line"></div>
    <div class="skeleton-line skeleton-short"></div>
    <div class="skeleton-spacer"></div>
    <div class="skeleton-line"></div>
    <div class="skeleton-line skeleton-long"></div>
    <div class="skeleton-line"></div>
  </div>
</template>

<style scoped>
.skeleton-screen {
  width: 100%;
  padding: 1.5rem;
  box-sizing: border-box;
}

.skeleton-line {
  height: 0.875rem;
  background: linear-gradient(
    90deg,
    var(--nav-border) 25%,
    var(--nav-text) 50%,
    var(--nav-border) 75%
  );
  background-size: 200% 100%;
  animation: skeleton-shimmer 1.8s ease-in-out infinite;
  border-radius: 6px;
  margin-bottom: 0.75rem;
  opacity: 0.4;
}

.skeleton-title {
  height: 1.5rem;
  width: 60%;
}

.skeleton-subtitle {
  height: 1rem;
  width: 40%;
  margin-bottom: 1.5rem;
}

.skeleton-short {
  width: 30%;
}

.skeleton-medium {
  width: 70%;
}

.skeleton-long {
  width: 90%;
}

.skeleton-spacer {
  height: 1.5rem;
}

@keyframes skeleton-shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
</style>
