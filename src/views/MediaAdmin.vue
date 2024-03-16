<template>
    <Toast />
    <div class="container">
        <div class="card">
            <h2 style="text-align: center;">Gestión de Media</h2>
            <div style="display: flex; justify-content: center;">
                <v-row>

                    <v-col cols="4" style="display: flex; justify-content: center;">
                        <div class="" style="text-align: center;">
                            <h4>Agregar imagen</h4>
                            <div style="display: flex; justify-content: center; z-index: 1000;">
                            <Dropdown v-model="type_image" :options="['Carousel','Galeria']"  placeholder="Selecciona un tipo" class="w-full md:w-14rem" />
                        </div>
                            <Button v-if="type_image" style="background-color: #0088ff; color: white;" label="Añadir imagen" icon="pi pi-plus"
                                class="ms:w-full p-button-outlined mt-2" @click="addImg()"
                                v-tooltip.top="'Agregar imagen'" />
                            <div v-if="images?.length > 0" class="mt-4 mb-4 ml-2 mr-2 text-left">
                                <v-badge v-for="(image, index) of images" color="success" :content="'Foto ' + (index + 1)"
                                    :key="index" inline @click="deleteImg(index)" />
                            </div>
                            <Button v-if="images?.length > 0" style="background-color: #00ff5e; color: white;"
                                label="Subir imagenes" icon="pi pi-check" class="ms:w-full p-button-outlined mr-2 ml-2 "
                                @click="createImages(images)" v-tooltip.top="'Agregar imagen'" />
                        </div>
                    </v-col>

                    <v-col cols="4" style="display: flex; justify-content: center;">
                        <div class="field p-fluid  ml-1  mr-1" style="text-align: center;">
                            <h4>Agregar comentario</h4>

                            <InputText ref="cliente" id="cliente" v-model="comment.name" :required="true" autofocus
                                placeholder="Nombre" />
                            <Textarea class="mt-2" v-model="comment.comment" rows="5" cols="30" placeholder="Comentario" />
                            <div style="display: flex; justify-content: center;">
                                <v-file-input @change="Preview_profile(profileImg)" label="Foto comentario"
                                    v-model="profileImg" prepend-icon="mdi-camera" class="mr-5 ml-0" />
                                <v-img v-if="previewImgProfile" :src="previewImgProfile" cover
                                    class="mb-2 profile-picture"></v-img>
                            </div>
                            <Button v-if="profileImg" style="background-color: #0088ff; color: white;" label="Añadir"
                                icon="pi pi-plus" class="ms:w-full p-button-outlined mt-2 "
                                @click="addComments(profileImg, comment?.name, comment?.comment)"
                                v-tooltip.top="'Agregar'" />
                        </div>
                    </v-col>

                    <v-col cols="4" style="display: flex; justify-content: center;">
                        <div class="field p-fluid  ml-1  mr-1" style="text-align: center;">
                            <h4>Agregar video youtube</h4>
                            <InputText ref="cliente" id="cliente" v-model="link" :required="true" autofocus
                                placeholder="Link del video" />
                            <Button v-if="link" style="background-color: #0088ff; color: white;" label="Añadir"
                                icon="pi pi-plus" class="p-button-outlined mt-2" @click="addYoutube(link)"
                                v-tooltip.top="'Agregar'" />
                        </div>
                    </v-col>

                </v-row>
            </div>
        </div>

        <v-dialog v-model="showDialogImg" width="600" style="border-radius: 15px">
         
            <v-card class="dialog-container-profile">
                <div>
                    <div class="d-flex justify-space-between">
                        <div></div>
                        <h4 style="text-align: center;">Añadir imagen</h4>
                        <div>
                            <v-btn small icon color="#005693" @click="showDialogImg = false">
                                <v-icon>pi pi-times</v-icon>
                            </v-btn>
                        </div>
                    </div>
                       
                    <div class="mt-3 inner-container">

                        <v-file-input @change="Preview_image(imgRoute)" label="Escoge tu foto" v-model="imgRoute"
                            variant="filled" color="purple" prepend-icon="mdi-camera" />
                        <v-img :src="previewImg" cover class="profile-picture"></v-img>
                        <div v-if="imgRoute !== null" style="text-align: center;">
                            <Button label="Confirmar" class="mt-2 ml-2 mr-2" @click="addImagesArray(imgRoute)"
                                style="background-color: #005693; color: white;" />
                        </div>
                    </div>
                </div>
            </v-card>
        </v-dialog>

    </div>
