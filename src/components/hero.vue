<script setup lang="ts">
import { computed, ref } from 'vue'

const projects = [
	{
		category: 'Web Dev',
		title: 'WEB APP VUE',
		description: "P\u00e1gina web realizada para una empresa del sector financiero. Se prioriz\u00f3 un dise\u00f1o simple y profesional.",
		technologies: ['C++', 'TypeScript', 'Angular', 'Figma'],
	},
	{
		category: 'Web Dev',
		title: 'PROYECTO 2',
		description: "A\u00f1ade aqu\u00ed una breve descripci\u00f3n de este proyecto.",
		technologies: ['Tecnologia 1', 'Tecnologia 2'],
	},
	{
		category: 'Data Analyst',
		title: 'PROYECTO 3',
		description: "A\u00f1ade aqu\u00ed una breve descripci\u00f3n de este proyecto.",
		technologies: ['Tecnologia 1', 'Tecnologia 2'],
	},
	{
		category: 'Web Dev',
		title: 'PROYECTO 4',
		description: "A\u00f1ade aqu\u00ed una breve descripci\u00f3n de este proyecto.",
		technologies: ['Tecnologia 1', 'Tecnologia 2'],
	},
	{
		category: 'Data Analyst',
		title: 'PROYECTO 5',
		description: "A\u00f1ade aqu\u00ed una breve descripci\u00f3n de este proyecto.",
		technologies: ['Tecnologia 1', 'Tecnologia 2'],
	},
]

const cardSlots = [0, 1, 2, 3, 4]
const selectedCategory = ref<'Web Dev' | 'Data Analyst'>('Web Dev')
const categoryProjects = computed(() =>
	projects.filter((project) => project.category === selectedCategory.value),
)
const activeIndex = ref(0)
const visualIndex = ref(0)
const currentProject = computed(() => categoryProjects.value[activeIndex.value]!)
const transitionPhase = ref<'idle' | 'enter'>('idle')
const wrappingIndex = ref(-1)
const enteringSide = ref<'left' | 'right'>('right')

function moveCarousel(direction: number) {
	if (transitionPhase.value !== 'idle') return

	wrappingIndex.value =
		direction === -1
			? (visualIndex.value - 2 + cardSlots.length) % cardSlots.length
			: (visualIndex.value + 2) % cardSlots.length
	enteringSide.value = direction === -1 ? 'right' : 'left'
	transitionPhase.value = 'enter'
	visualIndex.value =
		(visualIndex.value - direction + cardSlots.length) % cardSlots.length
	activeIndex.value =
		(activeIndex.value - direction + categoryProjects.value.length) % categoryProjects.value.length
}

function relativePosition(index: number) {
	let offset = (index - visualIndex.value + cardSlots.length) % cardSlots.length
	if (offset > Math.floor(cardSlots.length / 2)) offset -= cardSlots.length
	return offset
}

function positionClass(index: number) {
	if (index === wrappingIndex.value && transitionPhase.value === 'enter') {
		return `position-enter-${enteringSide.value}`
	}

	const position = relativePosition(index)
	if (position === 0) return 'position-center'
	if (position === -1) return 'position-left'
	if (position === 1) return 'position-right'
	if (position === -2) return 'position-far-left'
	return 'position-far-right'
}

function finishEntry(index: number) {
	if (index !== wrappingIndex.value || transitionPhase.value !== 'enter') return
	transitionPhase.value = 'idle'
	wrappingIndex.value = -1
}

function selectCategory(category: 'Web Dev' | 'Data Analyst') {
	selectedCategory.value = category
	activeIndex.value = 0
	visualIndex.value = 0
	wrappingIndex.value = -1
}

function selectProject(index: number) {
	if (transitionPhase.value !== 'idle') return
	activeIndex.value = index
	visualIndex.value = index % cardSlots.length
}
</script>

