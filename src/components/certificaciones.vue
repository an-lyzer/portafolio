<script setup lang="ts">
const certifications = [
	'Google Machine Learning',
	'Google Data Analytics',
	'Power BI curso',
	'Design UX/UI',
	'SQL server',
]
</script>

<template>
	<section id="certificaciones" class="certifications-section" aria-labelledby="certifications-title">
		<h2 id="certifications-title">CERTIFICACIONES</h2>

		<ul class="certifications-list">
			<li v-for="certification in certifications" :key="certification">
				<div class="certification-seal" aria-hidden="true"></div>
				<h3>{{ certification }}</h3>
			</li>
		</ul>
	</section>
</template>

<style scoped>
.certifications-section {
	min-height: 38rem;
	padding: 3.5rem clamp(1.5rem, 5.5vw, 6rem) 5rem;
	background: var(--blanco);
	color: var(--negro);
}

.certifications-section h2 {
	margin: 0;
	text-align: center;
	font-size: 2.5rem;
	font-weight: 400;
	letter-spacing: 0.025em;
}

.certifications-list {
	width: min(100%, 120rem);
	display: grid;
	grid-template-columns: repeat(5, minmax(0, 1fr));
	align-items: start;
	gap: clamp(1rem, 3vw, 3rem);
	padding: 0;
	margin: 3rem auto 0;
	list-style: none;
}

.certifications-list li {
	min-width: 0;
	display: flex;
	flex-direction: column;
	align-items: center;
	text-align: center;
}

.certification-seal {
	width: min(12.375rem, 100%);
	aspect-ratio: 1;
	border-radius: 50%;
	background: var(--color-2);
}

.certifications-list h3 {
	max-width: 12rem;
	margin: 1rem 0 0;
	font-size: 1.5rem;
	font-weight: 400;
	line-height: 1.2;
}

@media (max-width: 900px) {
	.certifications-list {
		grid-template-columns: repeat(3, minmax(0, 1fr));
	}
}

@media (max-width: 520px) {
	.certifications-section h2 {
		font-size: 2rem;
	}

	.certifications-list {
		grid-template-columns: repeat(2, minmax(0, 1fr));
		row-gap: 2rem;
	}

	.certifications-list h3 {
		font-size: 1.125rem;
	}
}
</style>
