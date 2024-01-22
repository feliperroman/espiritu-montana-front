<template>
    <div>
        <div class="container">
            <div id="seccion1" class="card mt-0" style="background-color: black;">
                <h2 class="text-center mt-0" style="color: white;">TODAS LAS RUTAS</h2>
                <!-- <div class="filters">
                    <v-row no-gutters>
                        <v-col cols="6">
                            <div class="ml-2 mr-2">
                                <v-select v-model="filterPlace" @change="filterRoutes()" variant="underlined" color="white"
                                    style="color: white" label="Localidad"
                                    :items="['La union', 'Sopretan', 'San Rafael', 'Santa Helena', 'Desierto Tatacoa' , 'Rionegro']"
                                   ></v-select>
                            </div>
                        </v-col>
                        <v-col cols="6">
                            <div class="ml-2 mr-2">
                              
                                <v-select v-model="filterCategory" variant="underlined" color="white"
                                    style="color: white" label="Categoría"
                                    :items="['Local', 'Nacional', 'Internacional']"
                                   ></v-select>
                            </div>
                        </v-col>
                     
                    </v-row>

                </div> -->
                <v-row no-gutters>
                    <v-col cols="12" xl="3" lg="3" md="4" sm="12" xs="12" v-for="(route, index) of routes"
                        class=" d-flex justify-content-around">
                        <Card class=" ml-2 mr-2 mb-5 mt-3"
                            style="border-radius: 20px !important; color: black; position: relative; padding-bottom: 30px;">
                            <template #header>
                                <!-- <img alt="user header"  :src="displayedImage(route.images[0])" style="object-fit: cover; height: auto;" class="card__img" /> -->
                                <v-img :src="displayedImage(route.images[0])" cover
                                    style="object-fit: cover; border-top-right-radius: 20px !important; border-top-left-radius: 20px !important;"></v-img>
                            </template>
                            <template #title>
                                <div class="mt-0 mb-0  d-flex justify-content-start text-left">
                                    <Tag class="mr-2 ml-0" :value="route.quota_status"
                                        :severity="getSeverity(route.quota_status)" style="height: 50%;" />
                                    <h6 class="mb-1 mt-0">{{ route?.title ? route.title.toUpperCase() : 'Sin título' }} {{
                                        route?.km ? route.km + 'K' : 'Sin km' }} </h6>
                                </div>
                            </template>
                            <template #subtitle class="mb-0">
                                <h7 class="text-center">{{ route?.location ? route.location : 'Sin ubicación' }} </h7>
                                <br>
                                <h7 class="text-center">{{ route?.price
                                    ? 'Desde $' + route.price.toLocaleString('es-CO') : 'Sin precio' }}</h7>

                            </template>
                            <template #content class="mt-0">
                                <v-progress-linear
                                    :model-value="valueProgress(route.quantity_persons, route.assistants?.length)"
                                    color="light-green-darken-4" height="15" striped class="mt-0">
                                    <template v-slot:default="{ value }">
                                        <strong>{{ Math.ceil(value) }}%</strong>
                                    </template>
                                </v-progress-linear>
                                <Tag class="mr-1 mb-1 mt-2" v-for="(date, index) in route.dates" :value="date"
                                    severity="success" />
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
                                        style="color:#5d7800; background-color: white;position: absolute; bottom: 0; border: 1px solid #5d7800;" />
                                </div>
                            </template>

                        </Card>
                    </v-col>
                </v-row>
                <!-- <div class="grid">
                    <div class="col-4" v-for="(route, index) of routes">
                        <Card>
                            <template #header>
                                <v-img :src="displayedImage(route.images[0])" cover style="object-fit: cover;"></v-img>
                            </template>
                            <template #title> {{ route?.title ? route.title : 'Sin título' }}</template>
                            <template #subtitle> {{ route?.location ? route.location : 'Sin ubicación' }} </template>
                            <template #content>
                                <Tag class="mr-3" :value="route.quota_status" :severity="getSeverity(route.quota_status)" />
                                <Tag class="ml-1 mr-1" v-for="(date, index) in route.dates" :value="date"
                                    :severity="getSeverity(route.quota_status)" />
                                <div class="mt-4 mb-4">
                                    <p>
                                        {{ route?.description ? route.description : 'Sin descripción' }}
                                    </p>
                                    <ul>
                                        <li>Transporte</li>
                                        <li>Alimetación</li>
                                        <li>Seguro</li>
                                    </ul>
                                </div>

                                <div class="flex align-items-center justify-content-center">
                                    <Button @click="viewRoute(route, index)" icon="pi pi-eye" label="Ver"
                                        style="color: white" />
                                </div>
                            </template>

                        </Card>
                    </div>
                </div> -->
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
                console.log("🚀 ~ file: RoutesView.vue:164 ~ filterRoutes ~ result:", result)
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
                    this.routes = get_routes.data
                }
                console.log("get_routes:", get_routes)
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
