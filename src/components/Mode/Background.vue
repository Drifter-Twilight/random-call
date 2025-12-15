<template>
   <TresPerspectiveCamera :position="[0, 0, 5]" />
      
   <!-- 主水球 -->
    <TresMesh ref="mainSphereRef" :geometry="sphereGeometry">
      <TresShaderMaterial
        :uniforms="mainSphereUniforms"
        :vertex-shader="waterVertexShader"
        :fragment-shader="waterFragmentShader"
      />
    </TresMesh>
    
    <!-- 粒子 -->
    <TresMesh
      v-for="(particle, index) in particles"
      :key="particle.id"
      :ref="(el) => setParticleRef(el, index)"
      :geometry="particleGeometry"
      :scale="particle.scale"
    >
      <TresShaderMaterial
        :uniforms="particle.uniforms"
        :vertex-shader="waterVertexShader"
        :fragment-shader="particleFragmentShader"
        transparent
      />
    </TresMesh>
</template>

<script setup lang='ts'>
import { ref, reactive, onMounted, watch } from 'vue'
import { TresCanvas, useLoop } from '@tresjs/core'
import { Vector3, SphereGeometry, ShaderMaterial, Color } from 'three'

// 类型定义
interface Particle {
  id: number
  position: Vector3
  scale: number
  initialPosition: Vector3
  targetPosition: Vector3 // 新增：目标位置
  speed: number
  opacity: number
  progress: number // 新增：移动进度
  uniforms: {
    time: { value: number }
    color: { value: number[] }
    opacity: { value: number }
  }
}

// 常量定义
const COLOR = new Color('#615DA4')
const MAX_PARTICLES = 30
const PARTICLE_SPEED_MIN = 0.5 // 调整为更合理的速度值
const PARTICLE_SPEED_MAX = 0.8
const PARTICLE_SCALE_MIN = 0.5
const PARTICLE_SCALE_MAX = 0.6
const SPAWN_RADIUS_MIN = 5
const SPAWN_RADIUS_MAX = 8

// 响应式数据
const mainSphereRef = ref()
const particleRefs = ref<(typeof TresMesh | null)[]>([])
const time = ref(0)
const particles = reactive<Particle[]>([])
let nextParticleId = 0

// 几何体
const sphereGeometry = new SphereGeometry(1, 32, 32)
const particleGeometry = new SphereGeometry(0.3, 16, 16)

// 着色器代码（保持不变）
const waterVertexShader = `
  uniform float time;
  varying vec3 vNormal;
  varying vec3 vPosition;
  
  void main() {
    vNormal = normal;
    vPosition = position;
    
    // 创建水波纹效果
    float wave1 = sin(position.x * 5.0 + time * 2.0) * 0.05;
    float wave2 = sin(position.z * 3.0 + time * 1.5) * 0.03;
    float wave3 = sin(position.y * 4.0 + time * 2.5) * 0.04;
    
    vec3 newPosition = position + normal * (wave1 + wave2 + wave3);
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
  }
`

const waterFragmentShader = `
  uniform vec3 color;
  
  void main() {
    gl_FragColor = vec4(color * 1.2, 1.0);
  }
`

const particleFragmentShader = `
  uniform vec3 color;
  uniform float opacity;
  
  void main() {
    gl_FragColor = vec4(color * 1.2, opacity);
  }
`

// 主水球的uniforms
const mainSphereUniforms = {
  time: { value: 0 },
  color: { value: COLOR }
}

// 粒子引用设置
const setParticleRef = (el: typeof TresMesh | null, index: number) => {
  particleRefs.value[index] = el
}

// 创建新粒子
const createParticle = (): Particle => {
  const radius = SPAWN_RADIUS_MIN + Math.random() * (SPAWN_RADIUS_MAX - SPAWN_RADIUS_MIN)
  const theta = Math.random() * Math.PI * 2
  const phi = Math.random() * Math.PI
  
  const position = new Vector3(
    radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.sin(phi) * Math.sin(theta),
    radius * Math.cos(phi)
  )
  
  const scale = PARTICLE_SCALE_MIN + Math.random() * (PARTICLE_SCALE_MAX - PARTICLE_SCALE_MIN)
  
  return {
    id: nextParticleId++,
    position,
    scale,
    initialPosition: position.clone(),
    targetPosition: new Vector3(0, 0, 0), // 目标位置设为原点
    speed: PARTICLE_SPEED_MIN + Math.random() * (PARTICLE_SPEED_MAX - PARTICLE_SPEED_MIN),
    opacity: 0,
    progress: 0, // 初始进度为0
    uniforms: {
      time: { value: 0 },
      color: { value: COLOR },
      opacity: { value: 0 }
    }
  }
}

// 初始化粒子
const initializeParticles = () => {
  particles.splice(0, particles.length)
  for (let i = 0; i < MAX_PARTICLES; i++) {
    const particle = createParticle()
    particles.push(particle)
  }
}

// 更新粒子 - 修改后的匀速移动逻辑
const updateParticles = (delta: number) => {
  for (let i = 0; i < particles.length; i++) {
    const particle = particles[i]
    const mesh = particleRefs.value[i]
    
    if (!mesh) continue
    
    // 更新粒子材质时间
    particle.uniforms.time.value = time.value
    
    // 使用基于进度的匀速移动
    particle.progress += particle.speed * delta
    
    // 当进度超过1时，重置粒子
    if (particle.progress >= 1) {
      resetParticle(particle, i)
      continue
    }
    
    // 使用线性插值确保匀速移动
    particle.position.lerpVectors(
      particle.initialPosition, 
      particle.targetPosition, 
      particle.progress
    )
    
    mesh.position.copy(particle.position)
    
    // 计算透明度（基于移动进度）
    particle.opacity = Math.min(particle.progress * 2, 1) // 前半段渐入
    particle.uniforms.opacity.value = particle.opacity
    
    // 当粒子接近原点时，实现融合效果
    if (particle.progress > 0.7) {
      // 最后30%的进度开始缩小
      const fusionProgress = (particle.progress - 0.7) / 0.3
      const fusionScale = Math.max(0.1, 1 - fusionProgress)
      mesh.scale.set(
        fusionScale * particle.scale,
        fusionScale * particle.scale,
        fusionScale * particle.scale
      )
    } else {
      // 正常缩放
      mesh.scale.set(particle.scale, particle.scale, particle.scale)
    }
  }
}

// 重置粒子
const resetParticle = (particle: Particle, index: number) => {
  const newParticle = createParticle()
  Object.assign(particle, newParticle)
  
  // 更新mesh引用
  const mesh = particleRefs.value[index]
  if (mesh) {
    mesh.position.copy(newParticle.position)
    mesh.scale.set(newParticle.scale, newParticle.scale, newParticle.scale)
  }
}

// 渲染循环
const { onRender } = useLoop()

onRender(({ delta }) => {
  time.value += delta
  
  // 更新主水球材质
  if (mainSphereRef.value?.material) {
    mainSphereRef.value.material.uniforms.time.value = time.value * 1.8
  }
  
  // 更新粒子
  updateParticles(delta)
})

// 初始化
onMounted(() => {
  initializeParticles()
})
</script>

<style scoped>
</style>