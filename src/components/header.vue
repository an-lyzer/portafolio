<template>
	<header class="site-header">
		<a class="about-link" href="#acerca-de-mi">Acerca de m&#237;</a>

		<div class="identity">
			<h2>Rodrigo Andre Carcausto Osco</h2>
			<p>Ingeniero de Sistemas</p>
		</div>

		<nav aria-label="Navegaci&#243;n principal">
			<a href="#cv">CV</a>
			<a href="#contacto">Contacto</a>
		</nav>
	</header>
</template>

<style scoped>
.site-header {
	width: 100%;
	height: var(--header-height); /* 6.25rem = 100px */
	display: grid;
	grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
	align-items: center;
	gap: clamp(1.5rem, 4vw, 5rem);
	padding: 0 5rem; /* 80px a cada lado */
	background: transparent;
	color: var(--blanco);
	font-weight: 400;
}

.site-header a {
	color: inherit;
	text-decoration: none;
}

.about-link,
nav a {
	font-size: var(--text-h6); /* 1.44rem ≈ 23px */
	white-space: nowrap;
}

.identity {
	text-align: center;
}

.identity h2 {
	font-size: var(--text-h3); /* 2.488rem ≈ 40px */
	line-height: 1.1;
	font-weight: 700;
	white-space: nowrap;
}

.identity p {
	margin-top: 0.25rem;
	font-size: var(--text-p); /* 1rem = 16px */
	font-weight: 400;
}

nav {
	justify-self: end;
	display: flex;
	align-items: center;
	gap: clamp(2rem, 5vw, 8rem);
}

@media (max-width: 900px) {
	.site-header {
		height: auto;
		min-height: var(--header-height);
		grid-template-columns: 1fr auto;
		gap: 1.5rem;
	}

	.identity {
		grid-column: 1 / -1;
		grid-row: 1;
	}

	.about-link {
		grid-column: 1;
		grid-row: 2;
	}

	nav {
		grid-column: 2;
		grid-row: 2;
		gap: clamp(1.5rem, 5vw, 4rem);
	}

	.identity h1 {
		white-space: normal;
	}
}

@media (max-width: 480px) {
	.site-header {
		padding: 1rem 1.5rem;
	}
}
</style>
