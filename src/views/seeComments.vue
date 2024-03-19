<template>
    <div>
        <div class="container mt-0">
            <div class="card mt-0">
                <h1 style="text-align: center;">Comentarios</h1>

                <DataTable :filters="filtersClients" filterDisplay="menu" ref="dt" v-model:filters="filtersClients"
                    :value="comments">
                    <template #header>
                        <div class="mt-2 mb-2" style="display: flex;">
                            <span class="p-input-icon-left ">
                                <i class="pi pi-search" />
                                <InputText v-model="filtersClients['global'].value" placeholder="Buscar..."
                                    v-tooltip.top="'Buscador'" class="buttonDtResponsive" />
                            </span>
                        </div>
                    </template>
                    <Column :sortable="true" field="name" header="Nombre" class="text-center"></Column>
                    <Column field="" header="Acciones" class="text-center" style="min-width: 8rem; max-width: 10.5rem;">
                        <template #body="slotProps">
                            <div class="text-center">
                                <Button icon="pi pi-pencil" class="p-button-rounded p-button-text"
                                    @click="openEdit(slotProps.data)" v-tooltip.top="'Editar'"
                                    style="color: #2D5F93;" />
                                <Button icon="pi pi-eye" class="p-button-rounded  p-button-text"
                                    v-tooltip.top="'Ver comentario'" @click="seeComment(slotProps.data)"
                                    style="color: #2D5F93" />
                                <Button icon="pi pi-trash" class="p-button-rounded  p-button-text"
                                    v-tooltip.top="'Eliminar comentario'" @click="deleteClient(slotProps.data)"
                                    style="color: #2D5F93" />
                            </div>
                        </template>
                    </Column>
                </DataTable>
            </div>
        </div>
        <Dialog v-if="dialogEdit === true && clientEdit !== null" v-model:visible="dialogEdit" modal
            header="Editar cliente" :style="{ width: '50vw' }">
            <div class="p-fluid">
                <div class="field">
                    <label>Nombre</label>
                    <InputText v-model="clientEdit.name" :required="true" autofocus placeholder="Escriba el nombre" />
                </div>

                <div class="field">
                    <label>Comentario</label>
                    <Textarea v-model="clientEdit.comment" rows="5" cols="30" />
                </div>
                <div class="field">
                    <label>Imagen</label>
                    <v-row justify="center">
                        <v-col v-if="clientEdit.image_url" cols="6">
                            <div class="cont">
                                <img :src="displayedImage(clientEdit.image_url)" class="img"
                                    style="object-fit: cover;object-position: center center;height: 47.5vh; width: 45.5vh;">
                            </div>
                            <div>
                                <Button style="background-color: #BF5E40; color: white;" label="Editar"
                                    icon="pi pi-trash" class="ms:w-full p-button-outlined mr-2 buttonDtResponsive"
                                    @click="showDialogImg = true" v-tooltip.top="'Editar'" />
                            </div>
                        </v-col>
                        <v-col v-else>
                            <div>
                                <Button style="background-color: #BF5E40; color: white;" label="Agregar imagen"
                                    icon="pi pi-trash" class="ms:w-full p-button-outlined mr-2 buttonDtResponsive"
                                    @click="showDialogImg = true" v-tooltip.top="'Añadir imagen'" />
                            </div>
                        </v-col>
                    </v-row>
                </div>
            </div>
            <div v-if="!see" style="display: flex; justify-content: center;">
                <Button style="background-color: #BF5E40; color: white;" label="Editar" icon="pi pi-plus"
                    class="ms:w-full p-button-outlined mr-2 buttonDtResponsive" @click="editClient(clientEdit)"
                    v-tooltip.top="'Editar comentario'" />
            </div>
        </Dialog>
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
                            <Button label="Confirmar" class="mt-2 ml-2 mr-2" @click="updateImg(clientEdit)"
                                style="background-color: #BF5E40; color: white; border: 0px;" />
                        </div>
                    </div>
                </div>
            </v-card>
        </v-dialog>
    </div>
</template>

