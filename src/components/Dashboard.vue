<template>
    <main>
        <div class="container">
            <div class="mt-0 container card mb-0 "
                :style="$vuetify.display.xs ? 'background-color: #EEE9D7;padding: 0.6rem;border: 0px; box-shadow: none !important;' : 'background-color: #EEE9D7; border: 0px; box-shadow: none !important;'">
                <div>
                    <div class="background">

                    </div>
                    <h3 class="mb-8 mt-0"
                        style="text-align: center; text-transform: uppercase; color: #231F20; font-family: 'nexarust', sans-serif;font-style: normal; font-weight: bold;">
                        Descubre la libertad sobre ruedas </h3>
                    <v-row class="mt-10 mb-5">
                        <v-col cols="12" xl="3" lg="4" md="4" sm="12" xs="12">
                            <div class="mt-0 container card mb-0 cards-dash " style="">
                                <!-- <h4>Construyendo Momentos Inolvidables Juntos</h4> -->
                                <p class="mb-5" style="font-family: 'acumin', sans-serif;font-style: normal;">
                                    Somos un equipo que trabaja al máximo para brindarte una experiencia que recordaras
                                    por
                                    siempre.
                                </p>

                            </div>

                        </v-col>
                        <v-col cols="12" xl="3" lg="4" md="4" sm="12" xs="12">
                            <div class="mt-0 container card mb-0 cards-dash1">
                                <!-- <h4>Ciclomontañismo y Desarrollo Económico Local Responsable</h4> -->
                                <p class="mb-0" style="font-family: 'acumin', sans-serif;font-style: normal;">
                                    Una experiencia significativa:
                                    <br>
                                    Te invitamos a explorar las regiones de una manera diferente, brindándote una
                                    experiencia más profunda e íntima con la montaña. La felicidad traducida en
                                    movimiento y bicicleta.
                                </p>
                            </div>

                        </v-col>
                        <v-col cols="12" xl="3" lg="4" md="4" sm="12" xs="12">
                            <div class="mt-0 container card mb-0 cards-dash2">
                                <!-- <h4>Viaje de Experiencias, Aventura y Naturaleza en Cada Ruta</h4> -->
                                <p style="font-family: 'acumin', sans-serif;font-style: normal;">
                                    La bici es un gran instrumento de crecimiento. En nuestros destinos, trabajamos en
                                    conjunto con las comunidades locales. El ciclomontañismo fomenta la conservación y
                                    el intercambio cultural, también crea un ciclo virtuoso de crecimiento y respeto
                                    mutuo entre viajeros y residentes, fortaleciendo la conexión entre turismo, economía
                                    local y sostenibilidad.
                                </p>
                            </div>

                        </v-col>


                    </v-row>
                </div>
            </div>
            <div class="mt-0 container card mb-0 "
                :style="$vuetify.display.xs ? 'background-color: #EEE9D7;padding: 0.6rem;border: 0px; box-shadow: none !important;' : 'background-color: #EEE9D7; border: 0px; box-shadow: none !important;'">
                <div>
                    <h3 class="mb-2 mt-0"
                        style="text-align: left; text-transform: uppercase; color: #231F20; font-family: 'nexarust', sans-serif;font-style: normal; font-weight: bold;">
                        Encuentra tu
                        ruta ideal</h3>
                    <v-row class="mt-0 mb-0">
                        <v-col cols="12" xl="3" lg="3" md="3" sm="12" xs="12">
                            <div class="ml-2 mr-2">
                                <v-select v-model="filterMonth" variant="underlined" color="#231F20"
                                    style="color: #231F20" label="Selecciona un mes" item-title="name"
                                    item-value="value" :items="months"></v-select>

                            </div>
                        </v-col>
                        <v-col v-if="filterMonth && categoriesSelect?.length > 0" cols="12" xl="3" lg="3" md="3" sm="12"
                            xs="12">
                            <div class="ml-2 mr-2">
                                <v-select v-model="filterCategories" variant="underlined" color="#231F20"
                                    style="color: #231F20" label="Categoría" :items="categoriesSelect"></v-select>
                            </div>
                        </v-col>
                        <v-col v-if="filterCategories && locationsSelect?.length > 0" cols="12" xl="3" lg="3" md="3"
                            sm="12" xs="12">
                            <div class="ml-2 mr-2">
                                <v-select v-model="filterPlace" variant="underlined" color="#231F20"
                                    style="color: #231F20" label="Locación" :items="locationsSelect"
                                    item-title="location" item-value="_id"></v-select>
                            </div>
                        </v-col>
                        <v-col v-if="filterCategories && filterMonth && filterPlace" cols="12" xl="3" lg="3" md="3"
                            sm="12" xs="12">
                            <div class="ml-2 mr-2 text-center">

                                <Button label="Buscar" class="mt-2 ml-2 mr-2" @click="viewRoute(filterPlace)"
                                    style="    background-color: #BF5E40; color: white; border: 1px solid #BF5E40 !important;" />
                            </div>
                        </v-col>


                    </v-row>
                </div>
            </div>
            <CarouselRutas class="mt-0 mb-0"></CarouselRutas>
            <div class="mt-5 container card mb-0 "
                :style="$vuetify.display.xs ? 'background-color: #EEE9D7;padding: 0.6rem;border: 0px; box-shadow: none !important;' : 'background-color: #EEE9D7;border: 0px; box-shadow: none !important;'">

                <div class=""
                    :style="$vuetify.display.xs ? 'padding: 1rem; ' : 'display: flex; justify-content: center;'">
                    <div>
                        <h3 class="mb-1"
                            style="text-align: center; color: #231F20;  font-family: 'selfie', sans-serif;font-style: normal; font-weight: bold; font-size: 60px;">
                            ¡Somos Espíritu, Somos Movimiento!
                        </h3>
                        <div class="mt-0 mb-2" style="color: #231f2099; display: flex; justify-content: center;">
                            <v-icon @click="openWindow('https://www.instagram.com/espiritu.montana')"
                                class="ml-1 mr-1 mt-1" style="float: right;">pi pi-instagram</v-icon>

                            <v-icon @click="openWindow('https://www.facebook.com/espiritu.montana')"
                                class="ml-1 mr-1 mt-1" style="float: right;">pi pi-facebook</v-icon>

                            <v-icon @click="openWindow('https://www.youtube.com/@espiritudemontana')"
                                class="ml-1 mr-1 mt-1" style="float: right;">pi pi-youtube</v-icon>

                            <v-icon @click="openWindow('https://www.tiktok.com/@espirit.montana')"
                                class="ml-1 mr-1 mt-1" style="float: right;">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"
                                    style="color: white !important;">
                                    <path fill="#231f2099"
                                        d="M448 209.9a210.1 210.1 0 0 1 -122.8-39.3V349.4A162.6 162.6 0 1 1 185 188.3V278.2a74.6 74.6 0 1 0 52.2 71.2V0l88 0a121.2 121.2 0 0 0 1.9 22.2h0A122.2 122.2 0 0 0 381 102.4a121.4 121.4 0 0 0 67 20.1z" />
                                </svg>
                            </v-icon>


                        </div>
                    </div>

                </div>
                <div class="line-1  mb-9" style=" height: 1px; background: #231F20;"></div>
                <v-row no-gutters class="mt-5">
                    <v-col cols="12" xl="6" lg="6" md="6" sm="12" xs="12">
                        <Carousel :circular="true" :autoplayInterval="3000" class="mt-5" :value="imagesIg"
                            :numVisible="2" :numScroll="2" :responsiveOptions="responsiveOptions"
                            style="margin-bottom: 20px; padding: 0; overflow: hidden; pointer-events: none !important;">
                            <template #item="slotProps" class="mb-0 ml-1 mr-1" style="margin-bottom: 20px;">
                                <div class="">
                                    <img :src="slotProps.data.media_url" alt=""
                                        @click="openWindow(slotProps.data.permalink)"
                                        :style="$vuetify.display.md ? 'object-fit: cover;object-position: center center;width: 100%;height: 38.5vh;' : $vuetify.display.xs ? 'object-fit: cover;object-position: center center;width: 100%;height: 38.5vh;' : $vuetify.display.sm ? 'object-fit: cover;object-position: center center;width: 100%;height: 38.5vh;' : 'object-fit: cover;object-position: center center;width: 38.5vh;height: 38.5vh;'">
                                </div>
                            </template>
                        </Carousel>
                    </v-col>
                    <v-col cols="12" xl="6" lg="6" md="6" sm="12" xs="12">
                        <Carousel class="mt-5" :value="videos" :numVisible="1" :numScroll="1"
                            :responsiveOptions="responsiveOptions"
                            style="margin-bottom: 20px; padding: 0; overflow: hidden; pointer-events: none;">
                            <template #item="slotProps" class="mb-0 ml-1 mr-1" style="margin-bottom: 20px;">
                                <div class="p-btn">
                                    <iframe class="p-btn" :src="slotProps.data.link"
                                        :style="$vuetify.display.sm ? 'object-fit: cover;object-position: center center;width: 100%;height: 38.5vh;' : $vuetify.display.md ? 'object-fit: cover;object-position: center center;width: 100%;height: 38.5vh;' : $vuetify.display.xs ? 'object-fit: cover;object-position: center center;width: 100%;height: 38.5vh;' : 'object-fit: cover;object-position: center center;width: 80vh;height: 38.5vh;'"
                                        title="YouTube video player" frameborder="0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                        allowfullscreen></iframe>
                                </div>
                            </template>
                        </Carousel>
                    </v-col>
                </v-row>
                <div class="line-1 mt-8" style=" height: 1px; background: #231F20;"></div>
            </div>
            <div class="mt-6" id="carousel_setion">
                <CarouselComentarios></CarouselComentarios>
            </div>
            <h3
                style="text-align: center;  color: #231F20;  font-family: 'nexarust', sans-serif;font-style: normal; font-weight: bold; text-transform: uppercase;">
                Experiencias</h3>
            <v-row class="mt-4  mb-0 " no-gutters>
                <v-col cols="12">
                    <div class="card " style="background-color:  #EEE9D7;border: 0px; box-shadow: none !important; ">
                        <v-row>
                            <v-col cols="12" xl="6" lg="6" md="6" sm="12" xs="12">
                                <div class="mt-2 " style=" color: #231F20; text-align: center !important;">
                                    <div class="" :style="$vuetify.display.xs ? 'padding: 0.2rem;' : 'padding: 1rem;'">
                                        <h3
                                            style="text-transform: uppercase; color: #231F20;  font-family: 'nexarust', sans-serif;font-style: normal; font-weight: bold;">
                                            Salidas Grupales</h3>
                                        <h4 class="mt-0 mb-0"
                                            style=" color: #231F20;  font-family: 'acumin', sans-serif;font-style: normal; ">
                                            La magia de nuestras montañas en Bicicleta:
                                        </h4>
                                        <h3 class="mt-0 mb-0"
                                            style=" color: #231F20;  font-family: 'selfie', sans-serif;font-style: normal; ">
                                            Aventuras Grupales Inolvidables
                                        </h3>
                                        <img v-if="$vuetify.display.xs || $vuetify.display.sm"
                                            :class="$vuetify.display.lg ? 'mt-1' : 'mb-4'" alt="user header"
                                            :src="displayedImage(all_img_exp.grupales)"
                                            style="object-fit: cover; width: 100%; height: auto; border-radius: 20px;" />
                                        <p
                                            style=" color: #231F20;  font-family: 'acumin', sans-serif;font-style: normal; ">
                                            En Espíritu de Montaña, ofrecemos experiencias grupales únicas para todos
                                            aquellos que deseen explorar y disfrutar de las majestuosas montañas de
                                            Antioquia, Colombia y destinos internacionales en bicicleta de Montaña.
                                            Nuestras
                                            salidas están diseñadas para grupos de entusiastas del ciclismo, sin
                                            importar tu
                                            nivel de experiencia, buscamos compartir la emoción de descubrir nuevos
                                            paisajes
                                            en bici. Unimos a personas con el mismo espíritu aventurero para vivir
                                            jornadas
                                            llenas de desafíos, belleza natural y compañerismo. ¡Únete a sumar
                                            kilómetros de
                                            aventura y vive una experiencia de ciclomontañismo que recordarás siempre!
                                        </p>
                                    </div>
                                </div>
                            </v-col>
                            <v-col v-if="!$vuetify.display.xs && !$vuetify.display.sm" cols="12" xl="6" lg="6" md="6"
                                sm="12" xs="12">
                                <div>
                                    <img v-if="all_img_exp"  :class="$vuetify.display.lg ? 'mt-1' : ''" alt="user header" :src="displayedImage(all_img_exp.grupales)"
                                        style="object-fit: cover; max-width: 89vh;border-radius: 20px;" />
                                </div>
                            </v-col>
                        </v-row>
                    </div>
                </v-col>
                <v-col cols="12">
                    <div class="card" style="background-color:  #EEE9D7;border: 0px; box-shadow: none !important; ">
                        <v-row>
                            <v-col v-if="!$vuetify.display.xs && !$vuetify.display.sm" cols="12" xl="6" lg="6" md="6"
                                sm="12" xs="12">
                                <div>
                                    <img v-if="all_img_exp" :class="$vuetify.display.lg ? 'mt-1' : ''" alt="user header"
                                    :src="displayedImage(all_img_exp.empresas)"
                                        style="object-fit: cover; max-width: 89vh;border-radius: 20px;" />
                                </div>
                            </v-col>
                            <v-col cols="12" xl="6" lg="6" md="6" sm="12" xs="12">
                                <div class="mt-2 text-right" style="color: white;  text-align: center !important;">
                                    <div class="" :style="$vuetify.display.xs ? 'padding: 0.2rem;' : 'padding: 1rem;'">
                                        <h3
                                            style="text-transform: uppercase; color: #231F20;  font-family: 'nexarust', sans-serif;font-style: normal; font-weight: bold;">
                                            Empresariales</h3>
                                        <h4 class="mt-0 mb-0"
                                            style=" color: #231F20;  font-family: 'acumin', sans-serif;font-style: normal; ">
                                            Team Building y Aventuras Corporativas: </h4>
                                        <h3 class="mt-0 mb-0"
                                            style=" color: #231F20;  font-family: 'selfie', sans-serif;font-style: normal; ">
                                            Ciclomontañismo para Empresas</h3>
                                        <img v-if="$vuetify.display.xs || $vuetify.display.sm"
                                            :class="$vuetify.display.lg ? 'mt-1' : 'mb-4'" alt="user header"
                                            :src="displayedImage(all_img_exp.empresas)"
                                            style="object-fit: cover; width: 100%; height: auto; border-radius: 20px;" />
                                        <p class="mt-2 mb-0"
                                            style=" color: #231F20;  font-family: 'acumin', sans-serif;font-style: normal; ">
                                            En Espíritu de Montaña, entendemos la importancia de fortalecer los lazos de
                                            equipo y ofrecemos experiencias empresariales a través del ciclomontañismo.
                                            Nuestras actividades están especialmente diseñadas para empresas que buscan
                                            ofrecer a sus colaboradores una experiencia única fuera del ambiente
                                            laboral.
                                            Mediante nuestras salidas, fomentamos el trabajo en equipo, la comunicación
                                            y el
                                            liderazgo, todo mientras disfrutamos de la naturaleza y el deporte. Estas
                                            experiencias no solo son una oportunidad para desconectar del trabajo
                                            diario,
                                            sino también para construir relaciones más fuertes y un espíritu de equipo
                                            renovado.
                                        </p>
                                    </div>
                                </div>
                            </v-col>
                        </v-row>
                    </div>
                </v-col>
                <v-col cols="12">
                    <div class="card " style="background-color:  #EEE9D7;border: 0px; box-shadow: none !important; ">
                        <v-row>
                            <v-col cols="12" xl="6" lg="6" md="6" sm="12" xs="12">
                                <div class="mt-3" style="color: white; text-align: center;">
                                    <div class=" text-center"
                                        :style="$vuetify.display.xs ? 'padding: 0.2rem;' : 'padding: 1rem;'">
                                        <h3 class="text-center"
                                            style="text-transform: uppercase; color: #231F20;  font-family: 'nexarust', sans-serif;font-style: normal; font-weight: bold;">
                                            Riders Extranjeros</h3>
                                        <h4 class="mt-0 mb-0 text-center"
                                            style=" color: #231F20;  font-family: 'acumin', sans-serif;font-style: normal;  ">
                                            Explora Medellín y Colombia:</h4>
                                        <h3 class="mt-0 mb-0 text-center"
                                            style=" color: #231F20;  font-family: 'selfie', sans-serif;font-style: normal;  ">
                                            Tours de Ciclomontañismo para Viajeros
                                            Internacionales</h3>
                                        <img v-if="$vuetify.display.xs || $vuetify.display.sm"
                                            :class="$vuetify.display.lg ? 'mt-1' : 'mb-4'" alt="user header"
                                            :src="displayedImage(all_img_exp.extranjeros)"
                                            style="object-fit: cover; width: 100%; height: auto; border-radius: 20px;" />
                                        <p class="mt-2 text-center"
                                            style=" color: #231F20;  font-family: 'acumin', sans-serif;font-style: normal; ">
                                            Para los viajeros internacionales en Medellín que buscan una experiencia
                                            extraordinaria, Espíritu de Montaña ofrece tours de ciclomontañismo por las
                                            espectaculares montañas de Antioquia y Colombia. Estas aventuras están
                                            diseñadas
                                            para mostrar la belleza y la cultura únicas de nuestra región desde una
                                            perspectiva diferente. Nuestros guías expertos conducen a los ciclistas a
                                            través
                                            de rutas impresionantes, compartiendo conocimientos locales y asegurando una
                                            experiencia segura y memorable. Estos tours son la oportunidad perfecta para
                                            aquellos que desean combinar el amor por el ciclismo con la exploración de
                                            nuevos y emocionantes destinos.
                                        </p>
                                    </div>
                                </div>
                            </v-col>
                            <v-col v-if="!$vuetify.display.xs && !$vuetify.display.sm" cols="12" xl="6" lg="6" md="6"
                                sm="12" xs="12">
                                <div>
                                    <img v-if="all_img_exp"  :class="$vuetify.display.lg ? 'mt-1' : ''" alt="user header" :src="displayedImage(all_img_exp.extranjeros)"
                                        style="object-fit: cover; width: 89vh;border-radius: 20px;" />
                                </div>
                            </v-col>
                        </v-row>
                    </div>
                </v-col>
            </v-row>
        </div>
    </main>
    <!-- <div class="layout-footer">
		
		
		<span class="font-medium ml-2">made rigth by</span><img alt="Logo" height="20" class="mr-2" />
	</div> -->
