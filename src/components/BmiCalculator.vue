<script setup>
import { ref,computed } from 'vue'
import {bmiValue,bmiCategory} from '../logic.js'
const height = ref('')
const weight = ref('')
const bmi = computed(()=>bmiValue(height.value,weight.value))
const result = computed(()=>bmiCategory(bmi.value))
</script>
<template>
<div class="demo-grid"><div>
  <h3>BMI 計算機</h3><p>保留原本作品的身高、體重與即時計算功能。</p>
  <div class="fields"><label>身高（cm）<input v-model.number="height" type="number" min="1" max="300" placeholder="例如：170"></label>
  <label>體重（kg）<input v-model.number="weight" type="number" min="1" max="500" placeholder="例如：65"></label></div>
  <button class="btn secondary" @click="height=170;weight=65">輸入範例</button>
  <button class="btn ghost" @click="height='';weight=''">清空</button>
 </div><div class="result-card"><span>BMI</span><strong>{{bmi===null?'--':bmi.toFixed(1)}}</strong><b>{{result}}</b><small>僅作課程程式示範</small></div></div>
<div class="note">原始成果：<a href="https://github.com/a66528111/3B032088/blob/main/App.vue" target="_blank" rel="noopener noreferrer">GitHub App.vue</a>。本版保留 ref、computed 與 v-model.number 的設計。</div>
</template>
