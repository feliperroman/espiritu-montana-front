<template>
    <div>
        <Toast />
        <div class="container">
            <div class="card mt-0">
                <h1 style="text-align: center;">Rutas</h1>
                <DataTable :filters="filtersRoutes" filterDisplay="menu" ref="dt" v-model:filters="filtersRoutes"
                    :value="routes">
                    <template #header>
                        <div class="mt-2 mb-2" style="display: flex;">
                            <span class="p-input-icon-left ">
                                <i class="pi pi-search" />
                                <InputText v-model="filtersRoutes['global'].value" placeholder="Buscar..."
                                    v-tooltip.top="'Buscador'" class="buttonDtResponsive" />
                            </span>
                            <Button style="color:#BF5E40; background-color: white;" label="Exportar"
                                class="ms:w-full p-button-outlined mr-2 ml-2 buttonDtResponsive"
                                @click="exportData(routes)" v-tooltip.top="'Exportar datos'" />
                        </div>
                    </template>
                    <Column :sortable="true" field="title" header="Ruta"></Column>
                    <Column :sortable="true" field="km" header="KM"></Column>
                    <Column :sortable="true" field="price" header="Precio"></Column>
                    <Column field="status" header="Estado">
                        <template #body="slotProps">
                            <div class="text-center">
                                {{ slotProps.data.status === 'active' ? 'Activa' : 'oculta' }}
                            </div>
                        </template>
                    </Column>
                    <Column field="assistants" header="Reservas">
                        <template #body="slotProps">
                            <div class="text-center">
                                {{ slotProps.data.assistants ? slotProps.data.assistants.length : 0 }}
                            </div>
                        </template>
                    </Column>
                    <Column field="ratingres" header="Cupos restantes">
                        <template #body="slotProps">
                            <div class="text-center">
                                {{ cuposRestantes(slotProps.data) }}
                            </div>
                        </template>
                    </Column>
                    <Column field="quantity_persons" header="Cupos total"></Column>
                    <Column field="packages" header="Paquetes">
                        <template #body="slotProps">
                            <div class="text-center">
                                {{ slotProps.data.packages.length }}
                            </div>
                        </template>
                    </Column>
                    <Column field="" header="Acciones" class="text-center">
                        <template #body="slotProps">
                            <div class="text-center d-flex">
                                <Button icon="pi pi-pencil" class="p-button-rounded p-button-text"
                                    @click="openEdit(slotProps.data)" v-tooltip.top="'Editar'"
                                    style="color: #BF5E40;" />
                                <Button icon="pi pi-eye-slash" class="p-button-rounded  p-button-text"
                                    v-tooltip.top="'Ocultar'" @click="showEliminar(slotProps.data)"
                                    style="color: #BF5E40" />
                                <Button icon="pi pi-eye" class="p-button-rounded  p-button-text"
                                    v-tooltip.top="'Ver reservas'" @click="verReservas(slotProps.data)"
                                    style="color: #BF5E40" />
                                <Button icon="pi pi-cloud-download" class="p-button-rounded  p-button-text"
                                    v-tooltip.top="'Descargar asistentes'" @click="descargarAsistentes(slotProps.data)"
                                    style="color: #BF5E40" />
                            </div>
                        </template>
                    </Column>
                </DataTable>
                <Dialog v-if="dialogEdit === true && route_edit !== null" v-model:visible="dialogEdit" modal
                    header="Editar Ruta" :style="{ width: '50vw' }">
                    <div class="p-fluid">
                        <div class="field">
                            <label>Título</label>
                            <InputText v-model="route_edit.title" :required="true" autofocus
                                placeholder="Escriba el título" />
                        </div>
                        <div class="field">
                            <label>Descripción Corta</label>
                            <Textarea v-model="route_edit.preview_description" rows="5" cols="30" />
                        </div>
                        <div class="field">
                            <label>Descripción Completa</label>
                            <Textarea v-model="route_edit.description" rows="5" cols="30" />
                        </div>
                        <div class="field">
                            <label>Kilómetros</label>
                            <InputText v-model="route_edit.km" :required="true" autofocus
                                placeholder="Escriba los km" />
                        </div>
                        <div class="field">
                            <label>Locación</label>
                            <InputText v-model="route_edit.location" :required="true" autofocus
                                placeholder="Escriba la locación" />
                        </div>
                        <div class="field">
                            <label>Fechas</label>
                            <Calendar v-model="date" />
                            <Button style="background-color: #BF5E40; color: white;" label="" icon="pi pi-plus"
                                class="ms:w-full p-button-outlined mr-2 buttonDtResponsive" @click="addDate(date)"
                                v-tooltip.top="'Agregar fecha'" />
                            <div class="mt-1">
                                <v-badge v-if="route_edit.dates?.length > 0" v-for="(date, index) of route_edit.dates"
                                    color="#203A33" :content="date" :key="index" inline @click="deleteDate(index)">

                                </v-badge>

                            </div>
                        </div>
                        <div class="field">
                            <label>Cantidad total</label>
                            <InputText v-model="route_edit.quantity_persons" :required="true" autofocus
                                placeholder="Escriba la cantidad" />
                        </div>
                        <div class="field">
                            <label>Nivel</label>
                            <InputText v-model="route_edit.level" :required="true" autofocus
                                placeholder="Escriba el nivel" />
                        </div>
                        <div class="field">
                            <label>Categoría</label>
                            <Dropdown v-model="route_edit.category" :required="true" autofocus
                                :options="['LOCAL', 'NACIONAL', 'INTERNACIONAL']"
                                placeholder="Seleccione una categoría" />
                        </div>
                        <div class="field mt-0 mb-0">
                            <label>Activar pre reserva</label>
                            <v-switch class="mb-0" v-model="route_edit.prebook" inset style="color: #BF5E40;" label=""></v-switch>
                        </div>
                        <div v-if="route_edit.prebook" class="field">
                            <label style="text-align: center;">Porcentaje de pre-reserva</label>
                            <InputNumber class="mt-0 mb-0" v-model="route_edit.percentage_prebook" :required="true"
                                autofocus inputId="integeronly" placeholder="Escriba el porcentaje en número ej: 40" />
                        </div>
                        <div class="field">
                            <label>Paquetes</label>
                            <Button style="background-color: #BF5E40; color: white;" label="Agregar paquete"
                                icon="pi pi-plus" class="ms:w-full p-button-outlined mr-2 ml-2 " @click="addPaquete()"
                                v-tooltip.top="'Agregar paquete'" />
                            <div>
                                <Button v-if="route_edit.packages?.length > 0"
                                    v-for="(item, index) of route_edit.packages" :key="index"
                                    style="background-color: #203A33; color: white;" :label="item.title"
                                    icon="pi pi-eye" class="ms:w-full p-button-outlined mr-2 ml-2  "
                                    @click="seePackage(item, index)" v-tooltip.top="'Ver paquete'" />
                            </div>
                        </div>
                        <div class="field">
                            <label>Imagenes</label>
                            <Button style="background-color: #BF5E40; color: white;" label="Agregar imagen"
                                icon="pi pi-plus" class="ms:w-full p-button-outlined mr-2 ml-2 mb-3" @click="addImg()"
                                v-tooltip.top="'Agregar imagen'" />
                            <div v-if="images?.length > 0" class="mt-4 mb-4 ml-2 mr-2 text-left">
                                <v-badge v-for="(image, index) of images" color="success"
                                    :content="'Foto ' + (index + 1)" :key="index" inline @click="deleteImgNew(image, index)" />
                            </div>
                            <v-row justify="center">
                                <v-col v-if="route_edit.images?.length > 0" cols="6"
                                    v-for="(image, index) of route_edit?.images" :index="index">
                                    <div>
                                    </div>
                                    <div class="cont">
                                        <img :src="displayedImage(image)" class="img"
                                            style="object-fit: cover;object-position: center center;height: 47.5vh; width: 45.5vh;">
                                    </div>
                                    <div>
                                        <Button style="background-color: #BF5E40; color: white;" label="Eliminar"
                                            icon="pi pi-trash"
                                            class="ms:w-full p-button-outlined mr-2 buttonDtResponsive"
                                            @click="deleteImg(image, index)" v-tooltip.top="'Eliminar'" />
                                    </div>
                                </v-col>
                            </v-row>
                        </div>
                    </div>
                    <div style="display: flex; justify-content: center;">
                        <Button style="background-color: #BF5E40; color: white;" label="Editar" icon="pi pi-pencil"
                            class="p-button-outlined buttonDtResponsive" @click="editRoute(route_edit)"
                            v-tooltip.top="'Editar ruta'" />
                    </div>
                </Dialog>
                <Dialog v-model:visible="reservasDialog" :style="{ width: '70%' }" :modal="true" class="p-fluid"
                    :closeOnEscape="true" :closable="true" header="Reservas">
                    <Timeline :value="reservasRuta" layout="vertical" align="bottom" class="p-timeline-vertical"
                        dataKey="status">
                        <template #marker>
                            <span class="custom-marker" style="background-color: white;">
                                <!-- <i class="pi pi-arrow-down"></i> -->
                            </span>
                        </template>
                        <template #content="slotProps">
                            <Card class="mt-2 mb-2">
                                <template #title>
                                    {{ slotProps.item.client.first_name }} {{ slotProps.item.client.last_name }}
                                </template>
                                <template #subtitle>
                                    {{ slotProps.item.client.type_document }} {{ slotProps.item.client.document }}
                                    <br>
                                    {{ slotProps.item.client.phone_number }}


                                </template>
                                <template #content>
                                    <p>El correo {{ slotProps.item.client.email }} ha reservado 1 cupo para la ruta</p>
                                    <p v-if="slotProps.item?.package">Paquete: {{ slotProps.item?.package?.title }} -
                                        ${{
                    slotProps.item?.package?.price.toLocaleString('es-CO') }}</p>

                                    <!-- <p>Estado y fecha del pedido </p> -->

                                </template>
                            </Card>
                        </template>
                    </Timeline>
                </Dialog>
                <Dialog v-if="dialogPackage === true && package !== null" v-model:visible="dialogPackage" modal
                    :header="typeAction === 'edit' ? 'Editar paquete' : 'Crear paquete'" :style="{ width: '50vw' }">
                    <div class="border-1 surface-border border-round m-2 text-center py-5 px-3">
                        <v-row no-gutters>
                            <v-col cols="5">
                                <div class="field p-fluid ml-1  mr-1" style="text-align: center;">
                                    <label style="text-align: center;">Título</label>
                                    <InputText ref="cliente" id="cliente" v-model="package.title" :required="true"
                                        autofocus placeholder="Paquete básico" />
                                </div>
                            </v-col>
                            <v-col cols="4" lg="4" xl="4">
                                <div class="field p-fluid ml-1  mr-1" style="text-align: center;">
                                    <label style="text-align: center;">Precio</label>
                                    <InputNumber v-model="package.price" :required="true" autofocus
                                        inputId="integeronly" placeholder="100.000" />
                                </div>
                            </v-col>
                            <v-col cols="3">
                                <div class="field p-fluid ml-1  mr-1" style="text-align: center;">
                                    <label style="text-align: center;">Límite</label>
                                    <InputNumber v-model="package.limit" :required="true" autofocus
                                        inputId="integeronly" placeholder="20" />
                                </div>
                            </v-col>
                            <v-col cols="5">
                                <div class="field p-fluid ml-1  mr-1" style="text-align: center;">
                                    <label style="text-align: center;">Incluye</label>
                                    <InputText ref="cliente" id="cliente" v-model="include" :required="true" autofocus
                                        placeholder="Escribe la lista de items"
                                        v-on:keyup.enter="addInclude(include)" />
                                    <div class="mt-4 mb-4 ml-2 mr-2 text-left">
                                        <v-badge v-if="includePackages.length > 0"
                                            v-for="(item, index) of includePackages" color="#203A33" :content="item"
                                            :key="index" inline @click="deleteInclude(index)" />
                                    </div>
                                </div>
                            </v-col>
                            <v-col cols="1">
                                <div class="field p-fluid  ml-1  mr-1" style="text-align: center;">
                                    <label>Agregar</label>
                                    <Button style="background-color: #BF5E40; color: white;" label="" icon="pi pi-plus"
                                        class="ms:w-full p-button-outlined " @click="addInclude(include)"
                                        v-tooltip.top="'Agregar paquetes nuevos a la ruta'" />
                                </div>
                            </v-col>
                            <v-col cols="6">
                                <div class="field p-fluid  ml-2  mr-1" style="text-align: center;">
                                    <label>Descripción</label>
                                    <Textarea v-model="package.description" rows="5" cols="30" />
                                </div>
                            </v-col>
                        </v-row>
                        <div v-if="typeAction === 'edit'" class="mt-4"
                            style="display: flex; justify-content: space-around;">
                            <Button label="Editar" class="mt-2 ml-2 mr-2" @click="editPackage(package)"
                                style="background-color: #BF5E40; color: white; border: 0px;" />
                            <Button label="Eliminar" class="mt-2 ml-2 mr-2" @click="deletePaquete(package)"
                                style="background-color: #BF5E40; color: white; border: 0px;" />

                        </div>
                        <div v-if="typeAction !== 'edit'" class="mt-4"
                            style="display: flex; justify-content: space-around;">

                            <Button label="Crear" class="mt-2 ml-2 mr-2" @click="createPaquete(package)"
                                style="background-color: #BF5E40; color: white; border: 0px;" />

                        </div>
                        <div v-if="loader === true" style="text-align:center; padding-top: 20%;" class="loader">
                            <h3>Cargando...</h3>
                            <v-progress-circular indeterminate></v-progress-circular>
                        </div>
                    </div>
                </Dialog>
                <Dialog v-model:visible="dialogDelete" modal :header="'Eliminar ruta'" :style="{ width: '50vw' }">

                    <h4 class="text-center">Estás seguro de eliminar esta ruta a los clientes?</h4>
                    <div class="mt-4" style="display: flex; justify-content: space-around;">
                        <Button label="Ocultar" class="mt-2 ml-2 mr-2" @click="deleteRoute(route_delete)"
                            style="background-color: #BF5E40; color: white; border: 0px;" />
                    </div>
                    <div v-if="loader === true" style="text-align:center; padding-top: 20%;" class="loader">
                        <h3>Cargando...</h3>
                        <v-progress-circular indeterminate></v-progress-circular>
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

                                <v-file-input @change="Preview_image(imgRoute)" label="Escoge tu foto"
                                    v-model="imgRoute" variant="filled" color="purple" prepend-icon="mdi-camera" />
                                <v-img :src="previewImg" cover class="profile-picture"></v-img>
                                <div v-if="imgRoute !== null" style="text-align: center;">
                                    <Button label="Confirmar" class="mt-2 ml-2 mr-2" @click="addImagesArray(imgRoute)"
                                        style="background-color: #BF5E40; color: white; border: 0px;" />
                                </div>
                            </div>
                        </div>
                    </v-card>
                </v-dialog>
            </div>
        </div>
    </div>
