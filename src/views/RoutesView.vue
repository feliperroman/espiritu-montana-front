<template>
    <div>
        <div class="container">
            <div id="seccion1" class="card mt-0" style="background-color: #EEE9D7; border: 0px; box-shadow: none !important;">
                <h2 class="text-center mt-0" style="text-align: center; text-transform: uppercase; color: #1F140F; font-family: 'acumin-pro', sans-serif;font-style: normal; font-weight: bold;">TODAS LAS RUTAS</h2>
                <v-row no-gutters>
                    <v-col cols="12" xl="3" lg="3" md="4" sm="12" xs="12" v-for="(route, index) of routes"
                        class=" d-flex justify-content-around">
                        <Card class=" ml-2 mr-2 mb-5 mt-3"
                            style="border-radius: 20px !important; color: #EEE9D7; position: relative; padding-bottom: 30px; background-color: #1F140F;">
                            <template #header>
                                <v-img height="290px"  :src="displayedImage(route.images[0])" cover
                                style="object-fit: cover; border-top-left-radius: 20px !important; border-top-right-radius: 20px !important;"></v-img>
                            </template>
                            <template #title>
                                <div class="mt-0 mb-0  d-flex justify-content-start text-left">
                                    <Tag class="mr-2 ml-0" :value="route.quota_status"
                                        :severity="getSeverity(route.quota_status)" style="height: 50%;" />
                                    <h6 class="mb-1 mt-0">{{ route?.title ? route.title.toUpperCase() : 'Sin título' }} {{
                                        route?.km ? route.km + 'K' : 'Sin km' }} </h6>
                                </div>
                            </template>
                            <template #subtitle class="mb-0" style="color:#EEE9D7">
                                <h7 style="color:#EEE9D7" class="text-center">{{ route?.location ? route.location : 'Sin ubicación' }} </h7>
                                <br>
                                <h7 style="color:#EEE9D7" class="text-center">{{ route?.price
                                    ? 'Desde $' + route.price.toLocaleString('es-CO') : route.packages?.length ? 'Desde $' + route.packages[0].price.toLocaleString('es-CO') : 'Sin precio' }}</h7>
                            </template>
                            <template #content class="mt-0">
                                <v-progress-linear
                                    :model-value="valueProgress(route.quantity_persons, route.assistants?.length)"
                                    color="#203a33" height="15" striped class="mt-0">
                                    <template v-slot:default="{ value }">
                                        <strong>{{ Math.ceil(value) }}%</strong>
                                    </template>
                                </v-progress-linear>
                                <Tag class="mr-1 mb-1 mt-2" v-for="(date, index) in route.dates" :value="date"
                                    severity="success" style="background-color: #203a33" />
                                <div class="mt-4">
                                    <h6 class="text-left bold mt-0 mb-1">{{ route?.price
                                        ? 'Nivel de ruta ' + route.level : 'Sin nivel' }}</h6>
                                    <h6 class="text-left bold mt-0 mb-1">{{ route?.category
                                        ? 'Categoría ' + toCapitalize(route.category) : 'Sin categoría' }}</h6>
                                    <p>
                                    <h6>Descripción </h6>
                                    {{ route?.description ? route.description : 'Sin descripción' }}
                                    </p>
                                </div>
                                <div class="flex align-items-center justify-content-center ">
                                    <Button rounded @click="viewRoute(route, index)" class="mb-3" icon="pi pi-eye"
                                        label="Ver más"
                                        style="color:#1F140F; background-color: white;position: absolute; bottom: 0; border: 1px solid #1F140F;" />
                                </div>
                            </template>
                        </Card>
                    </v-col>
                </v-row>
            </div>
        </div>
    </div>
</template>

<script>

import HttpService from '../services/httpServices'
export default {
    components: {},
    data() {
        return {
            httpService: new HttpService(),
            routes: [],
            url_base: import.meta.env.VITE_RUTA_BACKEND,
            birthdayMenu: false,
            dateFilter: null,
            filterPlace: null,
            filterRoutes: null
        }
    },
    mounted() {
        this.getAllRoutes()
        this.scrollToSection('seccion1')
    },
    methods: {
        ordenarEventosPorFechaProxima(eventos) {
            const fechaActual = new Date(); // Obtenemos la fecha actual
            // Función para obtener la fecha más próxima dentro del array de fechas de un evento
            const obtenerFechaProxima = fechas => {
                return fechas
                    .map(fecha => new Date(fecha.split("/").reverse().join("-")))
                    .sort((a, b) => a - b)[0];
            };

            return eventos.sort((eventoA, eventoB) => {
                const fechaProximaA = obtenerFechaProxima(eventoA.dates);
                const fechaProximaB = obtenerFechaProxima(eventoB.dates);

                const diferenciaA = Math.abs(fechaProximaA - fechaActual);
                const diferenciaB = Math.abs(fechaProximaB - fechaActual);

                return diferenciaA - diferenciaB;
            });
        },
        scrollToSection(sectionId) {
            const element = document.getElementById(sectionId);
            console.log(element)
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        },
        filterRoutes() {
            try {
                let result = this.routes.filter(r => r.location.toLowerCase() === this.filterPlace.toLowerCase())
            } catch (error) {
                console.log("RoutesView.vue:165 error:", error);
            }
        },
        toCapitalize(word) {
            try {
                const firstLetter = word.charAt(0)
                const firstLetterCap = firstLetter.toUpperCase()
                const remainingLetters = word.slice(1)
                const capitalizedWord = firstLetterCap + remainingLetters.toLowerCase()
                return capitalizedWord
            } catch (error) {
                console.log("toCapitalize ~ error:", error);
            }
        },
        getSeverity(status) {
            try {
                switch (status) {
                    case 'Disponible':
                        return 'success';

                    case 'Casi llena':
                        return 'warning';

                    case 'Sin cupos':
                        return 'danger';

                    default:
                        return null;
                }
            } catch (error) {
                console.log("getSeverity ~ error:", error);
            }
        },
        valueProgress(cupos_disponibles, cupos_reservados) {
            try {
                const porcentaje = (cupos_reservados / cupos_disponibles) * 100;
                return Math.round(porcentaje);
            } catch (error) {
                console.log("valueProgress ~ error:", error)
            }
        },
        displayedImage(image) {
            const basePath = this.url_base;
            //OJO ESTO
            if (image) {
                return basePath + image;
            } else {
                return basePath;
            }
        },
        async getAllRoutes() {
            try {
                const get_routes = await this.httpService.getRequest('api/v1/routes/getAll')
                if (get_routes.error) {
                    this.$toast.add({ severity: 'error', summary: 'Error', detail: get_routes.message, life: 4000 });
                } else if (!get_routes.error && !get_routes.data) {
                    this.$toast.add({ severity: 'info', summary: 'Info', detail: get_routes.message, life: 4000 });
                } else {
                    let sort = this.ordenarEventosPorFechaProxima(get_routes.data)
                    this.routes = sort
                }
        
            } catch (error) {
                console.log("getAllRoutes ~ error:", error);
            }
        },
        async viewRoute(ruta, index) {
            try {
                this.$store.dispatch('setViewRoute', ruta);
                this.$router.push('/verRuta');
            } catch (error) {
                console.log("🚀 ~ file: RoutesView.vue:66 ~ viewRoute ~ error:", error)

            }
        }
    }
}
</script>

<style>
.card__img {
    display: block;
    width: 100%;
    height: 13rem;
    object-fit: cover;
}
</style>
