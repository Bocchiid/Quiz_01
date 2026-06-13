<template>
  <el-card style="max-width: 480px">
    <template #header>
      <el-row class="row-bg" justify="space-between">
        <el-button type="primary" :icon="ArrowLeft" @click="goBack">返回</el-button>
        <span>{{ index + 1 }} / {{ total }}</span>
      </el-row>
      <div class="card-header">
        <span>{{ question.description }}</span>
      </div>
    </template>

    <div v-if="isSingle">
      <el-radio-group
        v-model="selectedSingleAnswer"
        class="radio-group"
        @change="checkSingleAnswer"
        :disabled="showAns"
      >
        <el-radio
          v-for="(choiceDescription, choice) in question.choices"
          :key="choice"
          :value="choice"
          size="large"
          border
          >{{ choice }}. {{ choiceDescription }}</el-radio
        >
      </el-radio-group>
    </div>

    <div v-else>
      <el-checkbox-group v-model="selectedMultiAnswer" :disabled="showAns">
        <el-checkbox
          v-for="(choiceDescription, choice) in question.choices"
          :key="choice"
          :label="choice"
          size="large"
          border
          >{{ choice }}. {{ choiceDescription }}
        </el-checkbox>
      </el-checkbox-group>
    </div>

    <el-row class="row-bg" justify="space-between" align="middle">
      <span>
        <el-input-number v-model="currentIndex" :min="1" :max="total">
          <template #decrease-icon>
            <el-icon>
              <ArrowDown />
            </el-icon>
          </template>
          <template #increase-icon>
            <el-icon>
              <ArrowUp />
            </el-icon>
          </template>
        </el-input-number>
        <el-button @click="skipToIndex">跳转</el-button>
      </span>
      <el-checkbox-button v-model="showAns" label="显示答案" size="large" />
      <el-button v-if="!isSingle" type="primary" @click="checkMultiAnswer" :disabled="showAns">
        提交选项
      </el-button>
    </el-row>

    <div v-if="showRes" class="result-wrapper">
      <el-result
        :title="`正确答案: ${props.question.answer}`"
        :sub-title="isCorrect ? '回答正确' : '回答错误'"
        :icon="isCorrect ? 'success' : 'error'"
      />
    </div>

    <div style="display: flex">
      <el-button-group class="mb-4" style="flex: 1">
        <el-button
          type="primary"
          :icon="ArrowLeft"
          :disabled="index === 0"
          @click="goToPrevQues"
          style="width: 50%"
        >
          上一题
        </el-button>
        <el-button
          type="primary"
          :disabled="index === total - 1"
          @click="goToNextQues"
          style="width: 50%"
        >
          下一题<el-icon class="el-icon--right"><ArrowRight /></el-icon>
        </el-button>
      </el-button-group>
    </div>
  </el-card>
</template>

<script setup lang="ts">
import type { Question } from "@/types/question/question";
import { ref, computed, watch } from "vue";
import { ArrowLeft, ArrowRight, ArrowDown, ArrowUp } from "@element-plus/icons-vue";
import { useRouter } from "vue-router";

const props = defineProps<{
  question: Question;
  index: number;
  total: number;
}>();

const emit = defineEmits<{
  (e: "prev"): void;
  (e: "next"): void;
  (e: "skip", index: number): void;
}>();

const router = useRouter();

const selectedSingleAnswer = ref<string>("");
const selectedMultiAnswer = ref<string[]>([]);

const isCorrect = ref<boolean>(false);
const showRes = ref<boolean>(false);

const currentIndex = ref<number>(props.index + 1);

const showAns = ref<boolean>(false);

const isSingle = computed(() => {
  return props.question.answer.length === 1;
});

const checkSingleAnswer = () => {
  const correctAnswer = props.question.answer;
  const userAnswer = selectedSingleAnswer.value;

  isCorrect.value = correctAnswer === userAnswer;
  showRes.value = true;

  // console.log(isCorrect.value)
};

const checkMultiAnswer = () => {
  const correctAnswer = props.question.answer as string;
  const userAnswer = [...selectedMultiAnswer.value].sort().join("");

  isCorrect.value = correctAnswer === userAnswer;
  showRes.value = true;

  // console.log(isCorrect.value);
};

