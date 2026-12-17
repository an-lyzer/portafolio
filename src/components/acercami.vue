<template>
	<section id="acerca-de-mi" class="about-section" aria-labelledby="about-title">
		<div class="about-layout">
			<article class="profile-card">
				<div class="portrait-placeholder" aria-hidden="true"></div>
				<div class="profile-contact">
					<h2>Andre Carcausto</h2>
					<a href="mailto:rodrigoandre@hotmail.es">rodrigoandre@hotmail.es</a>
					<a href="tel:+51971802607">+51 971802607</a>
					<button type="button" class="download-button">Download CV</button>
				</div>
			</article>

			<div class="about-details">
				<article class="about-card">
					<svg class="orbit-label" viewBox="0 0 220 220" aria-hidden="true">
						<defs>
							<path
								id="about-ring-path"
								d="M 110,110 m -82,0 a 82,82 0 1,1 164,0 a 82,82 0 1,1 -164,0"
							/>
						</defs>
						<text>
							<textPath href="#about-ring-path">
								PERU - LIMA · WEB DEVELOPER · DATA ANALYST ·
							</textPath>
						</text>
					</svg>

					<h2 id="about-title">Acerca de m&#237;</h2>
					<p class="availability"><span aria-hidden="true"></span>Open to work</p>
					<p>
						Soy Andre, desarrollador y analista de datos con dos a&#241;os de experiencia.
						Me apasiona convertir ideas y datos en soluciones que generen valor,
						combinando an&#225;lisis, creatividad y tecnolog&#237;a para alcanzar objetivos
						concretos.
					</p>
					<p>
						En mi tiempo libre me gusta jugar tenis y crear m&#250;sica, actividades que
						me permiten desarrollar disciplina y creatividad.
					</p>
				</article>

				<article class="experience-card">
					<h3>Latest Roles</h3>
					<ul class="role-list">
						<li>
							<span class="role-mark" aria-hidden="true"></span>
							<div><strong>UI Designer</strong><span>Desarrollo de aplicaci&#243;n</span></div>
						</li>
						<li>
							<span class="role-mark" aria-hidden="true"></span>
							<div><strong>UI Designer</strong><span>Desarrollo de aplicaci&#243;n</span></div>
						</li>
					</ul>

					<h3 class="apps-heading">Main apps</h3>
					<ul class="app-list" aria-label="Aplicaciones principales">
						<li><span aria-hidden="true"></span>Figma</li>
						<li><span aria-hidden="true"></span>Figma</li>
						<li><span aria-hidden="true"></span>Figma</li>
						<li><span aria-hidden="true"></span>Figma</li>
					</ul>
				</article>
			</div>
		</div>
	</section>
</template>

<style scoped>
.about-section {
	min-height: 100vh;
	display: grid;
	place-items: center;
	padding: clamp(3rem, 6vw, 6rem) clamp(1.5rem, 6vw, 6rem);
	color: var(--negro);
}

.about-layout {
	width: min(100%, 120rem);
	display: grid;
	grid-template-columns: minmax(0, 33.1875rem) minmax(0, 33.0625rem);
	justify-content: center;
	align-items: stretch;
	gap: clamp(2rem, 3vw, 5rem);
}

.profile-card,
.about-card,
.experience-card {
	border-radius: 1rem;
	background: var(--color-1);
}

.profile-card {
	height: 42.125rem;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: space-between;
	padding: 2rem;
	text-align: center;
}

.portrait-placeholder {
	width: min(22rem, 78%);
	aspect-ratio: 1;
	margin-top: 1rem;
	border-radius: 50%;
	background: var(--color-2);
}

.profile-contact {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 0.5rem;
}

.profile-contact h2 {
	font-size: 1.5rem;
	font-weight: 700;
}

.profile-contact a {
	color: inherit;
	font-size: 1.5rem;
	font-weight: 400;
	overflow-wrap: anywhere;
}