<template>
	<section class="hero" aria-label="Portafolio de proyectos">
		<div class="project-info" :key="activeIndex">
			<p class="eyebrow">Portafolio</p>
			<h2>{{ currentProject.title }}</h2>
			<p class="description">{{ currentProject.description }}</p>
			<p class="technology-heading">Tecnolog&#237;as utilizadas:</p>
			<ul class="technologies">
				<li v-for="technology in currentProject.technologies" :key="technology">
					{{ technology }}
				</li>
			</ul>
		</div>

		<div class="carousel" aria-roledescription="carrusel">
			<div class="role-tabs" role="tablist" aria-label="Categor&#237;a del proyecto">
				<button
					class="web-dev"
					:class="{ selected: currentProject.category === 'Web Dev' }"
					:aria-selected="currentProject.category === 'Web Dev'"
					:disabled="transitionPhase !== 'idle'"
					role="tab"
					type="button"
					@click="selectCategory('Web Dev')"
				>Web Dev</button>
				<button
					class="data-analyst"
					:class="{ selected: currentProject.category === 'Data Analyst' }"
					:aria-selected="currentProject.category === 'Data Analyst'"
					:disabled="transitionPhase !== 'idle'"
					role="tab"
					type="button"
					@click="selectCategory('Data Analyst')"
				>
					Data Analyst
				</button>
			</div>

			<div class="carousel-stage">
				<div
					v-for="(project, index) in projects"
					:key="project.title"
					:class="['slide-card', positionClass(index)]"
					:aria-label="`Vista previa de ${project.title}`"
					:aria-hidden="index !== activeIndex"
					role="img"
					@animationend="finishEntry(index)"
				></div>

				<button
					class="arrow arrow-left"
					type="button"
					aria-label="Proyecto anterior"
					:disabled="transitionPhase !== 'idle'"
					@click="moveCarousel(-1)"
				>
					<svg viewBox="0 0 32 48" aria-hidden="true">
						<path d="M26 4 6 24l20 20" />
					</svg>
				</button>
				<button
					class="arrow arrow-right"
					type="button"
					aria-label="Proyecto siguiente"
					:disabled="transitionPhase !== 'idle'"
					@click="moveCarousel(1)"
				>
					<svg viewBox="0 0 32 48" aria-hidden="true">
						<path d="m6 4 20 20L6 44" />
					</svg>
				</button>
			</div>

			<div class="project-actions" aria-label="Enlaces del proyecto">
				<span>Deploy</span>
				<span>Github</span>
			</div>
		</div>

		<div class="slide-indicators" aria-label="Seleccionar proyecto">
			<button
				v-for="(project, index) in projects"
				:key="project.title"
				:class="{ active: activeIndex === index }"
				:aria-label="`Mostrar ${project.title}`"
				:aria-current="activeIndex === index ? 'true' : undefined"
				:disabled="transitionPhase !== 'idle'"
				type="button"
				@click="activeIndex = index"
			></button>
		</div>
	</section>
</template>

<style scoped>
.hero {
	position: relative;
	min-height: calc(100vh - var(--header-height));
	display: grid;
	grid-template-columns: minmax(15rem, 0.8fr) minmax(0, 2.2fr) 1rem;
	align-items: center;
	gap: clamp(1.5rem, 3vw, 3rem);
	padding: clamp(2rem, 5vw, 5rem);
	padding-top: 1.5rem; /* 74px */
	padding-right: clamp(4rem, 6vw, 7rem);
	color: var(--blanco);
	background: transparent;
	overflow: hidden;
}

.project-info {
	align-self: start;
	padding-top: 1.5rem;
	animation: appear 300ms ease both;
}

.eyebrow {
	font-size: 1rem;
	margin-bottom: 1rem;
}

.project-info h2 {
	font-size: 2.5rem;
	font-weight: 700;
	margin-bottom: 1.5rem;
}

.description {
	max-width: 28rem;
	font-size: 1.25rem;
	font-weight: 200;
	line-height: 1.45;
	margin-bottom: 1.5rem;
}

.technology-heading {
	font-size: 1.25rem;
	margin-bottom: 1rem;
	font-weight: 400;
}

.technologies {
	list-style: none;
	padding: 0;
	margin: 0;
	font-size: 1.5rem;
	font-weight: 700;
	line-height: 1.45;
}

.carousel {
	position: relative;
	width: 100%;
	justify-self: center;
	padding: 4.25rem 0 4.5rem;
}

.role-tabs {
	position: absolute;
	top: 0;
	left: 50%;
	z-index: 3;
	transform: translateX(-50%);
	width: 20.7rem;
	height: 3.125rem;
	box-sizing: border-box;
	display: grid;
	grid-template-columns: 8.5rem 10.5rem;
	align-items: center;
	justify-content: center;
	gap: 0.5rem;
	padding: 0.4375rem 0.9375rem;
	border-radius: 1.3rem;
	background: var(--color-3);
	color: var(--negro);
	white-space: nowrap;
}

