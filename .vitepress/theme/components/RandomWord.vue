<script setup lang="ts">
import { ref, onMounted } from 'vue'

interface WordItem {
  num: number
  word: string
}

const words = ref<WordItem[]>([])
const currentWord = ref<WordItem | null>(null)
const loading = ref(true)
const error = ref('')

// 加载单词列表
onMounted(async () => {
  try {
    const res = await fetch('/word-list.json')
    if (!res.ok) throw new Error('加载失败')
    words.value = await res.json()
    pickRandom()
  } catch (e) {
    error.value = '无法加载单词列表'
  } finally {
    loading.value = false
  }
})

// 随机选择单词
function pickRandom() {
  if (words.value.length === 0) return
  const idx = Math.floor(Math.random() * words.value.length)
  currentWord.value = words.value[idx]
}

// 跳转到单词页面
function goToWord() {
  if (currentWord.value) {
    window.location.href = `/${currentWord.value.num}_solution`
  }
}
</script>

<template>
  <div class="random-word-container">
    <div v-if="loading" class="loading">加载中...</div>
    <div v-else-if="error" class="error">{{ error }}</div>
    <div v-else class="random-word-card">
      <div class="word-display">
        <span class="word-text">{{ currentWord?.word }}</span>
      </div>
      <div class="actions">
        <button class="btn btn-primary" @click="pickRandom">
          🎲 换一个
        </button>
        <button class="btn btn-secondary" @click="goToWord">
          📖 查看详情
        </button>
      </div>
      <div class="stats">
        共 {{ words.length }} 个词汇
      </div>
    </div>
  </div>
</template>

<style scoped>
.random-word-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 60vh;
  padding: 2rem;
}

.loading, .error {
  font-size: 1.2rem;
  color: var(--vp-c-text-2);
}

.random-word-card {
  text-align: center;
  padding: 3rem;
  border-radius: 16px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  max-width: 500px;
  width: 100%;
}

.word-display {
  margin-bottom: 2rem;
}

.word-text {
  font-size: 2.5rem;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  word-break: break-word;
}

.actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 1.5rem;
}

.btn {
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  border: none;
  transition: all 0.2s;
}

.btn-primary {
  background: var(--vp-c-brand-1);
  color: white;
}

.btn-primary:hover {
  background: var(--vp-c-brand-2);
}

.btn-secondary {
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  border: 1px solid var(--vp-c-divider);
}

.btn-secondary:hover {
  background: var(--vp-c-bg-soft);
}

.stats {
  font-size: 0.9rem;
  color: var(--vp-c-text-2);
}
</style>