<script>
import { read, utils, writeFileXLSX, write } from 'xlsx';
import { FilterMatchMode, FilterOperator } from 'primevue/api';
import { saveAs } from 'file-saver';
import moment from 'moment'
import DataTable from 'primevue/datatable';
import HttpService from '../services/httpServices'
export default {
    data() {
        return {
            httpService: new HttpService(),
            comments: [],
            clients: [],
            see: false,
            moment: moment,
            dialogEdit: false,
            clientEdit: null,
            filtersClients: {
                'global': { value: null, matchMode: FilterMatchMode.CONTAINS },
                'name': { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.STARTS_WITH }] },
            },
            url_base: import.meta.env.DEV ? import.meta.env.VITE_RUTA_IMG_LOCAL : import.meta.env.VITE_RUTA_IMG,
            showDialogImg: false,
            previewImg: null,
            imgRoute: null,

        }
    },
    mounted() {
        this.getComments()
        // this.getrouteprebook()
    },
    methods: {
        async updateImg(comment) {
            try {
                let all_images = new FormData();
                all_images.append('image', this.imgRoute[0])
                all_images.append('_id', comment._id)
                const result = await this.httpService.postRequestFormDataA('users/imgComment', all_images);
                if (result.data && !result.error) {
                    this.$toast.add({ severity: 'success', summary: 'Exitoso', detail: 'Imagen actualizada!', life: 4000 });
                }else{
                    this.$toast.add({ severity: 'info', summary: 'Info', detail: 'No se pudo actualizar la foto', life: 4000 });

                }
                this.getComments();
                this.imgRoute = null
                this.showDialogImg = false
                this.dialogEdit = false
            } catch (error) {
                console.log("🚀 ~ updateImg ~ error:", error);
            }
        },
        Preview_image(image) {
            if (image == null) {
                this.previewImg = null
            } else {
                this.previewImg = URL.createObjectURL(image[0]);
            }
        },
        hideModalAddImg() {
            this.showDialogImg = false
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
        async getComments() {
            try {
                const get_comments = await this.httpService.getRequestA('users/comments')
                if (!get_comments.error && get_comments.data) {
                    this.comments = get_comments.data
                }
            } catch (error) {
                console.log("getComments error", error);
                this.$toast.add({ severity: 'info', summary: 'Info', detail: ' ', life: 4000 });

            }
        },
        openEdit(client) {
            try {
                this.dialogEdit = true
                this.see = false

                this.clientEdit = { ...client }
            } catch (error) {
                console.log("openEdit ~ error:", error)
            }
        },
        seeComment(comment) {
            try {
                this.dialogEdit = true
                this.see = true
                this.clientEdit = { ...comment }
            } catch (error) {
                console.log("seeComment ~ error:", error)
            }
        },
        async editClient(client) {
            try {
                const update_client = await this.httpService.postRequestA('users/commentUpdate', client)
                if (update_client.error) {
                    this.$toast.add({ severity: 'error', summary: 'Error', detail: update_client.message, life: 4000 });
                } else if (!update_client.error && !update_client.data) {
                    this.$toast.add({ severity: 'info', summary: 'Info', detail: update_client.message, life: 4000 });
                } else {
                    this.dialogEdit = false
                    this.clientEdit = null
                    this.$toast.add({ severity: 'success', summary: 'Exitoso', detail: update_client.message, life: 4000 });
                    await this.getComments();
                }
            } catch (error) {
                console.log("editClient ~ error:", error);
            }
        },
        async deleteClient(client) {
            try {
                let inactive_client = {
                    ...client,
                    status: 'inactive'
                }
                const update_client = await this.httpService.postRequestA('users/commentUpdate', inactive_client)
                if (update_client.error) {
                    this.$toast.add({ severity: 'error', summary: 'Error', detail: update_client.message, life: 4000 });
                } else if (!update_client.error && !update_client.data) {
                    this.$toast.add({ severity: 'info', summary: 'Info', detail: update_client.message, life: 4000 });
                } else {
                    this.$toast.add({ severity: 'success', summary: 'Exitoso', detail: update_client.message, life: 4000 });
                    await this.getComments();
                }
            } catch (error) {
                console.log("deleteClient error", error);
            }
        }
    }
}
</script>

<style></style>