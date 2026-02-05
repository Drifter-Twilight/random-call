<template>
  <a-row class="h-full">
    <!-- 轮播轨道 -->
    <a-col :span="24"
      class="relative overflow-hidden box-border flex flex-nowrap h-full pt-[64px] transition-transform duration-400 ease-out will-change-transform">

      <div v-for="(item, index) in CARD" :key="item.title"
        class="flex flex-center relative h-full w-screen transition-transform duration-400 ease-out will-change-transform"
        :style="{ transform: `translateX(-${currentIndex * 100}%)` }">

        <Card 
          :index
          :status="item.status"
          :img="item.img" 
          :title="item.title" 
          :color="item.color" 
          :desc="item.desc" 
          :needData="item.needData"
          :modeType="item.modeType" class="transition-all duration-300" />
      </div>
    </a-col>


    <!-- 轮播控制组件 -->
    <a-col 
      :span="24" 
      class="z-20 absolute bottom-10 flex flex-center space-x-2">
      <icon-left @click="prev" size="3rem" class="cursor-pointer" style="color: var(--primary-color)" />

      <div
        ref="pointsRef"
        @mousedown="handlePointerDown"
        @touchstart="handlePointerDown"
        class="box-border flex flex-center space-x-4 p-2.5">
        <a-tooltip v-for="(item, index) in CARD" :key="item.title" @click="currentIndex = index" :content="item.title">
          <div @click="currentIndex == index"
            class="aspect-square box-border border-2 border-main-600 rounded-full w-5 cursor-pointer"
            :class="{ 
              'bg-main-600': currentIndex === index,
              'opacity-30': item.status !== CARD_STATUS.STABLE,
            }"></div>
        </a-tooltip>
      </div>

      <icon-right @click="next" size="3rem" class="cursor-pointer" style="color: var(--primary-color)" />
    </a-col>
  </a-row>
</template>

<script setup lang="ts">
import { ref, useTemplateRef, reactive, onMounted, onUnmounted } from 'vue';
import { IconLeft, IconRight } from '@arco-design/web-vue/es/icon';
import Card from '@/components/Home/Card/index.vue';
import { CARD, CARD_STATUS } from '@/constant/card';

const currentIndex = ref(0)
const totalPoints = ref(CARD.length)

// 导航方法
const prev = () => {
  currentIndex.value = (currentIndex.value - 1 + totalPoints.value) % totalPoints.value
}

const next = () => {
  currentIndex.value = (currentIndex.value + 1) % totalPoints.value
}

const points = useTemplateRef('pointsRef')
const sliderBoxRect = reactive({ left: 0, width: 0, top: 0, height: 0 })
// 更新滑动区域边界信息
const updateSliderBoxRect = () => {
  if (!points.value) return
  
  const rect = points.value.getBoundingClientRect()
  sliderBoxRect.left = rect.left
  sliderBoxRect.width = rect.width
  sliderBoxRect.top = rect.top
  sliderBoxRect.height = rect.height
}

// 计算当前索引
const calculateCurrentIndex = (clientX: number): number => {
  if (!sliderBoxRect.width) return 1
  
  // 计算指针相对于滑动区域的水平位置
  let relativeX = clientX - sliderBoxRect.left
  
  // 限制在滑动区域内
  relativeX = Math.max(0, Math.min(relativeX, sliderBoxRect.width))
  
  // 计算当前位置对应的索引 (1-13)
  const index = Math.floor((relativeX / sliderBoxRect.width) * totalPoints.value) + 1
  
  // 确保索引在有效范围内
  return Math.max(1, Math.min(index, totalPoints.value))
}

// 更新显示
const updateDisplay = (index: number) => {

  // 更新当前索引
  currentIndex.value = index - 1
}

const isPressed = ref(false)
const isIdle = ref(true)

// 处理指针按下
const handlePointerDown = (e: MouseEvent | TouchEvent) => {
  isPressed.value = true
  isIdle.value = false
  
  // 更新滑动区域边界信息
  updateSliderBoxRect()
  
  // 获取指针位置
  const clientX = e.type.includes('mouse') ? (e as MouseEvent).clientX : (e as TouchEvent).touches[0].clientX
  
  // 计算并更新当前索引
  const index = calculateCurrentIndex(clientX)
  updateDisplay(index)
  
  // 阻止默认行为
  e.preventDefault()
}

// 处理指针移动
const handlePointerMove = (e: MouseEvent | TouchEvent) => {
  // 只有在按下状态才处理移动事件
  if (!isPressed.value) return
  
  // 获取指针位置
  const clientX = e.type.includes('mouse') ? (e as MouseEvent).clientX : (e as TouchEvent).touches[0].clientX
  
  // 计算并更新当前索引
  const index = calculateCurrentIndex(clientX)
  updateDisplay(index)
  
  // 阻止默认行为
  e.preventDefault()
}

// 处理指针释放
const handlePointerUp = () => {
  if (!isPressed.value) return
  
  isPressed.value = false
  
  // 延迟重置状态
  setTimeout(() => {
    if (!isPressed.value) {
      isIdle.value = true
    }
  }, 1000)
}

onMounted(() => {
  window.addEventListener('mousemove', handlePointerMove)
  window.addEventListener('touchmove', handlePointerMove, { passive: false })
  window.addEventListener('mouseup', handlePointerUp)
  window.addEventListener('touchend', handlePointerUp)
  
  // 初始更新滑动区域边界信息
  updateSliderBoxRect()
})

onUnmounted(() => {
  window.removeEventListener('mousemove', handlePointerMove)
  window.removeEventListener('touchmove', handlePointerMove)
  window.removeEventListener('mouseup', handlePointerUp)
  window.removeEventListener('touchend', handlePointerUp)
})
</script>

<style scoped></style>