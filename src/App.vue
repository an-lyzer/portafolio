<script setup lang="ts">
import AboutMe from './components/acercami.vue'
import Certifications from './components/certificaciones.vue'
import Experience from './components/experiencia.vue'
import SiteHeader from './components/header.vue'
</script>

<template>
	<div class="app-container">
		<SiteHeader />
		<main>
			<router-view />
			<AboutMe />
			<Experience />
			<Certifications />
		</main>
	</div>
</template>

<style scoped>
.app-container {
	width: 100%;
	min-height: 100vh;
	background: linear-gradient(
		to bottom left,
		var(--color-5) 0%,
		var(--color-6) 48%,
		var(--blanco) 100%
	);
}

main {
	width: 100%;
}
</style>
