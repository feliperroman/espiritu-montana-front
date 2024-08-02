<template>
	<div class=" bg"
		:style="$vuetify.display.xs ? '  padding: 2rem 2rem;' : $vuetify.display.sm ? '  padding: 2rem 2rem;' : '  padding: 2rem 10rem;'">
		<v-row no-gutters>
			<v-col cols="12" xl="3" lg="3" md="3" sm="4" xs="6">
				<span style="color: white;  font-weight: bold; "
					:style="$vuetify.display.xs ? 'display: flex; justify-content: center; margin-top: 10px' : ''">RUTAS</span>

				<div :style="$vuetify.display.xs ? 'display: flex; justify-content: center;' : ''">
					<ul class="mt-4" style="color: white;">
						<li @click="seeRoutes('LOCAL')" class="mb-4  " :class="$vuetify.display.xs ? 'text-center' : ''">Rutas Locales</li>
						<li @click="seeRoutes('NACIONAL')" class="mb-4 " :class="$vuetify.display.xs ? 'text-center' : ''">Rutas Nacionales</li>
						<li @click="seeRoutes('INTERNACIONAL')" class="mb-4 " :class="$vuetify.display.xs ? 'text-center' : ''">Rutas Internacionales</li>
					</ul>
				</div>
			</v-col>
			<v-col cols="12" xl="3" lg="3" md="3" sm="4" xs="6">
				<span style="color: white;  font-weight: bold; "
					:style="$vuetify.display.xs ? 'display: flex; justify-content: center; margin-top: 10px' : ''">EXPERIENCIAS</span>

				<div :style="$vuetify.display.xs ? 'display: flex; justify-content: center;' : ''">
					<ul class="mt-4" style="color: white;">
						<li class="mb-4 " :class="$vuetify.display.xs ? 'text-center' : ''">Grupales</li>
						<li class="mb-4 " :class="$vuetify.display.xs ? 'text-center' : ''">Corporativas - Empresariales</li>
						<li class="mb-4 " :class="$vuetify.display.xs ? 'text-center' : ''">MTB World Explorers</li>
					</ul>
				</div>
			</v-col>
			<v-col cols="12" xl="3" lg="3" md="3" sm="4" xs="6">
				<span style="color: white;  font-weight: bold; "
					:style="$vuetify.display.xs ? 'display: flex; justify-content: center; margin-top: 10px' : ''">CONTACTO</span>
				<div :style="$vuetify.display.xs ? 'display: flex; justify-content: center;' : ''">
					<ul class="mt-4" style="color: white;">
						<li class="mb-4 " :class="$vuetify.display.xs ? 'text-center' : ''">WhatsApp: +57 3054499987</li>
						<li class="mb-4 " :class="$vuetify.display.xs ? 'text-center' : ''">conespiritudemontana@gmail.com</li>
						<li class="mb-2 " :class="$vuetify.display.xs ? 'text-center' : ''">RNT: 195250</li>
					</ul>
				</div>

			</v-col>
			<v-col cols="12" xl="3" lg="3" md="3" sm="12" xs="6">
				<span style="color: white;  font-weight: bold; text-align: right; "
					:style="$vuetify.display.xs ? 'display: flex; justify-content: center; margin-top: 10px' : ''">SÍGUENOS</span>
				<div
					:style="$vuetify.display.xs ? '' : $vuetify.display.sm ? 'display: flex; justify-content: center;' : 'display: flex; justify-content: space-between;'">
					<div class="mt-4" style="color: white; display: flex;"
						:style="$vuetify.display.xs ? 'display: flex; justify-content: center;' : ''">
						<v-icon @click="openWindow('https://www.instagram.com/espiritu.montana')" class="ml-1 mr-1 mt-1"
							style="float: right;">pi pi-instagram</v-icon>
						<v-icon @click="openWindow('https://www.facebook.com/espiritu.montana')" class="ml-1 mr-1 mt-1"
							style="float: right;">pi pi-facebook</v-icon>
						<v-icon @click="toWpp()" class="ml-1 mr-1 mt-1" style="float: right;">pi pi-whatsapp</v-icon>
						<v-icon @click="openWindow('https://www.youtube.com/@espiritudemontana')"
							class="ml-1 mr-1 mt-1" style="float: right;">pi pi-youtube</v-icon>
						<v-icon @click="openWindow('https://www.tiktok.com/@espirit.montana')" class="ml-1 mr-1 mt-1"
							style="float: right;">
							<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"
								style="color: white !important;">
								<path fill="#FFFFFF"
									d="M448 209.9a210.1 210.1 0 0 1 -122.8-39.3V349.4A162.6 162.6 0 1 1 185 188.3V278.2a74.6 74.6 0 1 0 52.2 71.2V0l88 0a121.2 121.2 0 0 0 1.9 22.2h0A122.2 122.2 0 0 0 381 102.4a121.4 121.4 0 0 0 67 20.1z" />
							</svg>
						</v-icon>

					</div>
					<div class="mt-4" :style="$vuetify.display.xs ? 'display: flex; justify-content: center;' : ''">
						<!-- <img alt="Logo" :src="topbarImage()" />-->
						<img alt="" src="../public/images/logoblanco.png" height="100" />
						<!-- <h2 style="color: white;">Logo</h2> -->
					</div>

				</div>

			</v-col>
		</v-row>
		<hr>
		<span class="font-medium ml-2"
			style="color: white; text-align: center; display: flex; justify-content: center;"> © Copyright © Derechos
			reservados Espíritu de
			Montaña</span>
	</div>
</template>

<script>
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faEnvelope } from '@fortawesome/free-solid-svg-icons'
export default {
	name: "AppFooter",
	components: {
		'font-awesome-icon': FontAwesomeIcon
	},
	methods: {
		seeRoutes(category){
			this.$store.dispatch('setFilterCategory', category)
			this.$router.push('/explorar-rutas')
			setTimeout(()=>{ }, 1000)

		},
		footerImage() {
			return this.$appState.darkTheme ? 'images/2becommerce.webp' : 'images/2becommerce.webp';
		},
		toWpp() {
			let msg = 'Hola! Tengo interes en obtener más información sobre las rutas de MTB que ofrecen. ¿Podrían ayudarme?'
			let wp = 'https://api.whatsapp.com/send?phone=573054499987&text=' + msg
			window.open(
				wp,
				'_blank'
			);
		},
		openWindow(value) {
			try {
				window.open(value, '_blank')

			} catch (error) {
				console.log(" openWindow ~ error:", error)

			}
		}
	},
	computed: {
		darkTheme() {
			return this.$appState.darkTheme;
		}
	}
}
</script>
<style>
.bg {
	margin: 0;
	padding: 0;
	background-image: url('./assets/imgs/bg_footer1.png');
	/* Ajusta la ruta según la ubicación de tu imagen */
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;
}

ul {
	list-style: none;
}
</style>