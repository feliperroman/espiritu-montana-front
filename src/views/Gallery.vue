<template>
    <div>
        <div class="container card" style="background-color: #EEE9D7;">
            <div v-if="loader" style="text-align:center; padding-top: 20%;" class="loader">
                <h3>Cargando...</h3>
                <ProgressSpinner style="width:50px;height:50px" strokeWidth="8" animationDuration=".5s"
                    aria-label="Cargando" />
                <br>
            </div>
            <h3 class="mb-9" style="text-align: center; color: #231F20; text-transform: uppercase;font-family: 'acumin', sans-serif;">Galería
                Espirítu de Montaña</h3>
            <v-row>
                <v-col v-if="all_images?.length > 0" cols="12" lg="3" xl="4" md="4" sm="6" xs="12" v-for="(image, index) of all_images" :index="index">
                    <div class="cont">
                        <img :src="displayedImage(image.image_url)" class="img"
                            style="object-fit: cover;object-position: center center;height: 47.5vh; width: 45.5vh;">
                    </div>
                </v-col>
             
            </v-row>
            <div v-if="all_images?.length === 0 || !all_images" class="">
                        <h5 class="text-center">Lo sentimos, aún no tenemos imagenes a mostrar</h5>
                    </div>
        </div>
    </div>
</template>
<script>
import HttpService from '../services/httpServices'
export default {
    data() {
        return {
            all_images: [],
            httpService: new HttpService(),
            url_ig: import.meta.env.VITE_URL_IG,
            url_fields: import.meta.env.VITE_URL_FIELDS,
            tkn_ig: import.meta.env.VITE_TOKEN_IG,
            url_base:import.meta.env.DEV ? import.meta.env.VITE_RUTA_IMG_LOCAL : import.meta.env.VITE_RUTA_IMG,
            loader: true
        }
    },
    created() {

    },
    mounted() {
        // this.getFeedIg()
        this.getGallery()
    },
    methods: {
        async getGallery() {
            try {
                const get_gallery = await this.httpService.getRequest('clients/getGallery')
                console.log("🚀 ~ getGallery ~ get_gallery:", get_gallery)
                if (get_gallery.error) {
                    this.$toast.add({ severity: 'error', summary: 'Error', detail: 'Ha ocurrido un error al mostrar la galería', life: 4000 });
                    this.loader = false
                } else if (!get_gallery.data && !get_gallery.error) {
                    this.$toast.add({ severity: 'info', summary: 'Info', detail: 'No existen imagenes', life: 4000 });
                    this.loader = false
                } else {
                    this.all_images = get_gallery.data
                    this.loader = false
                }
            } catch (error) {
                this.$toast.add({ severity: 'error', summary: 'Error', detail: 'Error en la función getGallery', life: 4000 });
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
        }
    }
}
</script>
<style>
.cont {
    position: relative;
    overflow: hidden;
    z-index: 1;
}

.cont::after {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    background: #e5e5e5;
    opacity: 0;
    transition: .5s ease all;
}

img {
    transition: .5s ease all;
    width: 100%;
    object-fit: cover;
}

.cont:hover img {
    transform: scale(1.1);
}

.cont:hover::after {
    opacity: 0.2;
}

.loader {
    /* Loader Div Class */
    position: absolute;
    top: 0px;
    right: 0px;
    width: 100%;
    min-height: 100vh;
    background-color: #eceaea;
    background-size: 50px;
    background-repeat: no-repeat;
    background-position: center;
    z-index: 10000000;
    opacity: 0.9;
    filter: alpha(opacity=40);
}
</style>