const goToPrevQues = () => {
  emit("prev");
};

const goToNextQues = () => {
  emit("next");
};

watch(
  () => props.index,
  (newIndex) => {
    currentIndex.value = newIndex + 1;
    selectedSingleAnswer.value = "";
    selectedMultiAnswer.value = [];

    isCorrect.value = false;
    showRes.value = false;

    if (showAns.value) {
      if (isSingle.value) {
        selectedSingleAnswer.value = props.question.answer;
      } else {
        selectedMultiAnswer.value = props.question.answer.split("");
      }

      isCorrect.value = true;
      showRes.value = true;
    }
  },
);

watch(
  () => showAns.value,
  () => {
    if (showAns.value) {
      if (isSingle.value) {
        selectedSingleAnswer.value = props.question.answer;
      } else {
        selectedMultiAnswer.value = props.question.answer.split("");
      }

      isCorrect.value = true;
      showRes.value = true;
    } else {
      if (isSingle.value) {
        selectedSingleAnswer.value = "";
      } else {
        selectedMultiAnswer.value = [];
      }

      isCorrect.value = false;
      showRes.value = false;
    }
  },
);

const skipToIndex = () => {
  emit("skip", currentIndex.value - 1);
};

const goBack = () => {
  router.back();
};
</script>

<style scoped>
/* 1. 接管 radio-group 的布局，强制变成纵向排列 */
:deep(.el-radio-group) {
  display: flex !important;
  flex-direction: column !important;
  gap: 12px !important;
  width: 100%;
}

/* 2. 让每个带边框的 radio 都占满一整行 */
:deep(.el-radio.is-bordered) {
  display: flex !important;
  width: 100% !important;
  margin: 0 !important;
  box-sizing: border-box;
}

/* 3. 处理 radio 长文字的换行和对齐 */
:deep(.el-radio__label) {
  white-space: normal !important;
  word-break: break-word;
  flex: 1;
  line-height: 1.5;
  padding-left: 8px;
}

/* 4. 接管 checkbox-group 的布局，强制变成纵向排列 */
:deep(.el-checkbox-group) {
  display: flex !important;
  flex-direction: column !important;
  gap: 12px !important;
  width: 100%;
}

/* 5. 让每个带边框的 checkbox 都占满一整行 */
:deep(.el-checkbox.is-bordered) {
  display: flex !important;
  width: 100% !important;
  margin: 0 !important;
  box-sizing: border-box;
}

/* 6. 处理 checkbox 长文字的换行和对齐 */
:deep(.el-checkbox__label) {
  white-space: normal !important;
  word-break: break-word;
  flex: 1;
  line-height: 1.5;
  padding-left: 8px;
}

/* 7. checkbox 的 input 区域固定宽度，防止缩放 */
:deep(.el-checkbox__input) {
  flex-shrink: 0;
  margin-top: 2px;
}

/* 8. radio 的 input 区域固定宽度，防止缩放 */
:deep(.el-radio__input) {
  flex-shrink: 0;
  margin-top: 2px;
}

/* 禁用状态下，选中的 radio 保持边框高亮 */
:deep(.el-radio.is-disabled.is-checked .el-radio__inner) {
  background-color: var(--el-color-primary) !important;
  border-color: var(--el-color-primary) !important;
}

:deep(.el-radio.is-disabled.is-checked) {
  background-color: #f5f7fa;
}

/* 禁用状态下，选中的 checkbox 保持边框高亮 */
:deep(.el-checkbox.is-disabled.is-checked .el-checkbox__inner) {
  background-color: var(--el-color-primary) !important;
  border-color: var(--el-color-primary) !important;
}

:deep(.el-checkbox.is-disabled.is-checked) {
  background-color: #f5f7fa;
}

/* 保持边框可见，不被置灰 */
:deep(.el-radio.is-disabled .el-radio__inner),
:deep(.el-checkbox.is-disabled .el-checkbox__inner) {
  border-color: #dcdfe6 !important;
}

:deep(.el-radio.is-disabled.is-checked .el-radio__label),
:deep(.el-checkbox.is-disabled.is-checked .el-checkbox__label) {
  color: #606266 !important;
}
</style>
