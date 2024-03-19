<template>
    <div>
        <div class="container card" style="background-color: #EEE9D7;">
            <div v-if="loader" style="text-align:center; padding-top: 20%;" class="loader">
                <h3>Cargando...</h3>
                <ProgressSpinner style="width:50px;height:50px" strokeWidth="8" animationDuration=".5s"
                    aria-label="Cargando" />
                <br>
            </div>
            <h3 class="mb-9"
                style="text-align: center; color: #231F20; text-transform: uppercase;font-family: 'acumin', sans-serif;">
                Imagenes en
                Espirítu de Montaña</h3>

            <h4 v-if="all_img_exp" class="text-center">Imagenes de experiencias</h4>

            <v-row v-if="all_img_exp" justify="center">
                <v-col cols="12" lg="3" xl="4" md="4" sm="6" xs="12">
                    <div class="cont">
                        <img :src="displayedImage(all_img_exp.empresas)" class="img"
                            style="object-fit: cover;object-position: center center;height: 47.5vh; width: 45.5vh;">
                    </div>
                    <div>
                        <Button style="background-color: #BF5E40; color: white;" label="Editar empresas"
                            icon="pi pi-trash" class="ms:w-full p-button-outlined mr-2 buttonDtResponsive"
                            @click="updateExp(all_img_exp.empresas, 'empresas')" v-tooltip.top="'Eliminar'" />
                    </div>
                </v-col>
                <v-col cols="12" lg="3" xl="4" md="4" sm="6" xs="12">
                    <div class="cont">
                        <img :src="displayedImage(all_img_exp.grupales)" class="img"
                            style="object-fit: cover;object-position: center center;height: 47.5vh; width: 45.5vh;">
                    </div>
                    <div>
                        <Button style="background-color: #BF5E40; color: white;" label="Editar grupales"
                            icon="pi pi-trash" class="ms:w-full p-button-outlined mr-2 buttonDtResponsive"
                            @click="updateExp(all_img_exp.grupales, 'grupales')" v-tooltip.top="'Eliminar'" />
                    </div>
                </v-col>
                <v-col cols="12" lg="3" xl="4" md="4" sm="6" xs="12">
                    <div class="cont">
                        <img :src="displayedImage(all_img_exp.extranjeros)" class="img"
                            style="object-fit: cover;object-position: center center;height: 47.5vh; width: 45.5vh;">
                    </div>
                    <div>
                        <Button style="background-color: #BF5E40; color: white;" label="Editar Extranjeros"
                            icon="pi pi-trash" class="ms:w-full p-button-outlined mr-2 buttonDtResponsive"
                            @click="updateExp(all_img_exp.extranjeros, 'extranjeros')" v-tooltip.top="'Eliminar'" />
                    </div>
                </v-col>
            </v-row>


            <h4 v-if="images_carousel?.length > 0" class="text-center">Imagenes de carousel</h4>

            <v-row justify="center">
                <v-col v-if="images_carousel?.length > 0" cols="12" lg="3" xl="4" md="4" sm="6" xs="12"
                    v-for="(image, index) of images_carousel" :index="index">
                    <div>
                    </div>
                    <div class="cont">
                        <img :src="displayedImage(image.image_url)" class="img"
                            style="object-fit: cover;object-position: center center;height: 47.5vh; width: 45.5vh;">
                    </div>
                    <div>
                        <Button style="background-color: #BF5E40; color: white;" label="Eliminar" icon="pi pi-trash"
                            class="ms:w-full p-button-outlined mr-2 buttonDtResponsive" @click="deleteImg(image, index)"
                            v-tooltip.top="'Eliminar'" />
                    </div>
                </v-col>
            </v-row>

            <h4 v-if="all_images?.length > 0" class="text-center">Imagenes de galería</h4>
            <v-row justify="center">
                <v-col v-if="all_images?.length > 0" cols="12" lg="3" xl="4" md="4" sm="6" xs="12"
                    v-for="(image, index) of all_images" :index="index">
                    <div class="cont">
                        <img :src="displayedImage(image.image_url)" class="img"
                            style="object-fit: cover;object-position: center center;height: 47.5vh; width: 45.5vh;">
                    </div>
                    <div>
                        <Button style="background-color: #BF5E40; color: white;" label="Eliminar" icon="pi pi-trash"
                            class="ms:w-full p-button-outlined mr-2 buttonDtResponsive" @click="deleteImg(image, index)"
                            v-tooltip.top="'Eliminar'" />
                    </div>
                </v-col>

            </v-row>
            <div class="mt-1" v-if="all_images?.length === 0 || !all_images" >
                <h5 class="text-center">Aún no tienes imagenes de la sección galería</h5>
            </div>

        </div>
        <v-dialog v-model="showDialogImg" width="600" style="border-radius: 15px">

            <v-card class="dialog-container-profile">
                <div>
                    <div class="d-flex justify-space-between">
                        <div></div>
                        <h4 style="text-align: center;">Añadir imagen</h4>
                        <div>
                            <v-btn small icon color="#BF5E40" @click="hideModalAddImg()">
                                <v-icon>pi pi-times</v-icon>
                            </v-btn>
                        </div>
                    </div>

                    <div class="mt-3 inner-container">

                        <v-file-input @change="Preview_image(imgRoute)" label="Escoge tu foto" v-model="imgRoute"
                            variant="filled" color="purple" prepend-icon="mdi-camera" />
                        <v-img :src="previewImg" cover class="profile-picture"></v-img>
                        <div v-if="imgRoute !== null" style="text-align: center;">
                            <Button label="Confirmar" class="mt-2 ml-2 mr-2" @click="updateImgExp(imgRoute)"
                                style="background-color: #BF5E40; color: white; border: 0px;" />
                        </div>
                    </div>
                </div>
            </v-card>
        </v-dialog>
    </div>