</template>

<script>
import HttpService from '../services/httpServices'
import CarouselRutas from './CarouselRutas.vue';
import CarouselComentarios from './CarouselComentarios.vue';
import grupales from '../../public/images/grupales.jpg';
import corporativos from '../../public/images/corporativos.jpg';
import extranjeros from '../../public/images/extranjeros.jpg';


export default {
    components: { CarouselRutas, CarouselComentarios },
    data() {
        return {
            url_base: import.meta.env.DEV ? import.meta.env.VITE_RUTA_IMG_LOCAL : import.meta.env.VITE_RUTA_IMG,
            grupales: grupales,
            videos: [],
            extranjeros: extranjeros,
            corporativos: corporativos,
            url_ig: import.meta.env.VITE_URL_IG,
            url_fields: import.meta.env.VITE_URL_FIELDS,
            tkn_ig: import.meta.env.VITE_TOKEN_IG,
            httpService: new HttpService(),
            imagesIg: [],
            responsiveOptions: [
                {
                    breakpoint: '1199px',
                    numVisible: 3,
                    numScroll: 3
                },
                {
                    breakpoint: '1024px',
                    numVisible: 1,
                    numScroll: 1
                },
                {
                    breakpoint: '991px',
                    numVisible: 2,
                    numScroll: 2
                },
                {
                    breakpoint: '767px',
                    numVisible: 1,
                    numScroll: 1
                },
                {
                    breakpoint: '575px',
                    numVisible: 1,
                    numScroll: 1
                },

            ],
            months: [
                { name: 'Enero', value: '01' },
                { name: 'Febrero', value: '02' },
                { name: 'Marzo', value: '03' },
                { name: 'Abril', value: '04' },
                { name: 'Mayo', value: '05' },
                { name: 'Junio', value: '06' },
                { name: 'Julio', value: '07' },
                { name: 'Agosto', value: '08' },
                { name: 'Septiembre', value: '09' },
                { name: 'Octubre', value: '10' },
                { name: 'Noviembre', value: '11' },
                { name: 'Diciembre', value: '12' }
            ],
            filterMonth: null,
            filterPlace: null,
            filterCategories: null,
            routes: [],
            categoriesSelect: [],
            locationsSelect: [],
            routesFilter: [],
            all_img_exp: null

        }
    },
    mounted() {
        this.getImgExp();
        this.getFeedIg();
        this.getAllRoutes();
        this.getVideos();
    },
    watch: {
        filterMonth: async function (newValue) {
            if (newValue !== null) {
                let routes = await this.filtrarFechasPorMes(this.routes, newValue)
                if (routes?.length > 0) {
                    this.routesFilter = []
                    this.routesFilter = routes
                    let categories = await this.filterCategory(routes)
                    const uniqueArray = categories.filter((value, index, self) => {
                        return self.indexOf(value) === index;
                    });
                    this.categoriesSelect = []
                    this.categoriesSelect = uniqueArray
                } else {
                    this.$toast.add({ severity: 'info', summary: 'Info', detail: 'Lo sentimos, no hay rutas disponibles para este mes. Por favor, selecciona otro.', life: 4000 });
                    this.filterMonth = null

                }
            }

        },
        filterCategories: async function (newValue) {
            if (newValue !== null) {
                function removeDuplicates(array) {
                    return array.filter((obj, index) => {
                        // Filtra los elementos basados en el primer índice donde aparece el objeto
                        return index === array.findIndex(item =>
                            item.location === obj.location && item._id === obj._id
                        );
                    });
                }
                let locations = await this.filterLocationsByCategory(this.routesFilter, newValue)
                if (locations?.length > 0) {
                    const uniqueArray = removeDuplicates(locations);
                    this.locationsSelect = []
                    this.locationsSelect = uniqueArray
                    this.filterPlace = null

                } else {
                    this.$toast.add({ severity: 'info', summary: 'Info', detail: 'Lo sentimos, no fue posible listar las categorías', life: 4000 });
                    console.log('error filterCategories', locations)
                    this.locationsSelect = []
                    this.filterPlace = null
                }
            }


        }
    },
    methods: {
        displayedImage(image) {
            const basePath = this.url_base;
            //OJO ESTO
            if (image) {
                return basePath + image;
            } else {
                return basePath;
            }
        },
        async getImgExp() {
            try {
                const get_gallery = await this.httpService.getRequest('clients/getImgExp')
                if (get_gallery.error) {
                    this.$toast.add({ severity: 'error', summary: 'Error', detail: 'Ha ocurrido un error al mostrar la galería', life: 4000 });
                    this.loader = false
                } else if (!get_gallery.data && !get_gallery.error) {
                    this.$toast.add({ severity: 'info', summary: 'Info', detail: 'No existen imagenes', life: 4000 });
                    this.loader = false
                } else {
                    this.all_img_exp = get_gallery.data
                    this.loader = false
                }
            } catch (error) {
                this.$toast.add({ severity: 'error', summary: 'Error', detail: 'Error en la función getGallery', life: 4000 });
            }
        },
        viewRoute(ruta) {
            try {
                const all_routes = this.routes
                let route = all_routes.filter(route => route._id === ruta)
                this.$store.dispatch('setViewRoute', route[0]);
                this.$router.push('/verRuta');
            } catch (error) {
                console.log("viewRoute ~ error:", error)
            }
        },
        async filterLocationsByCategory(data, category) {
            return data
                .filter(obj => obj.category === category)
                .map(obj => ({ location: obj.location, _id: obj._id }));
        },
        async filterCategory(data) {
            const categories = data
                .map(item => item.category) // Obtenemos solo la propiedad "category"
                .filter(category => category); // Filtramos para asegurarnos de obtener solo las category no vacías

            return categories;
        },
        async filtrarFechasPorMes(destinations, month) {
            return destinations.filter(destination => {
                return destination.dates.some(date => {
                    const dateComponents = date.split('/');
                    return dateComponents[1] === month;
                });
            });
        },
        async getAllRoutes() {
            try {
                const get_routes = await this.httpService.getRequest('routes/getAll')
                if (get_routes.error) {
                    this.$toast.add({ severity: 'error', summary: 'Error', detail: get_routes.message, life: 4000 });
                } else if (!get_routes.error && !get_routes.data) {
                    // this.$toast.add({ severity: 'info', summary: 'Info', detail: get_routes.message, life: 4000 });
                } else {
                    this.routes = get_routes.data
                }
            } catch (error) {
                console.log("getAllRoutes ~ error:", error);
            }
        },
        async getFeedIg() {
            try {
                let url = this.url_ig + this.url_fields + this.tkn_ig
                let result = await this.httpService.getRequest(url)
                let new_img = (result.data).filter(img => img.media_type !== 'VIDEO')
                this.imagesIg = new_img
            } catch (error) {
                console.log("getFeedIg ~ error:", error)
            }
        },
        openWindow(value) {
            try {
                window.open(value, '_blank')
            } catch (error) {
                console.log("🚀 ~ file: Dashboard.vue:190 ~ openWindow ~ error:", error)
            }
        },
        async getVideos() {
            try {
                const get_videos = await this.httpService.getRequest('dashboard/videos')
                if (get_videos.error) {
                    this.$toast.add({ severity: 'error', summary: 'Error', detail: get_videos.message, life: 4000 });
                } else if (!get_videos.data && !get_videos.error) {
                    this.$toast.add({ severity: 'info', summary: 'Info', detail: get_videos.message, life: 4000 });
                } else {
                    // this.$toast.add({ severity: 'success', summary: 'Exitoso', detail: get_videos.message, life: 4000 });
                    this.videos = get_videos.data
                }
            } catch (error) {
                console.log("🚀 ~ file: Dashboard.vue:469 ~ getVideos ~ error:", error);
            }

        }
    }
}
</script>

