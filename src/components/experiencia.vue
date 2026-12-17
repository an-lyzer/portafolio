<script setup lang="ts">
import { ref } from 'vue'

const roles = [2018, 2019, 2020, 2021, 2022]
const description =
	'Desarrolle mockups para su app web. Todo esto para luego un desarrollador pudiera implementar la pagina web deseada.'

const timelineScroll = ref<HTMLDivElement | null>(null)

function handleTimelineWheel(event: WheelEvent) {
	if (!timelineScroll.value) return

	const viewport = timelineScroll.value
	const maxScroll = viewport.scrollWidth - viewport.clientWidth
	if (maxScroll <= 0) return

	const delta = event.deltaY || event.deltaX
	if (delta === 0) return

	const nextScroll = viewport.scrollLeft + delta
	if (delta > 0 && viewport.scrollLeft < maxScroll) {
		event.preventDefault()
		viewport.scrollLeft = Math.min(nextScroll, maxScroll)
		if (nextScroll > maxScroll) window.scrollBy(0, nextScroll - maxScroll)
	} else if (delta < 0 && viewport.scrollLeft > 0) {
		event.preventDefault()
		viewport.scrollLeft = Math.max(nextScroll, 0)
		if (nextScroll < 0) window.scrollBy(0, nextScroll)
	}
}
</script>

<template>
	<section class="experience-section" aria-labelledby="experience-title">
		<h2 id="experience-title">EXPERIENCIA LABORAL</h2>

		<div ref="timelineScroll" class="timeline-scroll" @wheel="handleTimelineWheel">
			<div class="timeline">
				<div class="timeline-line" aria-hidden="true">
					<svg viewBox="0 0 32 40">
						<path d="M3 3 22 20 3 37" />
					</svg>
				</div>

				<ol class="timeline-items">
					<li v-for="year in roles" :key="year">
						<p class="year">{{ year }}</p>
						<span class="timeline-marker" aria-hidden="true"></span>
						<div class="role-details">
							<h3>Innovacion</h3>
							<p class="duration">6 meses</p>
							<p class="description">{{ description }}</p>
						</div>
					</li>
				</ol>
			</div>
		</div>
	</section>
</template>

<style scoped>
.experience-section {
	min-height: 34rem;
	padding: 3.5rem clamp(1.5rem, 5.5vw, 6rem) 4rem;
	background: var(--blanco);
	color: var(--negro);
}

.experience-section h2 {
	margin: 0;
	font-size: 2.5rem;
	font-weight: 400;
	letter-spacing: 0.025em;
}

.timeline-scroll {
	margin-top: 2rem;
	overflow-x: auto;
	scrollbar-width: none;
	scroll-behavior: smooth;
}

.timeline-scroll::-webkit-scrollbar {
	display: none;
}

.timeline {
	position: relative;
	width: calc(100% + 12rem);
	min-width: 60rem;
	padding-top: 0;
}

@media (pointer: coarse) {
	.timeline-scroll {
		touch-action: pan-x;
	}
}

.timeline-line {
	position: absolute;
	top: 2.25rem;
	left: 0.75rem;
	right: 0.5rem;
	height: 0.25rem;
	background: var(--color-6);
}

.timeline-line svg {
	position: absolute;
	right: -0.75rem;
	top: -0.625rem;
	width: 1.25rem;
	height: 1.5rem;
	fill: none;
	stroke: var(--color-6);
	stroke-linecap: round;
	stroke-linejoin: round;
	stroke-width: 4;
}

.timeline-items {
	position: relative;
	display: grid;
	grid-template-columns: repeat(5, minmax(0, 1fr));
	gap: 2rem;
	padding: 0;
	margin: 0;
	list-style: none;
}

.timeline-items li {
	min-width: 0;
}

.year {
	margin-bottom: 0.5rem;
	font-size: 1rem;
	line-height: 1.25;
}

.timeline-marker {
	position: relative;
	display: block;
	width: 1.5rem;
	height: 1.5rem;
	border: 0.1875rem solid var(--color-6);
	border-radius: 50%;
	background: var(--blanco);
}

.role-details {
	margin-top: 2.25rem;
}

.role-details h3 {
	margin: 0;
	font-size: 1.5rem;
	font-weight: 400;
}

.duration {
	margin: 0.125rem 0 0;
	color: var(--color-4);
	font-size: 1rem;
}

.description {
	max-width: 14rem;
	margin: 0.75rem 0 0;
	color: var(--negro);
	font-size: 1rem;
	line-height: 1.4;
}

@media (max-width: 700px) {
	.experience-section {
		padding-top: 2.5rem;
	}

	.experience-section h2 {
		font-size: 2rem;
	}

	.timeline {
		min-width: 58rem;
	}
}
</style>
