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
                                    @click="openEdit(slotProps.data)" v-tooltip.top="'Editar'" style="color: #2D5F93;" />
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
        <Dialog v-if="dialogEdit === true && clientEdit !== null" v-model:visible="dialogEdit" modal header="Editar cliente"
            :style="{ width: '50vw' }">
            <div class="p-fluid">
                <div class="field">
                    <label>Nombre</label>
                    <InputText v-model="clientEdit.name" :required="true" autofocus placeholder="Escriba el nombre" />
                </div>
                
                <div class="field">
                    <label>Comentario</label>
                    <Textarea v-model="clientEdit.comment" rows="5" cols="30" />
                </div>
            </div>
            <div v-if="!see" style="display: flex; justify-content: center;">
                <Button style="background-color: #BF5E40; color: white;" label="Editar" icon="pi pi-plus"
                    class="ms:w-full p-button-outlined mr-2 buttonDtResponsive" @click="editClient(clientEdit)"
                    v-tooltip.top="'Editar comentario'" />
            </div>
        </Dialog>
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
            }
        }
    },
    mounted() {
        this.getComments()
        // this.getrouteprebook()
    },
    methods: {
        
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
        seeComment(comment){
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