<style>
.p-carousel .p-carousel-content .p-carousel-container .p-carousel-items-content .p-carousel-items-container .p-carousel-item-active .p-btn {
    touch-action: auto;
    pointer-events: auto;

}

/* .p-carousel .p-carousel-content .p-carousel-container .p-carousel-items-content {
    overflow: hidden;
    pointer-events: none;
} */
.cards-dash {
    background: rgb(32, 58, 51);
    /* background: linear-gradient(177deg, rgba(32, 58, 51, 1) 15%, rgba(191, 94, 64, 1) 85%); */
    color: #EEE9D7;
}

.cards-dash1 {
    background: rgb(32, 58, 51);
    /* background: linear-gradient(177deg, rgba(32, 58, 51, 1) 15%, rgba(191, 94, 64, 1) 85%); */
    color: #EEE9D7;

}

.cards-dash2 {
    background: rgb(32, 58, 51);
    /* background: linear-gradient(177deg, rgba(32, 58, 51, 1) 15%, rgba(191, 94, 64, 1) 85%); */
    color: #EEE9D7;

}

.feed {
    margin-top: 140px;
    margin-left: 240px;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
}

.feed__item {
    margin: 0 8px 40px 8px;
}

.feed__item__thumbnail {
    width: 360px;
    height: 202px;
    background-color: grey;
}

.feed__item__info {
    display: flex;
    font-size: 14px;
    color: rgb(96, 96, 96);
}

.feed__item__info h3 {
    font-size: 16px;
    font-weight: 500;
    margin-bottom: 4px;
    color: rgb(3, 3, 3);
}

.feed__item__info a {
    text-decoration: none;
    color: unset;
}

.feed__item__info p {
    margin: 0;
}

.feed__item__info__avatar {
    height: 36px;
    width: 36px;
    border-radius: 50%;
    background-color: grey;
    margin: 12px 12px 0 0;
}

.feed__section {
    border-top: 3px solid lightgrey;
    border-bottom: 3px solid lightgrey;
    margin: 24px 35px 48px;
}

.feed__section h2 {
    margin-left: 8px;
}

.feed__section__items {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
}
</style>