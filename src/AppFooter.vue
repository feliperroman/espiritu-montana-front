<template>
	<div class="footer bg" :style="$vuetify.display.xs ? '  padding: 2rem 2rem;' : $vuetify.display.sm ? '  padding: 2rem 2rem;' : '  padding: 2rem 10rem;'">
		<v-row>
			<v-col cols="6" xl="3" lg="3" md="3" sm="4" xs="6">
				<span style="color: white;  font-weight: bold; ">RUTAS</span>
				<ul class="mt-4" style="color: white;">
					<li class="mb-4">Locales</li>
					<li class="mb-4">Nacionales</li>
					<li class="mb-4">Internacionales</li>
				</ul>
			</v-col>
			<v-col cols="6" xl="3" lg="3" md="3" sm="4" xs="6">
				<span style="color: white;  font-weight: bold; ">EXPERIENCIAS</span>
				<ul class="mt-4" style="color: white;">
					<li class="mb-4">Grupales</li>
					<li class="mb-4">Corporativas - Empresariales</li>
					<li class="mb-4">MTB World Explorers</li>
				</ul>
			</v-col>
			<v-col cols="6" xl="3" lg="3" md="3" sm="4" xs="6">
				<span style="color: white;  font-weight: bold; ">CONTACTO</span>
				<ul class="mt-4" style="color: white;">
					<li class="mb-4">WhatsApp</li>
					<li class="mb-4">+57 3054499987</li>
					<li class="mb-4">espiritu@montaña.com</li>
				</ul>
			</v-col>
			<v-col cols="6" xl="3" lg="3" md="3" sm="12" xs="6">
				<span style="color: white;  font-weight: bold; text-align: right; ">SÍGUENOS</span>
				<div :style="$vuetify.display.xs ? '' : $vuetify.display.sm ? 'display: flex; justify-content: center;' : 'display: flex; justify-content: space-between;'">
					<div class="mt-4" style="color: white; display: flex;">
						<v-icon @click="openWindow('https://www.instagram.com/espiritu.montana')" class="ml-1 mr-1 mt-1" style="float: right;">pi pi-instagram</v-icon>
						<v-icon @click="openWindow('https://www.facebook.com/espiritu.montana')" class="ml-1 mr-1 mt-1" style="float: right;">pi pi-facebook</v-icon>
						<v-icon @click="toWpp()" class="ml-1 mr-1 mt-1" style="float: right;">pi pi-whatsapp</v-icon>
						<v-icon @click="openWindow('https://www.youtube.com/@espiritudemontana4899')" class="ml-1 mr-1 mt-1" style="float: right;">pi pi-youtube</v-icon>
					</div>
					<div class="mt-4">
						<!-- <img alt="Logo" :src="topbarImage()" />-->
						<img alt="" src="../public/images/logoblanco.png" height="100" />
						<!-- <h2 style="color: white;">Logo</h2> -->
					</div>

				</div>

			</v-col>
		</v-row>
		<hr>
		<span class="font-medium ml-2" style="color: white; text-align: center; display: flex; justify-content: center;"> © Copyright © Derechos reservados Espíritu de
			Montaña</span>
	</div>
</template>

<script>
export default {
	name: "AppFooter",
	methods: {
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
  background-image: url('./assets/imgs/bg_footer1.png'); /* Ajusta la ruta según la ubicación de tu imagen */
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}
ul {
	list-style: none;
}
</style>