.role-tabs button {
	place-self: center;
	display: flex;
	align-items: center;
	justify-content: center;
	height: 2.25rem;
	padding: 0;
	border: 0.125rem solid transparent;
	border-radius: 1.2rem;
	font-size: 1.25rem;
	font-weight: 500;
	white-space: nowrap;
}

.role-tabs .web-dev {
	width: 8.5rem;
	border-width: 0.03125rem;
}

.role-tabs .data-analyst {
	width: 10.5rem;
}

.role-tabs .selected {
	background: var(--blanco);
	border-color: var(--color-5);
}

.carousel-stage {
	position: relative;
	width: min(41.1875rem, 100%);
	height: 28.125rem;
	aspect-ratio: 659 / 450;
	margin: 0 auto;
	animation: appear 300ms ease both;
}

.slide-card {
	position: absolute;
	left: 50%;
	top: 50%;
	border-radius: 0.3rem;
	background: var(--color-2);
	transition:
		width 650ms cubic-bezier(0.22, 0.8, 0.2, 1),
		height 650ms cubic-bezier(0.22, 0.8, 0.2, 1),
		top 650ms cubic-bezier(0.22, 0.8, 0.2, 1),
		transform 650ms cubic-bezier(0.22, 0.8, 0.2, 1),
		opacity 400ms ease;
}

.position-center {
	width: 100%;
	height: 100%;
	top: 50%;
	z-index: 2;
	transform: translate(-50%, -50%) rotate(0deg);
	opacity: 1;
}

.position-left,
.position-right {
	width: 17.5rem;
	height: 24.75rem;
	top: calc(50% + 3rem);
	z-index: 1;
}

.position-far-left,
.position-far-right,
.position-enter-left,
.position-enter-right {
	width: 15.3125rem;
	height: 19.679375rem;
	top: calc(50% + 12.0625rem);
	z-index: 0;
	opacity: 0.7;
}

.position-left {
	transform: translate(-155%, -50%) rotate(-25deg);
	opacity: 0.85;
}

.position-right {
	transform: translate(55%, -50%) rotate(25deg);
	opacity: 0.85;
}

.position-far-left {
	transform: translate(-185%, -60%) rotate(-40deg);
}

.position-far-right {
	transform: translate(85%, -60%) rotate(40deg);
}

.position-enter-left {
	transform: translate(-185%, -60%) rotate(-40deg);
}

.position-enter-right {
	transform: translate(85%, -60%) rotate(40deg);
}

.position-enter-left {
	animation: enter-from-below-left 650ms cubic-bezier(0.22, 0.8, 0.2, 1) both;
}

.position-enter-right {
	animation: enter-from-below-right 650ms cubic-bezier(0.22, 0.8, 0.2, 1) both;
}

.arrow {
	position: absolute;
	top: 50%;
	z-index: 2;
	width: 3.5rem;
	height: 5rem;
	padding: 0.5rem;
	transform: translateY(-50%);
	color: var(--color-4);
	cursor: pointer;
}

.arrow-left {
	left: -4.5rem;
}

.arrow-right {
	right: -4.5rem;
}

.arrow svg {
	width: 100%;
	height: 100%;
	fill: none;
	stroke: currentColor;
	stroke-linecap: round;
	stroke-linejoin: round;
	stroke-width: 4;
}

.project-actions {
	position: absolute;
	bottom: 0;
	left: 50%;
	z-index: 2;
	transform: translateX(-50%);
	display: flex;
	gap: 1rem;
}

.project-actions span {
	min-width: 10rem;
	padding: 0.5rem 1.5rem;
	border-radius: 2rem;
	background: var(--blanco);
	color: var(--negro);
	text-align: center;
	font-size: var(--text-h5);
}

.project-actions span + span {
	background: var(--negro);
	color: var(--blanco);
}

.slide-indicators {
	position: absolute;
	right: 2rem;
	top: 50%;
	z-index: 3;
	transform: translateY(-50%);
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 2rem;
}

.slide-indicators::before {
	position: absolute;
	content: "";
	width: 2px;
	height: calc(100% - 1rem);
	background: var(--color-3);
}

