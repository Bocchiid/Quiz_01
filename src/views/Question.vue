<template>
  <div v-if="!loading" style="display: flex; align-items: center; justify-content: center">
    <QuestionCard
      :question="questions[index]!"
      :index="index"
      :total="questions.length"
      @prev="goToPrevQues"
      @next="goToNextQues"
      @skip="skipToIndex"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, computed } from "vue";
import QuestionCard from "@/components/question/QuestionCard.vue";
import type { Question } from "@/types/question/question.ts";
import { useRoute } from "vue-router";

const route = useRoute();

const allQuestions = ref<Question[]>([]);
const questions = ref<Question[]>([]);
const index = ref<number>(0);
const loading = ref<boolean>(true);

const baseUrl = import.meta.env.BASE_URL;

const isExam = computed(() => route.path === "/exam");

onMounted(async () => {
  // console.log(baseUrl)
  try {
    const response = await fetch(`${baseUrl}data/questions.json`);
    const data = await response.json();
    allQuestions.value = data;

    if (isExam.value) {
      questions.value = getRandomQuestions(data, 100);
    } else {
      questions.value = data;
    }
    // console.log(questions.value)
  } catch (error) {
    console.log(error);
  } finally {
    loading.value = false;
  }
});

const goToPrevQues = () => {
  if (index.value > 0) {
    index.value--;
  }
};

const goToNextQues = () => {
  if (index.value < questions.value.length - 1) {
    index.value++;
  }
};

const skipToIndex = (newIndex: number) => {
  if (newIndex >= 0 && newIndex < questions.value.length) {
    index.value = newIndex;
  }
};

const getRandomQuestions = (arr: Question[], count: number) => {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]] as any;
  }
  return shuffled.slice(0, count);
};

// const singleQuestion: Question = {
//   id: 1,
//   description: "马克思主义的理论基础是()",
//   choice: {
//     A: "剩余价值学说",
//     B: "马克思主义政治经济学",
//     C: "马克思主义哲学",
//     D: "科学社会主义"
//   },
//   answer: "C"
// }

// const multiQuestion: Question = {
//   id: 2,
//   description: "以下哪些是 Vue 的特性？",
//   choice: {
//     A: "响应式数据",
//     B: "组件化",
//     C: "虚拟DOM",
//     D: "jQuery集成",
//     E: "单向数据流"
//   },
//   answer: "ABCE"
// }
</script>

<style scoped></style>
