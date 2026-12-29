<script setup>
import BaseTag from './BaseTag.vue'
defineProps({project:{type:Object,required:true},active:Boolean})
defineEmits(['select'])
</script>
<template>
<article class="project-card" :class="{active}">
 <div class="project-icon">{{project.icon}}</div><h3>{{project.name}}</h3><p>{{project.note}}</p>
 <div class="tag-row"><BaseTag v-for="tag in project.tags" :key="tag" :label="tag"/></div>
 <button class="btn secondary" @click="$emit('select',project.id)">{{active?'已選取':'選取作品'}}</button>
</article>
</template>