.slide-indicators button {
	position: relative;
	width: 0.9rem;
	height: 0.9rem;
	padding: 0;
	border-radius: 50%;
	background: var(--color-3);
	cursor: pointer;
}

.slide-indicators button.active {
	width: 1.1rem;
	height: 1.1rem;
	background: var(--blanco);
}

@keyframes appear {
	from {
		opacity: 0.45;
		transform: translateY(0.5rem);
	}
	to {
		opacity: 1;
		transform: translateY(0);
	}
}

@keyframes enter-from-below-left {
	from {
		opacity: 0;
		transform: translate(-185%, calc(-60% + 3rem)) rotate(-40deg);
	}
	to {
		opacity: 0.7;
		transform: translate(-185%, -60%) rotate(-40deg);
	}
}

@keyframes enter-from-below-right {
	from {
		opacity: 0;
		transform: translate(85%, calc(-60% + 3rem)) rotate(40deg);
	}
	to {
		opacity: 0.7;
		transform: translate(85%, -60%) rotate(40deg);
	}
}

@media (max-width: 1000px) {
	.hero {
		grid-template-columns: minmax(12rem, 0.8fr) minmax(0, 1.8fr);
		padding: 4.625rem 2rem 2rem;
	}

	.carousel {
		padding-right: 2rem;
	}

	.carousel-stage {
		height: auto;
		aspect-ratio: 659 / 450;
	}

	.position-left,
	.position-right {
		width: min(17.5rem, 28vw);
		height: min(24.75rem, 39.6vw);
		top: calc(50% + min(3rem, 4.8vw));
	}

	.position-far-left,
	.position-far-right,
	.position-enter-left,
	.position-enter-right {
		width: min(15.3125rem, 24.5vw);
		height: min(19.679375rem, 31.487vw);
		top: calc(50% + min(12.0625rem, 19.3vw));
	}

	.slide-indicators {
		right: 0.5rem;
	}

	.arrow-left {
		left: -2.75rem;
	}

	.arrow-right {
		right: -2.75rem;
	}
}

@media (max-width: 700px) {
	.hero {
		grid-template-columns: 1fr;
		gap: 1rem;
		padding: 4.625rem 1.5rem 1.5rem;
	}

	.project-info {
		padding-top: 0;
	}

	.project-info h2 {
		margin-bottom: 0.75rem;
	}

	.description {
		margin-bottom: 0.75rem;
	}

	.technology-heading {
		margin-bottom: 0.25rem;
	}

	.technologies {
		display: flex;
		flex-wrap: wrap;
		gap: 0 1rem;
		font-size: 1.5rem;
	}

	.carousel {
		padding: 3.5rem 1.75rem 3.5rem;
	}

	.carousel-stage {
		width: 100%;
		max-width: 41.1875rem;
		height: auto;
		aspect-ratio: 659 / 450;
	}

	.position-far-left,
	.position-enter-left {
		transform: translate(-175%, -50%) rotate(-40deg);
	}

	.position-far-right,
	.position-enter-right {
		transform: translate(75%, -50%) rotate(40deg);
	}

	.position-enter-left {
		animation-name: enter-from-below-left-mobile;
	}

	.position-enter-right {
		animation-name: enter-from-below-right-mobile;
	}

	.arrow {
		width: 2.5rem;
		height: 3.5rem;
	}

	.arrow-left {
		left: -2rem;
	}

	.arrow-right {
		right: -2rem;
	}

	.role-tabs button {
		font-size: 1.25rem;
	}

	.project-actions span {
		min-width: 7rem;
	}

	.slide-indicators {
		top: auto;
		right: 50%;
		bottom: 0.5rem;
		transform: translateX(50%);
		flex-direction: row;
		gap: 1.25rem;
	}

	.slide-indicators::before {
		width: calc(100% - 1rem);
		height: 2px;
	}
}

@keyframes enter-from-below-left-mobile {
	from {
		opacity: 0;
		transform: translate(-175%, calc(-50% + 2rem)) rotate(-40deg);
	}
	to {
		opacity: 0.7;
		transform: translate(-175%, -50%) rotate(-40deg);
	}
}

@keyframes enter-from-below-right-mobile {
	from {
		opacity: 0;
		transform: translate(75%, calc(-50% + 2rem)) rotate(40deg);
	}
	to {
		opacity: 0.7;
		transform: translate(75%, -50%) rotate(40deg);
	}
}
</style>