</template>
<script>
import HttpService from '../services/httpServices'
export default {
    data() {
        return {
            all_images: [],
            images_carousel: [],
            httpService: new HttpService(),
            url_ig: import.meta.env.VITE_URL_IG,
            url_fields: import.meta.env.VITE_URL_FIELDS,
            tkn_ig: import.meta.env.VITE_TOKEN_IG,
            url_base:  import.meta.env.DEV ? import.meta.env.VITE_RUTA_IMG_LOCAL : import.meta.env.VITE_RUTA_IMG,
            loader: true,
            all_img_exp: null,
            showDialogImg: false,
            previewImg: null,
            imgRoute: null,
            typeUp: null
        }
    },
    created() {

    },
    mounted() {
        // this.getFeedIg()
        this.getGallery()
        this.getImgExp()
    },
    methods: {
        async updateImgExp(){
            try {
                let all_images = new FormData();
                    all_images.append('images[]', this.imgRoute[0])
                all_images.append('type', this.typeUp)
                const result = await this.httpService.postRequestFormDataA('users/images', all_images);
                if(result.data && !result.error){
                    this.$toast.add({ severity: 'success', summary: 'Exitoso', detail: 'Imagenes guardadas!', life: 4000 });
                    this.getGallery()
        this.getImgExp()
                }
                this.images = []
                this.type_image = null
                this.showDialogImg = false
            } catch (error) {
                console.log("🚀 ~ updateImgExp ~ error:", error)
            }
        },
        async updateExp(img, type) {
            this.showDialogImg = true
            this.typeUp = type
        },
        hideModalAddImg() {
            this.showDialogImg = false
            this.typeUp = null
        },
        addImagesArray(image) {
            try {
                this.images.push(image[0])
                this.showDialogImg = false
                this.imgRoute = null
                this.previewImg = null
                this.dialogEdit = true
            } catch (error) {
                console.log("addImagesArray ~ error:", error)
            }
        },
        Preview_image(image) {
            if (image == null) {
                this.previewImg = null
            } else {
                this.previewImg = URL.createObjectURL(image[0]);
            }
        },
        addImg() {
            try {
                this.showDialogImg = true
                this.dialogEdit = false
            } catch (error) {
                console.log("addImg ~ error:", error);
            }
        },

        deleteImgNew(image, index) {
            this.images.splice(index, 1)

        },
        async getImgExp() {
            try {
                const get_gallery = await this.httpService.getRequest('clients/getImgExp')
                if (get_gallery.error) {
                    this.$toast.add({ severity: 'error', summary: 'Error', detail: 'Ha ocurrido un error al mostrar las imagenes de experiencias', life: 4000 });
                } else if (!get_gallery.data && !get_gallery.error) {
                    this.$toast.add({ severity: 'info', summary: 'Info', detail: 'No existen imagenes de experiencias', life: 4000 });
                } else {
                    this.all_img_exp = get_gallery.data
                }
            } catch (error) {
                this.$toast.add({ severity: 'error', summary: 'Error', detail: 'Error en la función getGallery', life: 4000 });
            }
        },
        async getGallery() {
            try {
                const get_gallery = await this.httpService.getRequestA('users/getGallery')
                if (get_gallery.error) {
                    this.$toast.add({ severity: 'error', summary: 'Error', detail: 'Ha ocurrido un error al mostrar la galería', life: 4000 });
                    this.loader = false
                } else if (!get_gallery.data && !get_gallery.error) {
                    this.$toast.add({ severity: 'info', summary: 'Info', detail: 'No existen imagenes', life: 4000 });
                    this.loader = false
                } else {
                    let carousel = (get_gallery.data).filter(img => img.type === 'carousel')
                    let gallery = (get_gallery.data).filter(img => img.type === 'gallery')

                    if (carousel?.length > 0) {
                        this.images_carousel = carousel
                    }
                    if (gallery?.length > 0) {
                        this.all_images = gallery
                    }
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
        },
        async deleteImg(image, index) {
            try {
                const delete_image = await this.httpService.postRequestA('users/deleteImg', { img: image._id })
                if (delete_image.error) {
                    this.$toast.add({ severity: 'error', summary: 'Error', detail: 'Ha ocurrido un error al eliminar la galería', life: 4000 });
                    this.loader = false
                } else {
                    this.$toast.add({ severity: 'success', summary: 'Exitoso', detail: 'Imagen eliminada', life: 4000 });
                    this.getGallery()
                }

            } catch (error) {
                console.log("🚀 ~ deleteImg ~ error:", error);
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