</template>

<script>
import httpServices from '../services/httpServices'
export default {
    data() {
        return {
            images: [],
            comentarios: [],
            showDialogImg: false,
            imgRoute: null,
            previewImg: null,
            showDialogComments: false,
            textComment: null,
            profileImg: null,
            previewImgProfile: null,
            httpService: new httpServices(),
            link: null,
            comment: {},
            type_image: null
        }
    },
    methods: {
        async addYoutube(link) {
            try {
                if (link !== '' && link !== null) {
                    const add = await this.httpService.postRequestA('users/video', { link: link })
                    if (add.error) {
                        this.$toast.add({ severity: 'error', summary: 'Error', detail: add.message, life: 4000 });
                    } else {
                        this.$toast.add({ severity: 'success', summary: 'Exitoso', detail: 'Video creado', life: 4000 });
                        this.link = null
                    }
                }
            } catch (error) {
                console.log("addYoutube error", error)
            }
        },
        async createComment(image, comment) {
            try {

            } catch (error) {
                console.log("createComment error:", error);
            }
        },
        async createImages(images) {
            try {
                let all_images = new FormData();
                images.forEach(image => {
                    all_images.append('images[]', image)
                });
                all_images.append('type', this.type_image)
                const result = await this.httpService.postRequestFormDataA('users/images', all_images);
                this.$toast.add({ severity: 'success', summary: 'Exitoso', detail: 'Imagenes guardadas!', life: 4000 });
                this.images = []
                this.type_image = null
            } catch (error) {
                console.log("createImages ~ error:", error);
            }
        },
        addImagesArray(image) {
            try {
                this.images.push(image[0])
                this.showDialogImg = false
                this.imgRoute = null
                this.previewImg = null
            } catch (error) {
                console.log("addImagesArray ~ error:", error)
            }
        },
        async deleteImg(index) {
            try {
                this.images.splice(index, 1)
            } catch (error) {
                console.log("deleteImg ~ error:", error);
            }
        },
        addImg() {
            try {
                this.showDialogImg = true
            } catch (error) {
                console.log("addImg ~ error:", error);
            }
        },
        async addComments(image, nombre, comentario) {
            try {
                if (image && nombre && comentario) {
                    const create_comment = await this.httpService.postRequestA('users/createComment', { name: nombre, comment: comentario })
                    if (create_comment.error) {
                        this.$toast.add({ severity: 'error', summary: 'Error', detail: create_comment.message, life: 4000 });
                        console.log(create_comment?.err)
                    } else {
                        const comment = create_comment.data
                        let all_images = new FormData();
                        all_images.append('image', image[0])
                        all_images.append('_id', comment._id)
                        const add_image = await this.httpService.postRequestFormDataA('users/imgComment', all_images)
                        if (add_image.error) {
                            this.$toast.add({ severity: 'error', summary: 'Error', detail: add_image.message, life: 4000 });

                        } else {
                            this.$toast.add({ severity: 'success', summary: 'Exitoso', detail: 'Comentario creado', life: 4000 });
                            this.comment = {}
                            this.profileImg = null
                            this.previewImgProfile = null
                        }
                    }
                }
            } catch (error) {
                console.log("addComments ~ error:", error);
            }
        },
        Preview_image(image) {
            if (image == null) {
                this.previewImg = null
            } else {
                this.previewImg = URL.createObjectURL(image[0]);
            }
        },
        Preview_profile(image) {
            if (image == null) {
                this.previewImgProfile = null
            } else {
                this.previewImgProfile = URL.createObjectURL(image[0]);
            }
        },
    }
}
</script>

<style>
.profile-picture {
    max-width: auto;
    height: auto;
}
</style>