<template>
  <div
    style="
      height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
    "
  >
    <div style="display: flex; flex-direction: column; gap: 20px; width: 160px">
      <el-button
        type="primary"
        size="large"
        style="width: 100%; display: block; margin: 0"
        @click="goToQuestion"
        >马原题库</el-button
      >
      <el-button
        type="primary"
        size="large"
        style="width: 100%; display: block; margin: 0"
        @click="goToExam"
        >模拟考试</el-button
      >
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from "vue-router";

const router = useRouter();

const goToQuestion = () => {
  router.push("/question");
};

const goToExam = () => {
  router.push("/exam");
};
</script>

<style scoped></style>
