<template>
    <div class="card mt-0"
        :style="$vuetify.display.xs ? 'padding: 0.2rem !important; background-color: #EEE9D7;border: 0px; box-shadow: none !important;' : 'background-color: #EEE9D7;border: 0px; box-shadow: none !important;'">
        <h3
            style="text-align: center; color: #231F20; text-transform: uppercase;  font-family: 'nexarust', sans-serif;font-style: normal; font-weight: bold;">
            {{ $store.state.cms_dashboard ? $store.state.cms_dashboard.title_carousel_comments : '' }}
        </h3>
        <Carousel :value="comments" :numVisible="4" :numScroll="4" :responsiveOptions="responsiveOptions"
            style=" overflow: hidden;"
            :style="$vuetify.display.xs ? 'pointer-events: none !important;' : $vuetify.display.sm ? 'pointer-events: none !important;' : ''">
            <template #item="slotProps">
                <div class="border-1 surface-border border-round m-2 text-center py-5 px-3 h-100"
                    style="position: relative; color: white;border-radius: 20px !important;background-color: #203a33;border: 0px solid #203a33 !important;">
                    <div class="mb-3">
                        <img :src="displayedImage(slotProps.data.image_url)" :alt="slotProps.data.name"
                            class="rounded-full shadow-2"
                            style="border-radius: 48%; object-fit: cover; max-height: 8rem !important; min-height: 8rem !important; max-width: 8rem !important; min-width: 8rem !important;" />
                    </div>
                    <div class="mb-3">

                        <h4 class="mb-3 mt-2"
                            style="color: #EEE9D7; font-family: 'acumin', sans-serif;font-style: normal;font-weight: bold;">
                            {{ slotProps.data.name }} </h4>
                        <div style="text-align: center; display: flex; justify-content: center; color: #EEE9D7"
                            class="mt-3 mb-0">
                            <!-- <Rating v-model="slotProps.data.rating" :cancel="false"  readonly style="color: #EEE9D7"/> -->
                            <i class="ml-1 mr-1 pi pi-star-fill"></i>
                            <i class="ml-1 mr-1 pi pi-star-fill"></i>
                            <i class="ml-1 mr-1 pi pi-star-fill"></i>
                            <i class="ml-1 mr-1 pi pi-star-fill"></i>
                            <i class="ml-1 mr-1 pi pi-star-fill"></i>
                        </div>
                    </div>
                    <div class=" " style=""
                        :style="$vuetify.display.xs ? '' : $vuetify.display.sm ? '' : 'max-height: 200px; overflow-y: auto;'">
                        <div class="">
                            <p class="" style="color: #EEE9D7; font-family: 'acumin', sans-serif;font-style: normal;">
                                {{ slotProps.data.comment }}
                            </p>
                        </div>

                    </div>
                </div>
            </template>
        </Carousel>
    </div>
</template>

<script>
import HttpService from '../services/httpServices'
import profiledefault from '../../public/images/profiledefault.png'

export default {
    data() {
        return {
            comments: [],
            profiledefault: profiledefault,
            httpService: new HttpService(),
            responsiveOptions: [
                {
                    breakpoint: '1400px',
                    numVisible: 4,
                    numScroll: 1
                },
                {
                    breakpoint: '1199px',
                    numVisible: 3,
                    numScroll: 1
                },
                {
                    breakpoint: '899px',
                    numVisible: 2,
                    numScroll: 1
                },
                {
                    breakpoint: '767px',
                    numVisible: 2,
                    numScroll: 1
                },
                {
                    breakpoint: '575px',
                    numVisible: 1,
                    numScroll: 1
                }
            ],
            url_base: import.meta.env.DEV ? import.meta.env.VITE_RUTA_IMG : import.meta.env.VITE_RUTA_IMG,


        }
    },
    mounted() {
        this.getAllComments()
    },
    methods: {
        displayedImage(image) {
            const basePath = this.url_base;
            //OJO ESTO
            if (image) {
                return basePath + image;
            } else {
                return profiledefault;
            }
        },
        async getAllComments() {
            try {
                const get_comments = await this.httpService.getRequest('dashboard/comments')
                if (get_comments.error) {
                    this.$toast.add({ severity: 'error', summary: 'Error', detail: get_comments.message, life: 4000 });
                    let comments = this.completarArray([])
                    this.comments = comments
                } else if (!get_comments.error && !get_comments.data) {
                    this.$toast.add({ severity: 'info', summary: 'Info', detail: get_comments.message, life: 4000 });
                    let comments = this.completarArray([])
                    this.comments = comments
                } else {
                    let comments = this.completarArray(get_comments.data)
                    this.comments = comments
                }
            } catch (error) {
                console.log("getAllRoutes ~ error:", error);
            }
        },
        completarArray(array) {
            if (array.length >= 4) {
                return array; // Si el array ya tiene 4 elementos o más, lo devolvemos como está
            } else {
                const elementosFaltantes = 4 - array.length; // Calculamos cuántos elementos faltan para llegar a 4
                for (let i = 0; i < elementosFaltantes; i++) {
                    array.push({
                        name: 'Manuela Salazar',
                        comment: '¡Descubrí una nueva pasión gracias a Espíritu De Montaña! Sus rutas en Antioquia son pura aventura y conexión con la naturaleza. ¡No puedo esperar para volver!',
                        rating: 5,
                    },); // Añadimos elementos vacíos al array para alcanzar la longitud de 4
                }
                return array;
            }
        }
    }
}

</script>

<style></style>