<template>
    <div id="seccion1">
        <div class="container">
            <div class="card mt-0" style="background-color: #EEE9D7; border: 0px; box-shadow: none !important;">
                <h2 class="text-center mt-0"
                    style="text-align: center; text-transform: uppercase; color: #231F20; font-family: 'nexarust', sans-serif;font-style: normal; font-weight: bold;">
                    TODAS LAS RUTAS</h2>
                <v-row no-gutters>
                    <v-col v-if="routes?.length > 0" cols="12" xl="3" lg="3" md="3" sm="12" xs="12"
                        v-for="(route, index) of routes" class=" d-flex justify-content-around">
                        <Card class="w-100 ml-2 mr-2 mb-5 mt-3"
                            style="border-radius: 20px !important; color: #EEE9D7; position: relative; padding-bottom: 30px; background-color: #231F20;">
                            <template #header>
                                <v-img height="290px" :src="displayedImage(route.images[0])" cover
                                    style="object-fit: cover; border-top-left-radius: 20px !important; border-top-right-radius: 20px !important;"></v-img>
                            </template>
                            <template #title>
                                <div class="mt-0 mb-0  d-flex justify-content-start text-left">
                                    <Tag class="mr-2 ml-0" :value="route.quota_status"
                                        :severity="getSeverity(route.quota_status)" style="height: 50%;" />
                                    <h6 class="mb-1 mt-0">{{ route?.title ? route.title.toUpperCase() : 'Sin título' }}
                                        {{
                                            route.test ? '' : route?.km ? route.km + 'K' : 'Sin km' }} </h6>
                                </div>
                            </template>
                            <template #subtitle class="mb-0" style="color:#EEE9D7">
                                <h7 style="color:#EEE9D7" class="text-center">{{ route.test ? '' : route?.location ?
                                    route.location : 'Sin ubicación' }} </h7>
                                <br>
                                <h7 style="color:#EEE9D7" class="text-center">{{ route.test ? '' : route?.price ? 'Desde $' + route.price.toLocaleString('es-CO') : route.packages?.length ? 'Desde $' + route.packages[0].price.toLocaleString('es-CO') : 'Sin precio' }}</h7>
                            </template>
                            <template #content class="mt-0">
                                <p style="text-align: center;font-family: 'acumin', sans-serif;font-style: normal; font-weight: bold;"
                                    class="text-center mt-2 mb-4"><strong>{{ route?.finalizada ? 'Sin cupos' : 'Ocupación del evento'}}</strong></p>

                                <v-progress-linear v-if="!route.test"
                                    :model-value="valueProgress(route.quantity_persons, route.assistants?.length)"
                                    color="#203a33" height="15" striped class="mt-0">
                                    <template v-slot:default="{ value }">
                                        <strong>{{ Math.ceil(value) }}%</strong>
                                    </template>
                                </v-progress-linear>
                                <Tag v-if="route.date?.length" class="mr-1 mb-1 mt-2"
                                    v-for="(date, index) in route.dates" :value="date" severity="success"
                                    style="background-color: #203a33" />
                                <div class="mt-4">
                                    <h6 class="text-left bold mt-0 mb-1">{{ route.test ? '' : route?.level
                                        ? 'Nivel de ruta ' + route.level : 'Sin nivel' }}</h6>
                                    <h6 class="text-left bold mt-0 mb-1">{{ route.test ? '' : route?.category
                                        ? 'Categoría ' + toCapitalize(route.category) : 'Sin categoría' }}</h6>
                                    <p>
                                    <h6>Descripción </h6>
                                    </p>
                                    <p v-html="route.preview_description"></p>

                                </div>
                                <div v-if="marcarEventosFinalizados(route)"
                                    class="flex align-items-center justify-content-center ">
                                    <Button rounded @click="viewRoute(route, index)" class="mb-3" icon="pi pi-eye"
                                        label="Ver más"
                                        style="color:#231F20; background-color: white;position: absolute; bottom: 0; border: 1px solid #231F20;" />
                                </div>
                                <div v-else class="flex align-items-center justify-content-center ">
                                    <h4 v-if="!route.test"
                                        style="position: absolute; bottom: 0;text-align: center; text-transform: uppercase; color: #BF5E40; font-family: 'acumin', sans-serif;font-style: normal; font-weight: bold;">
                                        Ruta finalizada</h4>
                                </div>
                            </template>
                        </Card>
                    </v-col>
                    <v-col v-if="routes?.length === 0" cols="12" xl="3" lg="3" md="4" sm="12" xs="12"
                        v-for="(route, index) of 8">
                        <div class="border-round border-1 surface-border p-4 surface-card ml-2 mr-2 mt-2 mb-2">
                            <div class="flex mb-3">
                                <Skeleton shape="circle" size="4rem" class="mr-2"></Skeleton>
                                <div>
                                    <Skeleton width="10rem" class="mb-2"></Skeleton>
                                    <Skeleton width="5rem" class="mb-2"></Skeleton>
                                    <Skeleton height=".5rem"></Skeleton>
                                </div>
                            </div>
                            <Skeleton width="100%" height="150px"></Skeleton>
                            <div class="flex justify-content-between mt-3">
                                <Skeleton width="4rem" height="2rem"></Skeleton>
                                <Skeleton width="4rem" height="2rem"></Skeleton>
                            </div>
                        </div>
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
            url_base: import.meta.env.DEV ? import.meta.env.VITE_RUTA_IMG_LOCAL : import.meta.env.VITE_RUTA_IMG,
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

        marcarEventosFinalizados(evento) {
            const fechaActual = new Date();

            const obtenerFechaProxima = fechas => {
                return fechas
                    .map(fecha => new Date(fecha.split("/").reverse().join("-")))
                    .sort((a, b) => a - b)[0];
            };
            const fechaProxima = obtenerFechaProxima(evento.dates); // Utiliza tu lógica para obtener la fecha más próxima

            if (fechaProxima < fechaActual) {
                return false;
            } else {
                return true;

            }

        },
        marcarEventosFinalizados2(rutas) {
            for (const evento of rutas) {
                let fechaActual = new Date();

                let obtenerFechaProxima = fechas => {
                    return fechas
                        .map(fecha => new Date(fecha.split("/").reverse().join("-")))
                        .sort((a, b) => a - b)[0];
                };
                let fechaProxima = obtenerFechaProxima(evento.dates); // Utiliza tu lógica para obtener la fecha más próxima

                if (fechaProxima > fechaActual) {
                    evento.finalizado = false;
                } else {
                    console.log('true')
                    evento.finalizado = true;

                }
            }
            rutas.sort((a, b) => {
                if (a.finalizado && !b.finalizado) {
                    return 1; // a viene después de b
                } else if (!a.finalizado && b.finalizado) {
                    return -1; // a viene antes de b
                } else {
                    return 0; // no se cambia el orden
                }
            });
            return rutas

        },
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
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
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
                if (cupos_reservados === 0) {
                    return 100; // Si no hay asistentes, marcamos un 100% de disponibilidad
                } else {
                    const porcentaje = (cupos_reservados / cupos_disponibles) * 100;
                    return Math.round(porcentaje);
                }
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
        completarArrayConObjetos(array) {
            const longitudDeseada = 4;
            const objetosFaltantes = longitudDeseada - array.length;

            if (objetosFaltantes > 0) {
                // Agregar objetos adicionales según la cantidad faltante
                for (let i = 0; i < objetosFaltantes; i++) {
                    array.push({
                        images: [
                            'files/img_route_49817e7b3aa4649e7ebd97670be1ed25.jpeg'
                        ],
                        quota_status: 'Pronto',
                        title: 'Pronto Rutas Nuevas',
                        km: '0',
                        test: true,
                        preview_description: 'Por el momento no tenemos más rutas, pero pronto tendremos nuevos destinos'
                    });
                }
            } else if (objetosFaltantes < 0) {
                // Reducir la longitud del array eliminando objetos adicionales
                array.splice(longitudDeseada);
            }

            return array;
        },
        async getAllRoutes() {
            try {
                const get_routes = await this.httpService.getRequest('routes/getAll')
                if (get_routes.error) {
                    this.$toast.add({ severity: 'error', summary: 'Error', detail: get_routes.message, life: 4000 });
                } else if (!get_routes.error && !get_routes.data) {
                    this.$toast.add({ severity: 'info', summary: 'Info', detail: get_routes.message, life: 4000 });
                    let add = this.completarArrayConObjetos([])
                    this.routes = add
                } else {
                    let sort = this.ordenarEventosPorFechaProxima(get_routes.data)
                    if (this.$store.state.filterCategory !== null) {
                        let filterCategory = sort.filter(r => r.category === this.$store.state.filterCategory)
                        if (!filterCategory || filterCategory.length === 0) {
                            if (sort.length < 4) {
                                let add = this.completarArrayConObjetos(sort)
                                this.routes = add
                            } else {
                                this.routes = sort
                            }
                            this.$toast.add({ severity: 'info', summary: 'Info', detail: 'No tenemos rutas con la categoría seleccionada', life: 4000 });
                        } else {
                            if (filterCategory.length < 4) {
                                let add = this.completarArrayConObjetos(filterCategory)
                                this.routes = add
                            } else {
                                this.routes = filterCategory
                            }
                        }
                        this.$store.dispatch('setFilterCategory', null)

                    } else {
                        if (sort.length < 4) {
                            let add = this.completarArrayConObjetos(sort)
                            this.routes = add
                        } else {
                            let sortFinish = this.marcarEventosFinalizados2(sort)
                            this.routes = sortFinish

                        }
                    }
                }

            } catch (error) {
                console.log("getAllRoutes ~ error:", error);
            }
        },
        async viewRoute(ruta, index) {
            try {
                this.$store.dispatch('setViewRoute', ruta);
                // this.$router.push('/verRuta');
                const formattedTitle = ruta.title.replace(/\s+/g, '-').toLowerCase();
                this.$router.push({
                    path: '/detalles-ruta/' + formattedTitle, // Cambia la ruta para que use el nombre
                    query: { id: ruta._id }, // Agrega el id en la query
                });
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