.download-button {
	width: 10.938rem;
	height: 2.75rem;
	display: inline-flex;
	align-items: center;
	justify-content: center;
	margin-top: 1.5rem;
	padding: 0;
	border: 0;
	border-radius: 2rem;
	background: var(--blanco);
	color: var(--negro);
	font-size: 1.25rem;
	font-weight: 700;
	line-height: 1;
	white-space: nowrap;
}

.about-details {
	display: grid;
	grid-template-rows: 18rem 21.625rem;
	gap: 2.5rem;
}

.about-card,
.experience-card {
	padding: 2rem;
}

.about-card {
	position: relative;
	height: 18rem;
	padding-top: 2rem;
}

.about-card h2 {
	margin-bottom: 0.25rem;
	font-size: 1.5rem;
	font-weight: 700;
}

.about-card > p:not(.availability) {
	margin-top: 0.75rem;
	font-size: 1rem;
	font-weight: 400;
	line-height: 1.35;
}

.availability {
	display: flex;
	align-items: center;
	gap: 0.4rem;
	color: var(--color-6);
	font-size: 1rem;
	font-weight: 500;
}

.availability span {
	width: 0.55rem;
	height: 0.55rem;
	border-radius: 50%;
	background: currentColor;
}

.orbit-label {
	position: absolute;
	top: -4rem;
	right: -3rem;
	width: 9rem;
	height: 9rem;
	overflow: visible;
	fill: var(--blanco);
	font-family: Lato, sans-serif;
	font-size: 1.25rem;
	font-weight: 600;
	letter-spacing: 0.075rem;
}

.experience-card h3 {
	font-size: 1rem;
	font-weight: 400;
}

.role-list,
.app-list {
	padding: 0;
	margin: 1rem 0 0;
	list-style: none;
}

.role-list {
	display: grid;
	gap: 0.75rem;
}

.role-list li {
	display: flex;
	align-items: center;
	gap: 1rem;
}

.role-mark {
	width: 3rem;
	height: 3rem;
	flex: 0 0 auto;
	background: var(--color-2);
}

.role-list li div {
	display: flex;
	flex-direction: column;
	font-size: 1rem;
}

.role-list li strong {
	font-weight: 600;
}

.role-list li div span {
	color: var(--color-4);
	font-weight: 400;
}

.apps-heading {
	margin-top: 1rem;
}

.app-list {
	display: flex;
	justify-content: space-between;
	gap: 1rem;
}

.app-list li {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 0.5rem;
	font-size: 0.875rem;
}

.app-list li span {
	width: 2rem;
	height: 2rem;
	border-radius: 50%;
	background: var(--color-2);
}

@media (max-width: 900px) {
	.about-layout {
		grid-template-columns: minmax(0, 33.1875rem);
	}

	.profile-card {
		height: 42.125rem;
	}

	.about-details {
		grid-template-rows: auto auto;
	}

	.about-card,
	.experience-card {
		height: auto;
	}

	.orbit-label {
		top: -5rem;
		right: -2rem;
		width: 10rem;
		height: 10rem;
	}
}

@media (max-width: 520px) {
	.about-section {
		padding-inline: 1rem;
	}

	.profile-card,
	.about-card,
	.experience-card {
		padding: 1.5rem;
	}

	.profile-card {
		height: 36rem;
	}

	.portrait-placeholder {
		width: 75%;
	}

	.profile-contact h2,
	.about-card h2 {
		font-size: 1.5rem;
	}

	.profile-contact a {
		font-size: 1.5rem;
	}

	.download-button {
		margin-top: 1.5rem;
	}

	.about-card {
		padding-top: 3.5rem;
	}

	.orbit-label {
		top: -4rem;
		right: -1rem;
		width: 8rem;
		height: 8rem;
	}

	.app-list {
		flex-wrap: wrap;
		justify-content: flex-start;
		gap: 1rem 1.5rem;
	}
}
</style>
