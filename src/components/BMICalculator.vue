<script setup lang="ts">
import { ref, computed } from 'vue';

const colorAlpha = (color: string, alpha: number) => {
	const r = parseInt(color.slice(1, 3), 16);
	const g = parseInt(color.slice(3, 5), 16);
	const b = parseInt(color.slice(5, 7), 16);
	return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

const limit = (value: number, min: number, max: number) => {
	return Math.max(min, Math.min(max, value));
};

const BMIInfo = [
  { index: 16,    text: "Выраженный дефицит массы тела",               color: "#30a7cfff" },
  { index: 18.5,  text: "Недостаточная (дефицит) массы тела",          color: "#2a96c1ff" },
  { index: 24.99, text: "Норма",                                       color: "#47a147ff" },
  { index: 30,    text: "Избыточная масса тела (предожирение)",        color: "#e2c101ff" },
  { index: 35,    text: "Ожирение первой степени",                     color: "#FFA500"   },
  { index: 40,    text: "Ожирение второй степени",                     color: "#FFA500"   },
  { index: Infinity, text: "Ожирение третьей степени (морбидное)",     color: "#FF0000"   },
];

const height = ref<number>(170);
const weight = ref<number>(60);

const bmi = computed(() => {
	return weight.value / (height.value / 100) ** 2;
});

const bmiCategory = computed(() => {
	return BMIInfo.find(category => bmi.value < category.index);
});
</script>

<style lang="scss">
.bmi-calculator {
	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: center;
	gap: 1.5rem;
	background-color: $surface-0;
	width: 25rem;
	border-radius: 8px;
	padding: 1.5rem;
	color: $text-primary;
  margin-block: auto 0;

	&__header {
		width: 100%;
		display: flex;
		justify-content: center;
		align-items: center;
		font-size: 1.25rem;
		font-weight: bold;
	}

	&__input {
		width: 65%;
		font-size: 1.15rem;
		
		display: flex;
		justify-content: space-between;
		align-items: center;

		& input {
			width: 40%;
			padding: 0.5rem;
			border: 1px solid grey;
			border-radius: 4px;
			font-size: 1rem;
			margin-left: auto;
		}
	}
	
	&__form {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		align-items: center;
		gap: 1rem;
		width: 100%;
		max-width: 400px;
	}

	&__result {
		width: 100%;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		padding: 1rem;
		border-radius: 4px;
		background-color: var(--bmi-category-background, transparent);
		color: var(--bmi-category-color, inherit);
		border: 2px solid var(--bmi-category-border, transparent);
		font-size: 1.25rem;
		font-weight: bold;

		& p:first-child {
			margin-bottom: 0.5rem;
		}

		& p:last-child {
			font-size: 1rem;
			font-weight: normal;
		}
	}
}
</style>

<template>
	<article class="bmi-calculator">
		<header class="bmi-calculator__header">
			<h2>Калькулятор ИМТ</h2>
		</header>
		<main>
			<form class="bmi-calculator__form">
				<label class="bmi-calculator__input">
					Рост, см:
					<input type="number" v-model.number="height" @input="height = limit(height, 1, 300)" />
				</label>
				<label class="bmi-calculator__input">
					Вес, кг:
					<input type="number" v-model.number="weight" @input="weight = limit(weight, 1, 645)" />
				</label>
			</form>
		</main>
		<footer class="bmi-calculator__result"
		v-if="Number.isFinite(bmi) && bmiCategory"
		:style="{
			'--bmi-category-background': colorAlpha(bmiCategory?.color || '#ffffff', 0.1),
			'--bmi-category-border': colorAlpha(bmiCategory?.color || '#ffffff', 0.25),
			'--bmi-category-color': bmiCategory?.color || '#000000',
		}">
			<p>Ваш ИМТ: {{ bmi.toFixed(2) }}</p>
			<p>{{ bmiCategory?.text }}</p>
		</footer>
	</article>
</template>