</template>

<script>
import { read, utils, writeFileXLSX, write } from 'xlsx';
import { saveAs } from 'file-saver';
import { FilterMatchMode, FilterOperator } from 'primevue/api';
import moment from 'moment'
import DataTable from 'primevue/datatable';
import HttpService from '../services/httpServices'
export default {
    data() {
        return {
            images: [],
            httpService: new HttpService(),
            dialogDelete: false,
            route_delete: null,
            moment: moment,
            preBook: false,
            dialogEdit: false,
            date: null,
            routes: [],
            reservasDialog: false,
            reservasRuta: [],
            route_edit: {},
            typeAction: null,
            package: null,
            includePackages: [],
            dialogPackage: false,
            include: null,
            filtersRoutes: {
                'global': { value: null, matchMode: FilterMatchMode.CONTAINS },
                'title': { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.STARTS_WITH }] },
                'km': { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.STARTS_WITH }] },
                'price': { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.STARTS_WITH }] },
                'status': { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.STARTS_WITH }] },
                'quantity_persons': { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.STARTS_WITH }] },
            },
            url_base: 'http://localhost:8086/',
            showDialogImg: false,
            previewImg: null,
            imgRoute: null,



        }
    },
    mounted() {
        this.getAllRoutes();
    },
    methods: {
        hideModalAddImg(){
            this.showDialogImg = false
            this.dialogEdit = true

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
       
        deleteImgNew(image, index){
            this.images.splice(index, 1)

        },
        deleteImg(image, index) {
            try {
                const route_id = this.route_edit._id
                const all_images = [...this.route_edit.images]
                all_images.splice(index, 1); // Eliminar la imagen en el índice dado
                this.route_edit.images = all_images;
            } catch (error) {
                console.log("deleteimg error:", error)
            }
        },
        displayedImage(image) {
            const basePath = this.url_base;
            //OJO ESTO
            if (image) {
                console.log("🚀 ~ displayedImage ~ basePath + image:", basePath + image)

                return basePath + image;
            } else {
                return basePath;
            }
        },
        showEliminar(route) {
            try {
                this.dialogDelete = true
                this.route_delete = route._id
            } catch (error) {
                console.log("🚀 ~ showEliminar ~ error:", error);
            }
        },
        async deleteRoute(id) {
            try {
                this.loader = true
                const update_route = await this.httpService.postRequestA('routes/delete', { route: id })
                if (update_route.error) {
                    this.$toast.add({ severity: 'error', summary: 'Error', detail: 'Ha ocurrido un error al actualizar la ruta, consultar con desarrollador', life: 4000 });
                } else if (!update_route.error && !update_route.data) {
                    this.$toast.add({ severity: 'info', summary: 'Info', detail: 'No se pudo actualizar la ruta', life: 4000 });
                } else {
                    this.$toast.add({ severity: 'success', summary: 'Exitoso', detail: 'Ruta actualizada', life: 4000 });
                    this.dialogDelete = false;
                    this.route_delete = null;
                    this.preBook = false;
                    this.getAllRoutes();
                }

            } catch (error) {
                console.log("🚀 ~ deleteRoute ~ error:", error);
            }
        },
        async editRoute(route) {
            try {
                const is_valid = this.validateRoute(route)
                if (is_valid) {
                    let new_route = {
                        route: route._id,
                        title: route.title,
                        description: route.description ? route.description.replace(/\n/g, '<br>') : null,
                        km: route.km,
                        location: route.location,
                        dates: route.dates,
                        quantity_persons: route.quantity_persons,
                        level: route.level,
                        packages: route.packages,
                        includes: this.includesRoute?.length > 0 ? this.includesRoute : [],
                        preview_description: route.preview_description ? route.preview_description.replace(/\n/g, '<br>') : null,
                        prebook: this.preBook ? this.preBook : false,
                        percentage_prebook: route.percentage_prebook,
                        category: route.category,
                        images: route.images
                    }
                    const update_route = await this.httpService.postRequestA('routes/update', new_route)
                    if (update_route.error) {
                        this.$toast.add({ severity: 'error', summary: 'Error', detail: 'Ha ocurrido un error al actualizar la ruta, consultar con desarrollador', life: 4000 });
                    } else if (!update_route.error && !update_route.data) {
                        this.$toast.add({ severity: 'info', summary: 'Info', detail: 'No se pudo actualizar la ruta', life: 4000 });
                    } else {
                        this.$toast.add({ severity: 'success', summary: 'Exitoso', detail: 'Ruta actualizada', life: 4000 });
                        this.dialogEdit = false;
                        this.route_edit = {};
                        this.preBook = false;
                        if (this.images?.length > 0) {
                            let all_images = new FormData();
                            this.images.forEach(image => {
                                all_images.append('images[]', image)
                            });
                            all_images.append('id_route', route._id)
                            await this.httpService.postRequestFormDataA('routes/images', all_images);
                            this.images = []
                            this.previewImg = null
                            this.imgRoute = null
                        }
                        this.getAllRoutes();

                    }
                }
            } catch (error) {
                console.log("editRoute error", error)
            }
        },
        validateRoute(route) {
            try {
                console.log("🚀 ~ validateRoute ~ route:", route)

                let errors = [];
                if (route.dates?.length <= 0) {
                    errors.push('fechas');
                }
                if (route.packages.length === 0) {
                    errors.push('paquetes');
                }
                if (!route.title || route?.title === '') {
                    errors.push('título');
                }
                if (!route.location || route?.location === '') {
                    errors.push('locación');
                }
                if (!route.km || route?.km === '') {
                    errors.push('kilómetros');
                }
                if (!route.level || route?.level === '') {
                    errors.push('nivel');
                }
                // if (!route.price || route?.price === '') {
                //     errors.push('precio');
                // }
                if (!route.quantity_persons || route?.quantity_persons === '') {
                    errors.push('personas');
                }
                if (!route.description || route?.description === '') {
                    errors.push('descripción');
                }
                if (errors.length > 0) {
                    let string = ''
                    errors.forEach(error => {
                        string = string + ' ' + error + ' '
                    });
                    this.$toast.add({ severity: 'info', summary: 'Info', detail: 'Faltan los campos ' + string, life: 4000 });
                    return false
                } else {
                    return true
                }

            } catch (error) {
                console.log("validatePackage error:", error)
            }
        },
        validatePackage(item, includes) {
            try {
                if (item && includes) {
                    let errors = [];
                    if (includes?.length <= 0) {
                        errors.push('incluye');
                    }
                    if (!item.title || item?.title === '') {
                        errors.push('título');
                    }
                    if (!item.price || item?.price === '') {
                        errors.push('precio');
                    }
                    if (!item.limit || item?.limit === '') {
                        errors.push('límite');
                    }
                    if (!item.description || item?.description === '') {
                        errors.push('descripción');
                    }
                    if (errors.length > 0) {
                        let string = ''
                        errors.forEach(error => {
                            string = string + ' ' + error + ' '
                        });
                        this.$toast.add({ severity: 'info', summary: 'Info', detail: 'Faltan los campos ' + string, life: 4000 });
                        return false
                    } else {
                        return true
                    }
                }
            } catch (error) {
                console.log("validatePackage error:", error)
            }
        },
        async createPaquete(item) {
            try {
                let is_valid = this.validatePackage(item, this.includePackages)
                if (is_valid) {
                    let new_package = {
                        ...item,
                        includes: this.includePackages
                    }
                    this.route_edit.packages.push(new_package)
                    this.dialogPackage = false
                    this.package = null
                    this.includePackages = []
                }

            } catch (error) {
                console.log("createPaquete error:", error);
            }

        },
        addPaquete() {
            try {
                this.package = {}
                this.includePackages = []
                this.dialogPackage = true
                this.typeAction = 'create'
            } catch (error) {
                console.log("🚀 ~ addPaquete ~ error:", error)
            }
        },
        deletePaquete() {
            try {
                let index = this.indexPackageSelected
                let arrayPaquetes = this.route_edit.packages
                arrayPaquetes.splice(index, 1)

                this.route_edit.packages = [...arrayPaquetes]
                this.dialogPackage = false

            } catch (error) {
                console.log("deletePackage error:", error)
            }
        },
        addInclude(include) {
            try {
                if (include) {
                    this.includePackages.push(include)
                    this.include = null

                } else {
                    this.$toast.add({ severity: 'info', summary: 'Info', detail: 'Escribe un item para continuar', life: 4000 });
                }

            } catch (error) {
                console.log("addInclude ~ error:", error)

            }

        },
        deleteInclude(index) {
            try {
                this.includePackages.splice(index, 1)
            } catch (error) {
                console.log("deleteInclude error:", error)
                this.$toast.add({ severity: 'error', summary: 'Error', detail: 'Error en la función deleteInclude', life: 4000 });
            }
        },
        s2ab(s) {
            var buf = new ArrayBuffer(s.length);
            var view = new Uint8Array(buf);
            for (var i = 0; i < s.length; i++) view[i] = s.charCodeAt(i) & 0xFF;
            return buf;
        },
        editPackage(paquete) {
            try {
                let index = this.indexPackageSelected
                let arrayPaquetes = this.route_edit.packages
                arrayPaquetes[index] = { ...paquete, includes: this.includePackages }
                this.route_edit.packages = [...arrayPaquetes]
                this.dialogPackage = false
            } catch (error) {
                console.log("editPackage error", error)
            }
        },

        descargarAsistentes(route_data) {
            try {
                const { assistants, ...route } = route_data
                if (!assistants || assistants.length === 0) {
                    this.$toast.add({ severity: 'info', summary: 'Info', detail: 'La ruta aún no tiene asistentes', life: 4000 });
                } else {
                    this.$toast.add({ severity: 'success', summary: 'Exitoso', detail: 'Generando archivo, por favor espere', life: 2000 });
                    let data = [];
                    let xlsRows = [];
                    console.log("descargarAsistentes ~ assistants:", assistants)

                    assistants.map(a => {
                        data.push({
                            'Titulo': route.title,
                            Nombre: a.client.first_name,
                            Apellido: a.client.last_name,
                            'Tipo doc': a.client.type_document,
                            Documento: a.client.document,
                            Celular: a.client.phone_number,
                            Eps: a.client.eps,
                            Sangre: a.client.rh,
                            Email: a.client.email,
                            Observaciones: a.client.health_observations
                        });
                    });
                    let wb = utils.book_new();
                    wb.Props = {
                        Title: "Asistentes",
                        Subject: "Espiritu Montana",
                        Author: "Espiritu Montana",
                        CreatedDate: new Date()
                    };
                    xlsRows = data;
                    let createXLSLFormatObj = [];
                    xlsRows.forEach(function (value) {
                        createXLSLFormatObj.push(value);
                    });
                    let ws_name = "Asistentes";
                    let ws = utils.json_to_sheet(createXLSLFormatObj);
                    utils.book_append_sheet(wb, ws, ws_name);
                    var wscols = [
                        { wch: 25 },
                        { wch: 20 },
                        { wch: 20 },
                        { wch: 20 },
                        { wch: 20 },
                        { wch: 20 },
                        { wch: 20 },
                        { wch: 20 },
                        { wch: 30 },
                        { wch: 30 },
                    ];
                    ws['!cols'] = wscols;
                    var wbout = write(wb, {
                        bookType: 'xlsx',
                        type: 'binary'
                    });

                    saveAs(new Blob([this.s2ab(wbout)], {
                        type: "application/octet-stream"
                    }), 'asistentes_' + route.title + '.xlsx');

                }

            } catch (error) {
                console.log("descargarAsistentes error:", error);
            }
        },
        exportData() {
            try {
                const dataCurrents = this.$refs.dt.processedData;
                let data = [];
                let xlsRows = [];
                dataCurrents.map(d => {
                    data.push({
                        'Titulo': d.title,
                        'Kilómetros': d.km,
                        'Precio': d.price.toLocaleString(),
                        'Estado': d.status,
                        "Fechas": d.dates.toString(),
                        "Nivel": d.level,
                        "Locación": d.location,
                        "Asistentes": d.assistants?.length,
                    });
                });
                let wb = utils.book_new();
                wb.Props = {
                    Title: "Rutas",
                    Subject: "Espiritu Montana",
                    Author: "Espiritu Montana",
                    CreatedDate: new Date()
                };
                xlsRows = data;
                let createXLSLFormatObj = [];
                xlsRows.forEach(function (value) {
                    createXLSLFormatObj.push(value);
                });
                let ws_name = "Rutas";
                let ws = utils.json_to_sheet(createXLSLFormatObj);
                utils.book_append_sheet(wb, ws, ws_name);
                var wscols = [
                    { wch: 25 },
                    { wch: 10 },
                    { wch: 20 },
                    { wch: 10 },
                    { wch: 25 },
                    { wch: 8 },
                    { wch: 15 },
                    { wch: 10 },
                ];
                ws['!cols'] = wscols;
                var wbout = write(wb, {
                    bookType: 'xlsx',
                    type: 'binary'
                });

                saveAs(new Blob([this.s2ab(wbout)], {
                    type: "application/octet-stream"
                }), 'resumen_rutas_' + moment().format("DD-MM-YYYY") + '.xlsx');
            } catch (error) {
                console.log(" exportData ~ error:", error);
            }
        },
        seePackage(item, index) {
            try {
                if (item) {
                    const { includes, ...rest } = item
                    this.package = rest
                    this.includePackages = includes
                    this.dialogPackage = true
                    this.deletePackage = true
                    this.indexPackageSelected = index
                    this.typeAction = 'edit'
                }
            } catch (error) {
                console.log("seePackage error:", error)

            }
        },
        deleteDate(index) {
            try {
                this.route_edit.dates.splice(index, 1)
            } catch (error) {
                console.log("deleteDate error:", error);
                this.$toast.add({ severity: 'error', summary: 'Error', detail: 'Error en la función deleteDate', life: 4000 });
            }
        },
        addDate(date) {
            try {
                if (date !== '' && date !== null) {
                    let date_formated = moment(date).format('DD/MM/YYYY')
                    if (date_formated) {
                        if (this.route_edit.dates.includes(date_formated)) {
                            this.$toast.add({ severity: 'info', summary: 'Info', detail: 'Ya agregaste ésta fecha', life: 4000 });
                        } else {
                            this.route_edit.dates.push(date_formated)
                            this.date = null
                        }
                    } else {
                        this.$toast.add({ severity: 'info', summary: 'Info', detail: 'Ha ocurrido un error al agregar la fecha', life: 4000 });
                    }
                } else {
                    this.$toast.add({ severity: 'info', summary: 'Info', detail: 'Selecciona una fecha para continuar', life: 4000 });
                }
            } catch (error) {
                console.log("addDate error:", error);
                this.$toast.add({ severity: 'error', summary: 'Error', detail: 'Error en la función addDate', life: 4000 });
            }
        },
        async getAllRoutes() {
            try {
                const get_all = await this.httpService.getRequestA('users/getAllRoutes');
                this.routes = get_all.data
            } catch (error) {
                console.log("getAllRoutes ~ error:", error);
                this.$toast.add({ severity: 'error', summary: 'Error', detail: 'Error getAllRoutes', life: 4000 });
            }
        },
        cuposRestantes(route) {
            try {
                let assistants = route.assistants || []
                let quantity_persons = route.quantity_persons
                let result = quantity_persons - assistants.length
                return result
            } catch (error) {
                console.log("cuposRestantes ~ error:", error)

            }
        },
        verReservas(ruta) {
            try {
                if (ruta.assistants?.length > 0) {
                    this.reservasDialog = true
                    this.reservasRuta = ruta.assistants
                }
            } catch (error) {
                console.log("verReservas ~ error:", error)
            }
        },
        openEdit(route) {
            try {
                this.route_edit = route
                console.log("🚀 ~ openEdit ~ route:", route)
                this.dialogEdit = true

            } catch (error) {
                console.log("openEdit ~ error:", error)

            }
        }

    }
}
</script>

<style></style>