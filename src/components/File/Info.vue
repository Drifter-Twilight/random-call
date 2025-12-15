<template>
  <div class="file-info">
    <h3>已加载名单</h3>
    <p>文件名: <span>{{ fileName }}</span></p>
    <p>学生人数: <span>{{ studentCount }}</span></p>
    <button class="btn" @click="$emit('start-roll')">开始点名</button>
    <button class="btn btn-secondary" @click="$emit('change-file')">更换名单</button>
  </div>
</template>

<script setup lang="ts">
interface Props {
  fileName: string
  studentCount: number
}

interface Emits {
  (e: 'start-roll'): void
  (e: 'change-file'): void
}

defineProps<Props>()
defineEmits<Emits>()
</script>

<style scoped>
.file-info {
  margin: 20px 0;
  padding: 15px;
  background: #f9f9f9;
  border-radius: 8px;
}

.btn {
  background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
  color: white;
  border: none;
  padding: 12px 30px;
  border-radius: 50px;
  font-size: 1.2rem;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  margin: 10px;
}

.btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
}

.btn:active {
  transform: translateY(1px);
}

.btn-secondary {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}
</style>