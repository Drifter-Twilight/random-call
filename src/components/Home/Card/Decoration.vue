<template>
  <div class="sphere relative rounded-full aspect-square">
     <div  
        v-for="item in 3" :key="item"
        class="sphere float absolute aspect-square rounded-full"
        :class="{
          'float-1': item == 1,
          'float-2': item == 2,
          'float-3': item == 3,
        }"
        :style="{
          width: `${getRandom(20, 60)}%`,
          left: `${getRandomNumberInRanges(-15, 100, 20, 80)}%`,
          top: `${getRandomNumberInRanges(-15, 100, 20, 80)}%`,
        }"></div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { getRandom, getRandomNumberInRanges, } from '@/utils/random'

const props = defineProps({
  bgColor: String
})
</script>

<style scoped>
/* 第一个盒子的漂浮动画 - 波浪式 */
        @keyframes float1 {
            0%, 100% {
                transform: translateY(0) translateX(0) rotate(0deg);
            }
            25% {
                transform: translateY(-10px) translateX(10px) rotate(5deg);
            }
            50% {
                transform: translateY(5px) translateX(-5px) rotate(-3deg);
            }
            75% {
                transform: translateY(-10px) translateX(-5px) rotate(2deg);
            }
        }
        
        /* 第二个盒子的漂浮动画 - 椭圆轨道 */
        @keyframes float2 {
            0%, 100% {
                transform: translate(0, 0) rotate(0deg);
            }
            25% {
                transform: translate(15px, -20px) rotate(10deg);
            }
            50% {
                transform: translate(-10px, -10px) rotate(-5deg);
            }
            75% {
                transform: translate(-20px, 5px) rotate(8deg);
            }
        }
        
        /* 第三个盒子的漂浮动画 - 随机漂浮 */
        @keyframes float3 {
            0%, 100% {
                transform: translate(0, 0) rotate(0deg) scale(1);
            }
            20% {
                transform: translate(-15px, -10px) rotate(-8deg) scale(1.05);
            }
            40% {
                transform: translate(10px, -20px) rotate(5deg) scale(1.02);
            }
            60% {
                transform: translate(20px, 5px) rotate(-3deg) scale(0.98);
            }
            80% {
                transform: translate(-10px, 15px) rotate(7deg) scale(1.03);
            }
        }

.float-1 {
  animation: float1 15s ease-in-out infinite;
}

.float-2 {
  animation: float2 15s ease-in-out infinite;
}

.float-3 {
  animation: float3 15s ease-in-out infinite;
}

.sphere {
  background-color: v-bind(props.bgColor);
  background-image: 
    radial-gradient(circle at 25% 25%, rgba(255, 255, 255, .95) 5%, transparent);
  background-repeat: no-repeat;
  box-shadow: 3px 3px 15px -6px v-bind(props.bgColor);
}
</style>