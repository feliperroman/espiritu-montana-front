<template>
    <div class="card mt-0"
        :style="$vuetify.display.xs ? 'padding: 0; background-color: #EEE9D7;border: 0px; box-shadow: none !important;' : 'background-color: #EEE9D7;border: 0px; box-shadow: none !important;'">
        <h3
            style="text-align: center; text-transform: uppercase; color: #231F20; font-family: 'nexarust', sans-serif;font-style: normal; font-weight: bold;">
            {{ $store.state.cms_dashboard ? $store.state.cms_dashboard.title_carousel_routes : 'Carrusel Rutas' }}</h3>
        <Carousel :value="recent_routes" :numVisible="4" :numScroll="3" :responsiveOptions="responsiveOptions"
            style="margin-bottom: 20px;   overflow: hidden;" :style="$vuetify.display.xs ? 'pointer-events: none !important;' :  $vuetify.display.sm ? 'pointer-events: none !important;' : ''" >
            <template #item="slotProps" class="mb-0" style="margin-bottom: 20px;"  >
                <div class="border-1 surface-border border-round m-2 text-center  h-100"
                    style="position: relative; border-radius: 20px !important; background-color: #231F20; border: 0px solid #5d7800 !important; padding-bottom: 30px; color: #EEE9D7;">
                    <v-img :src="slotProps.data.images === false ? norutas : displayedImage(slotProps.data.images[0])" height="250px" cover
                        style="object-fit: cover; border-top-left-radius: 20px !important; border-top-right-radius: 20px !important;"></v-img>
                    <!-- <div class="mb-0" style="background-color: #c5c5c5;">
                        <img :src="displayedImage(slotProps.data.images[0])" :alt="slotProps.data.title"
                            class=" mb-0 mt-1" style="width: auto; height: 250px;" /> font-family: 'acumin', sans-serif;font-style: normal; font-weight: bold;
                    </div> -->
                    <div v-if="!$vuetify.display.xs" class="ml-2 mt-3 mb-0 px-2 d-flex justify-content-start">
                        <Tag class="mr-2 ml-0" :value="slotProps.data.quota_status"
                            :severity="getSeverity(slotProps.data.quota_status)" style="height: 50%;" />
                        <h6 class="mb-1 mt-0"
                            style=" font-family: 'nexarust', sans-serif;font-style: normal; font-weight: bold;">{{
                                slotProps.data.title ? slotProps.data.title.toUpperCase() : 'Sin título' }}
                            </h6>
                    </div>
                   
                    <div v-if="$vuetify.display.xs"  class="px-2 mt-2 d-flex justify-content-center">
                        <Tag class="mr-2 ml-0" :value="slotProps.data.quota_status"
                            :severity="getSeverity(slotProps.data.quota_status)" style="height: 50%;" />
                      
                    </div>
                    <div v-if="$vuetify.display.xs" >
                                <h6 class="mb-1 mt-2"
                            style=" font-family: 'nexarust', sans-serif;font-style: normal; font-weight: bold;">{{
                                slotProps.data.title ? slotProps.data.title.toUpperCase() : 'Sin título' }}
                            {{
                                slotProps.data.test ? '' : slotProps.data.km ? slotProps.data.km + 'KM' : 'Sin km' }}</h6>
                            </div>
                    <div v-if="slotProps.data.dates" class="mt-2 mb-0 px-4">
                        <h6 class="text-left mb-0 mt-4 ml-1" style="font-family: 'acumin', sans-serif;font-style: normal;">
                            Duración: {{ slotProps.data.dates ? slotProps.data.dates.length + ' días'
                                : 0 }}</h6>
                                  <h6 class="text-left mt-0 ml-1" style="font-family: 'acumin', sans-serif;font-style: normal;">
                            Kilometros: {{
                                slotProps.data.test ? '' : slotProps.data.km ? slotProps.data.km + 'KM' : 'Sin km' }}</h6>

                    </div>
                    <div class="py-1 px-4 text-left ml-1 mt-0 mb-5" :style="$vuetify.display.xs ? '' :  $vuetify.display.sm ? '' : 'height: 200px; overflow-y: auto;'">
                        <!-- <p class="mb-4" style="font-family: 'acumin', sans-serif;font-style: normal;">{{
                            slotProps.data.preview_description ? slotProps.data.preview_description : 'Sin descripción' }}
                        </p> -->
                        <p class="mb-4" style="font-family: 'acumin', sans-serif; font-style: normal;" v-html="slotProps.data.preview_description"></p>

                    </div>

                    <div v-if="!slotProps.data.test" class=" d-flex align-items-center justify-content-center"
                        style="position: absolute;bottom: 10px;left: 50%;transform: translate(-50%);">
                        <v-icon>
                            <svg class="mr-0" style="fill: #BF5E40; " xmlns="http://www.w3.org/2000/svg" height="1em"
                                viewBox="0 0 640 512">
                                <path
                                    d="M312 32c-13.3 0-24 10.7-24 24s10.7 24 24 24h25.7l34.6 64H222.9l-27.4-38C191 99.7 183.7 96 176 96H120c-13.3 0-24 10.7-24 24s10.7 24 24 24h43.7l22.1 30.7-26.6 53.1c-10-2.5-20.5-3.8-31.2-3.8C57.3 224 0 281.3 0 352s57.3 128 128 128c65.3 0 119.1-48.9 127-112h49c8.5 0 16.3-4.5 20.7-11.8l84.8-143.5 21.7 40.1C402.4 276.3 384 312 384 352c0 70.7 57.3 128 128 128s128-57.3 128-128s-57.3-128-128-128c-13.5 0-26.5 2.1-38.7 6L375.4 48.8C369.8 38.4 359 32 347.2 32H312zM458.6 303.7l32.3 59.7c6.3 11.7 20.9 16 32.5 9.7s16-20.9 9.7-32.5l-32.3-59.7c3.6-.6 7.4-.9 11.2-.9c39.8 0 72 32.2 72 72s-32.2 72-72 72s-72-32.2-72-72c0-18.6 7-35.5 18.6-48.3zM133.2 368h65c-7.3 32.1-36 56-70.2 56c-39.8 0-72-32.2-72-72s32.2-72 72-72c1.7 0 3.4 .1 5.1 .2l-24.2 48.5c-9 18.1 4.1 39.4 24.3 39.4zm33.7-48l50.7-101.3 72.9 101.2-.1 .1H166.8zm90.6-128H365.9L317 274.8 257.4 192z" />
                            </svg>
                        </v-icon>
                        <Button  v-tooltip.top="'Reservar Cupo'" rounded class="p-button-outlined ml-0 p-btn" link label="Rodemos"
                            @click="viewRoute(slotProps.data)" style=" color:#BF5E40; background-color: #231F20;" />
                    </div>
                </div>
            </template>
        </Carousel>

        <!-- <v-slide-group style="margin-bottom: 20px;" v-model="model">
            <v-slide-group-item v-for="(route, index) in recent_routes" :key="index">
                <div class="border-1 surface-border border-round m-2 text-center  h-100"
                    style="position: relative; border-radius: 20px !important; background-color: #231F20; border: 0px solid #5d7800 !important; padding-bottom: 30px; color: #EEE9D7; max-width: 250px;">
                    <v-img :src="displayedImage(route.images[0])" height="250px" cover
                        style="object-fit: cover; border-top-left-radius: 20px !important; border-top-right-radius: 20px !important;"></v-img>

                    <div class="ml-2 mt-3 mb-0 px-2 d-flex justify-content-start">
                        <Tag class="mr-2 ml-0" :value="route.quota_status" :severity="getSeverity(route.quota_status)"
                            style="height: 50%;" />
                        <h6 class="mb-1 mt-0"
                            style=" font-family: 'nexarust', sans-serif;font-style: normal; font-weight: bold;">{{
                                route.title ? route.title.toUpperCase() : 'Sin título' }}
                            {{
                                route.test ? '' : route.km ? route.km + 'KM' : 'Sin km' }}</h6>
                    </div>
                    <div v-if="route.dates" class="mt-2 mb-0 px-4">
                        <h6 class="text-left ml-1" style="font-family: 'acumin', sans-serif;font-style: normal;">
                            Duración: {{ route.dates ? route.dates.length + ' días'
                                : 0 }}</h6>

                    </div>
                    <div class="py-1 px-4 text-left ml-1 mt-0 mb-5">
                        <p class="mb-4" style="font-family: 'acumin', sans-serif;font-style: normal;">{{
                            route.preview_description ? route.preview_description : 'Sin descripción' }}
                        </p>
                    </div>

                    <div v-if="!route.test" class=" d-flex align-items-center justify-content-center"
                        style="position: absolute;bottom: 10px;left: 50%;transform: translate(-50%);">
                        <v-icon>
                            <svg class="mr-0" style="fill: #BF5E40; " xmlns="http://www.w3.org/2000/svg" height="1em"
                                viewBox="0 0 640 512">
                                <path
                                    d="M312 32c-13.3 0-24 10.7-24 24s10.7 24 24 24h25.7l34.6 64H222.9l-27.4-38C191 99.7 183.7 96 176 96H120c-13.3 0-24 10.7-24 24s10.7 24 24 24h43.7l22.1 30.7-26.6 53.1c-10-2.5-20.5-3.8-31.2-3.8C57.3 224 0 281.3 0 352s57.3 128 128 128c65.3 0 119.1-48.9 127-112h49c8.5 0 16.3-4.5 20.7-11.8l84.8-143.5 21.7 40.1C402.4 276.3 384 312 384 352c0 70.7 57.3 128 128 128s128-57.3 128-128s-57.3-128-128-128c-13.5 0-26.5 2.1-38.7 6L375.4 48.8C369.8 38.4 359 32 347.2 32H312zM458.6 303.7l32.3 59.7c6.3 11.7 20.9 16 32.5 9.7s16-20.9 9.7-32.5l-32.3-59.7c3.6-.6 7.4-.9 11.2-.9c39.8 0 72 32.2 72 72s-32.2 72-72 72s-72-32.2-72-72c0-18.6 7-35.5 18.6-48.3zM133.2 368h65c-7.3 32.1-36 56-70.2 56c-39.8 0-72-32.2-72-72s32.2-72 72-72c1.7 0 3.4 .1 5.1 .2l-24.2 48.5c-9 18.1 4.1 39.4 24.3 39.4zm33.7-48l50.7-101.3 72.9 101.2-.1 .1H166.8zm90.6-128H365.9L317 274.8 257.4 192z" />
                            </svg>
                        </v-icon>
                        <Button v-tooltip.top="'Reservar Cupo'" rounded class="p-button-outlined ml-0" link label="Rodemos"
                            @click="viewRoute(route)" style=" color:#BF5E40; background-color: #231F20; " />
                    </div>
                </div>
            </v-slide-group-item>
        </v-slide-group> -->


        <div class="mt-0" style="text-align: center;">
            <Button class="p-button-outlined" label="Ver todas las rutas" @click="$router.push('/explorar-rutas')"
                style="background-color: #BF5E40; color: #EEE9D7;border: 1px solid #BF5E40 !important;" />
        </div>

        <!-- DIALOGO PARA VER INFORMACIÓN "MAS DETALLE" DE LA RUTA -->

        <Dialog v-if="showRuta !== false && rutaSeleccionada !== null" v-model:visible="showRuta" modal
            header="Dellate de la ruta" :style="$vuetify.display.xs ? { width: '100%' } : { width: '50vw' }">
            <div class="border-1 surface-border border-round m-2 text-center " v-if="selectedPackage === null">
                <v-carousel cycle interval="4000" show-arrows="hover" height="auto">
                    <v-carousel-item v-for="(img, index) of rutaSeleccionada.images" :key="index" :src="displayedImage(img)"
                        cover style="object-fit: cover;"></v-carousel-item>

                </v-carousel>
                <!-- <div class="mb-2">
                    <img src="../../public/images/urrao.jpg" alt="" class="w-8 shadow-2">
                </div> -->
                <div class="py-5 px-3">
                    <h3>{{ rutaSeleccionada?.title ? rutaSeleccionada.title : 'Sin título' }}</h3>
                    <p>
                        {{ rutaSeleccionada.description ? rutaSeleccionada.description : 'Sin descripción' }}
                    </p>
                    <hr>
                    <h5 v-if="rutaSeleccionada.packages?.length > 0" style="text-align: center;">Paquetes disponibles</h5>
                    <div v-if="rutaSeleccionada.packages?.length > 0" class="mt-4"
                        style="display: flex; justify-content: space-around;">

                        <Button v-for="(pack, index) of rutaSeleccionada.packages" :key="index" :label="pack.title"
                            class="mt-2 ml-2 mr-2" style="    background-color: rgb(0 86 147);
    border: 1px solid rgb(0 86 147); color:white;" @click="seePackage(pack)" />

                    </div>
                    <hr v-if="rutaSeleccionada.packages?.length !== 0">
                    <div v-if="rutaSeleccionada?.includes?.length > 0">
                        <h5 class="mb-3" style="text-align: center;">Incluye</h5>

                        <ul v-for="(item, index) in rutaSeleccionada.includes" :key="index" class="mt-3 ">
                            <li style="list-style-type: none;">{{ item }}</li>
                        </ul>
                    </div>
                    <div class="mt-4" style="display: flex; justify-content: space-around;">
                        <Button v-if="rutaSeleccionada.packages?.length === 0" label="Reservar cupo" class="mt-2 ml-2 mr-2"
                            @click="reservarRuta(rutaSeleccionada)" style="background-color: #005693; color: white" />
                        <Button label="Ver más detalles" @click="viewRoute(rutaSeleccionada)" class="mt-2 ml-2 mr-2"
                            style="background-color: #ffffff; color: #005693;" />
                    </div>
                </div>
            </div>
        </Dialog>

        <Dialog v-if="showPaquete" v-model:visible="showPaquete" modal header="Dellate del paquete"
            :style="{ width: '50vw' }">
            <div class="border-1 surface-border border-round m-2 text-center ">
                <div style="display: flex; justify-content: space-around;">
                    <h4 class="mt-2 "><strong>{{ selectedPackage.title }}</strong> </h4>

                </div>
                <p>El paquete incluye:</p>
                <OrderList v-model="selectedPackage.includes" listStyle="height:auto" dataKey="title"
                    class="mt-2 mb-2 ml-2 mr-2">
                    <template #item="slotProps">
                        <div class="flex flex-wrap p-2 align-items-center gap-3">
                            <!-- <img class="w-4rem shadow-2 flex-shrink-0 border-round"
                                    :src="'https://primefaces.org/cdn/primevue/images/product/' + slotProps.item.image"
                                    :alt="slotProps.item.name" /> -->
                            <div class="flex-1 flex flex-column gap-2">
                                <span class="font-bold">{{ slotProps.item }}</span>
                                <!-- <div class="flex align-items-center gap-2">
                                        <i class="pi pi-tag text-sm"></i>
                                        <span>{{ slotProps.item.category }}</span>
                                    </div> -->
                            </div>
                            <!-- <span class="font-bold text-900">$ {{ slotProps.item.price }}</span> -->
                        </div>
                    </template>
                </OrderList>
                <p class="ml-1 mr-1">
                    {{ selectedPackage.description ? selectedPackage.description : 'Sin descripción' }}
                </p>
                <h3 style="color: #47ab47;" class="mt-2">COP {{ selectedPackage.price ? '$' +
                    selectedPackage.price.toLocaleString() : '' }}</h3>

                <div class="mt-4 mb-2" style="display: flex; justify-content: center;">
                    <Button label="Reservar" class="mt-2 ml-2 mr-2" @click="reservarRuta(rutaSeleccionada, selectedPackage)"
                        style="background-color: #005693; color: white" />
                    <Button label="Regresar" @click="selectedPackage = null" class="mt-2 ml-2 mr-2"
                        style="background-color: #ffffff; color: #005693;" />
                </div>
            </div>
        </Dialog>

        <!-- DIALOGO PARA RESERVAR LA RUTA -->

        <Dialog v-if="dialogReservar === true && rutaSeleccionada != null" v-model:visible="dialogReservar" modal
            header="Reservar cupo" :style="{ width: '45vw' }">
            <div v-if="client_exist === null" class="d-flex p-fluid">
                <Button label="Soy usuario registrado" class="mt-2 ml-2 mr-2" @click="client_exist = true"
                    style="color: white;" />
                <Button label="Soy usuario nuevo" class="mt-2 ml-2 mr-2" @click="client_exist = false"
                    style="background-color: #ffffff; color: #005693" />
            </div>
            <div class="p-fluid" v-if="client_exist !== null">
                <div v-if="client_exist === false">
                    <div class="field">
                        <label for="name" class="">Nombre</label>
                        <InputText ref="name" id="name" v-model="reserva.first_name" :required="true" autofocus
                            placeholder="Juan" />
                    </div>
                    <div class="field">
                        <label for="last_name" class="">Apellido</label>
                        <InputText ref="last_name" id="last_name" v-model="reserva.last_name" :required="true" autofocus
                            placeholder="Muñoz" />
                    </div>
                    <div class="field">
                        <label for="type_document" class="">Tipo documento</label>
                        <Dropdown ref="type_document" id="type_document" v-model="reserva.type_document"
                            :options="['C.C', 'T.I', 'C.E']" placeholder="Selecciona un tipo" />
                    </div>
                    <div class="field">
                        <label for="document" class="">Documento</label>
                        <InputNumber ref="document" id="document" v-model="reserva.document" :required="true" autofocus
                            placeholder="1025640854" :useGrouping="false" />

                    </div>
                    <div class="field">
                        <label for="email" class="">Email</label>
                        <InputText ref="email" id="email" v-model="reserva.email" :required="true" autofocus
                            placeholder="xxxxx@xxxx.com" />
                    </div>
                    <div class="field">
                        <label for="phone_number" class="">Teléfono</label>
                        <InputNumber ref="phone_number" id="phone_number" v-model="reserva.phone_number" :required="true"
                            autofocus placeholder="0192837456" :useGrouping="false" />
                    </div>
                    <div class="field">
                        <label for="rh" class="">Tipo sangre</label>
                        <Dropdown ref="rh" id="rh" v-model="reserva.rh"
                            :options="['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-']"
                            placeholder="Selecciona un tipo de sangre" />
                    </div>
                    <div class="field">
                        <label for="eps" class="">Eps</label>
                        <!-- <InputText ref="eps" id="eps" v-model="reserva.eps" :required="true" autofocus
                            placeholder="Escriba el nombre de su eps" /> -->
                        <Dropdown editable filter ref="eps" id="rh" v-model="reserva.eps" :options="epss" optionLabel="name"
                            placeholder="Escriba el nombre de su eps" />
                    </div>
                    <div class="field">
                        <label for="eps" class="">Observaciones de salud</label>
                        <Textarea v-model="reserva.health_observations" rows="5" cols="30" />

                    </div>
                    <div>
                        <Button label="Finalizar" class="mt-2 ml-2 mr-2" @click="validarCampos(reserva, rutaSeleccionada)"
                            style="background-color: #005693; color: white" />
                    </div>
                </div>
                <div v-if="client_exist === true">
                    <div class="field">
                        <label for="name" class="">Email</label>
                        <InputText ref="name" id="name" v-model="client.email" :required="true" autofocus
                            placeholder="xxxx@xxxx.com" />
                    </div>
                    <div class="field">
                        <label for="document" class="">Documento</label>
                        <InputNumber ref="document" id="document" v-model="client.document" :required="true" autofocus
                            placeholder="1025640854" :useGrouping="false" />
                    </div>
                    <div>
                        <Button label="Finalizar" class="mt-2 ml-2 mr-2" @click="validateClientFlieds(client)"
                            style="background-color: #005693; color: white" />
                    </div>
                </div>

            </div>
        </Dialog>

        <!-- DIALOGO PARA LA CANTIDAD DE RESERVAS -->

        <Dialog v-if="dialogCantidadReservas === true" v-model:visible="dialogReservar" modal header="Cantidad de reservas"
            :style="{ width: '45vw' }">
            <div>
                <div class="mb-3 text-center">
                    <h4 clas>Total cupos a reservar: {{ addReservas?.length > 0 ? addReservas.length + 1 : 1 }}</h4>
                </div>
                <div class="d-flex " style="justify-content: center;">
                    <Button label="Pagar" class="mt-2 ml-2 mr-2"
                        @click="reservaUsuarioExistente(client, rutaSeleccionada, this.addReservas)"
                        style="color: white;" />
                    <Button label="Añadir más cupos" class="mt-2 ml-2 mr-2" @click="addCupo()"
                        style="background-color: #ffffff; color: #005693" />
                </div>

            </div>

        </Dialog>

        <!-- DIALOGO PARA RESERVAR LA RUTA -->

        <Dialog v-if="dialogAddReserva === true && rutaSeleccionada != null" v-model:visible="dialogReservar" modal
            header="Añadir reserva" :style="{ width: '45vw' }">
            <div class="p-fluid">
                <div>
                    <div class="field">
                        <label for="name" class="">Nombre</label>
                        <InputText ref="name" id="name" v-model="reserva.first_name" :required="true" autofocus
                            placeholder="Juan" />
                    </div>
                    <div class="field">
                        <label for="last_name" class="">Apellido</label>
                        <InputText ref="last_name" id="last_name" v-model="reserva.last_name" :required="true" autofocus
                            placeholder="Muñoz" />
                    </div>
                    <div class="field">
                        <label for="type_document" class="">Tipo documento</label>
                        <Dropdown ref="type_document" id="type_document" v-model="reserva.type_document"
                            :options="['C.C', 'T.I', 'C.E']" placeholder="Selecciona un tipo" />
                    </div>
                    <div class="field">
                        <label for="document" class="">Documento</label>
                        <InputNumber ref="document" id="document" v-model="reserva.document" :required="true" autofocus
                            placeholder="1025640854" :useGrouping="false" />

                    </div>
                    <div class="field">
                        <label for="email" class="">Email</label>
                        <InputText ref="email" id="email" v-model="reserva.email" :required="true" autofocus
                            placeholder="xxxxx@xxxx.com" />
                    </div>
                    <div class="field">
                        <label for="phone_number" class="">Teléfono</label>
                        <InputNumber ref="phone_number" id="phone_number" v-model="reserva.phone_number" :required="true"
                            autofocus placeholder="0192837456" :useGrouping="false" />
                    </div>
                    <div class="field">
                        <label for="rh" class="">Tipo sangre</label>
                        <Dropdown ref="rh" id="rh" v-model="reserva.rh"
                            :options="['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-']"
                            placeholder="Selecciona un tipo de sangre" />
                    </div>
                    <div class="field">
                        <label for="eps" class="">Eps</label>
                        <!-- <InputText ref="eps" id="eps" v-model="reserva.eps" :required="true" autofocus
                            placeholder="Escriba el nombre de su eps" /> -->
                        <Dropdown filter ref="eps" id="rh" v-model="reserva.eps" :options="epss" optionLabel="name"
                            placeholder="Escriba el nombre de su eps" />
                    </div>
                    <div class="field">
                        <label for="eps" class="">Observaciones de salud</label>
                        <Textarea v-model="reserva.health_observations" rows="5" cols="30" />

                    </div>
                    <div>
                        <Button label="Continuar" class="mt-2 ml-2 mr-2" @click="pushReserva(reserva)"
                            style="background-color: #005693; color: white" />
                    </div>
                </div>
            </div>
        </Dialog>
    </div>
</template>

<script >
import norutas from '../assets/imgs/norutas.png'
import moment from 'moment';
import HttpService from '../services/httpServices'
export default {
    data() {
        return {
            epss: [
                { name: 'COOSALUD', code: 'AU' },
                { name: 'NUEVA EPS', code: 'BR' },
                { name: 'MUTUAL SER', code: 'CN' },
                { name: 'ALIANSALUD EPS', code: 'EG' },
                { name: 'SALUD TOTAL EPS S.A', code: 'FR' },
                { name: 'EPS SANITAS', code: 'FR6' },
                { name: 'EPS SURA', code: 'FR5' },
                { name: 'FAMISANAR', code: 'FR4' },
                { name: 'SALUD MIA', code: 'FR3' },
                { name: 'COMFENALCO VALLE', code: 'FR2' },
                { name: 'COMPENSAR EPS', code: 'FR1' },

            ],
            norutas: norutas,

            dialogCantidadReservas: false,
            dialogAddReserva: false,
            moment: moment,
            addReservas: [],
            new_client: {},
            showRuta: false,
            client_exist: null,
            dialogReservar: false,
            rutaSeleccionada: null,
            client: {},
            reserva: null,
            responsiveOptions: [
                {
                    breakpoint: '1199px',
                    numVisible: 3,
                    numScroll: 3
                },
                {
                    breakpoint: '991px',
                    numVisible: 2,
                    numScroll: 2
                },
                {
                    breakpoint: '767px',
                    numVisible: 1,
                    numScroll: 1
                }
            ],
            httpService: new HttpService(),
            recent_routes: [],
            showPaquete: false,
            url_base:import.meta.env.DEV ? import.meta.env.VITE_RUTA_IMG_LOCAL : import.meta.env.VITE_RUTA_IMG,
            selectedPackage: null,
        }
    },
    mounted() {
        this.getRecentRoute();

    },
    computed: {

    },
    methods: {
        //         async ordenarPorFechaProxima(destinos) {
        //   return destinos.sort((a, b) => {
        //     const fechaA = new Date(a.dates[0]);
        //     const fechaB = new Date(b.dates[0]);
        //     return fechaA - fechaB;
        //   });
        // },
        // async ordenarPorFechaProxima(destinos) {
        //   const today = new Date().getTime();

        //   destinos.forEach(destino => {
        //     destino.dates.sort((fechaA, fechaB) => {
        //       const fechaATimestamp = new Date(fechaA).getTime();
        //       const fechaBTimestamp = new Date(fechaB).getTime();
        //       const diferenciaA = Math.abs(today - fechaATimestamp);
        //       const diferenciaB = Math.abs(today - fechaBTimestamp);
        //       return diferenciaA - diferenciaB;
        //     });
        //   });

        //   destinos.sort((destinoA, destinoB) => {
        //     const fechaATimestamp = new Date(destinoA.dates[-1]).getTime();
        //     const fechaBTimestamp = new Date(destinoB.dates[-1]).getTime();
        //     return fechaATimestamp - fechaBTimestamp;
        //   });

        //   return destinos;
        // },
        ordenarEventosPorFechaProxima(eventos) {
            const fechaActual = new Date(); // Obtenemos la fecha actual

            // Función para obtener la fecha más próxima dentro del array de fechas de un evento
            const obtenerFechaProxima = fechas => {
                return fechas
                    .map(fecha => new Date(fecha.split("/").reverse().join("-")))
                    .sort((a, b) => a - b)[0];
            };

            // Filtrar eventos con fechas igual o pasadas a la de hoy
            const eventosFiltrados = eventos.filter(evento => {
                const fechaProxima = obtenerFechaProxima(evento.dates);
                return fechaProxima > fechaActual;
            });

            // Ordenar eventos filtrados por fecha próxima
            return eventosFiltrados.sort((eventoA, eventoB) => {
                const fechaProximaA = obtenerFechaProxima(eventoA.dates);
                const fechaProximaB = obtenerFechaProxima(eventoB.dates);

                const diferenciaA = Math.abs(fechaProximaA - fechaActual);
                const diferenciaB = Math.abs(fechaProximaB - fechaActual);

                return diferenciaA - diferenciaB;
            });
        },

        filtrarYOrdenarPorFecha(arrayObjetos) {
            // Filtrar y convertir las fechas con Moment.js
            const fechasConvertidas = arrayObjetos.map(objeto => {
                return {
                    objeto,
                    fechaConvertida: moment(objeto.createdAt) // Suponiendo que la propiedad es 'fechaCreacion'
                };
            });

            // Ordenar el array de objetos por la fecha convertida de manera descendente (de más reciente a más antigua)
            fechasConvertidas.sort((a, b) => b.fechaConvertida - a.fechaConvertida);

            // Obtener el array ordenado de objetos
            const arrayOrdenado = fechasConvertidas.map(item => item.objeto);

            return arrayOrdenado;
        },
        addCupo() {
            try {
                this.dialogAddReserva = true
                this.reserva = {}
            } catch (error) {
                console.log("addCupo ~ error:", error)
            }
        },
        seePackage(packagee) {
            try {
                this.showPaquete = true
                this.selectedPackage = packagee

            } catch (error) {
                console.log("seePackage error:", error)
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
        async getRecentRoute() {
            try {
                const get_routes = await this.httpService.getRequest('dashboard/getRecentRoutes')
                if (get_routes.error) {
                    this.$toast.add({ severity: 'error', summary: 'Error', detail: get_routes.message, life: 4000 });
                } else if (!get_routes.error && !get_routes.data) {
                    // this.$toast.add({ severity: 'info', summary: 'Info', detail: get_routes.message, life: 4000 });
                } else {
                    // this.recent_routes = get_routes.data
                    let result = this.ordenarEventosPorFechaProxima(get_routes.data)
                    if (result.length < 4) {
                        let add = this.completarArrayConObjetos(result)
                        this.recent_routes = add

                    } else {
                        this.recent_routes = result

                    }
                }
            } catch (error) {
                console.log("getRecentRoute ~ error:", error);
            }
        },
        completarArrayConObjetos(array) {
            const longitudDeseada = 4;
            const objetosFaltantes = longitudDeseada - array.length;

            if (objetosFaltantes > 0) {
                // Agregar objetos adicionales según la cantidad faltante
                for (let i = 0; i < objetosFaltantes; i++) {
                    array.push({
                        images: false,
                        quota_status: 'Pronto',
                        title: 'Pronto Nuevas Rutas',
                        km: '0',
                        test: true,
                        preview_description: 'Por el momento no tenemos más Rutas, pero pronto publicaremos nuevos destinos'
                    });
                }
            } else if (objetosFaltantes < 0) {
                // Reducir la longitud del array eliminando objetos adicionales
                array.splice(longitudDeseada);
            }

            return array;
        },
        async validateClientFlieds(cliente) {
            try {
                const validateClient = await this.httpService.postRequest('dashboard/validateClient', cliente);
                if (validateClient.error) {
                    this.$toast.add({ severity: 'error', summary: 'Error', detail: validateClient.message, life: 4000 });
                } else if (!validateClient.error && !validateClient.data) {
                    this.$toast.add({ severity: 'info', summary: 'Info', detail: validateClient.message, life: 4000 });
                } else {
                    // this.dialogReservar = false
                    this.dialogCantidadReservas = true
                }
            } catch (error) {
                console.log("validateClientFlieds ~ error:", error)

            }
        },
        async reservaUsuarioExistente(cliente, ruta, reservas) {
            try {
                if (!cliente && !ruta) {
                    this.$toast.add({ severity: 'error', summary: 'Error', detail: `Datos personales o ruta seleccionada no existe`, life: 4000 });
                } else {
                    const validateClient = await this.httpService.postRequest('dashboard/validateClient', cliente);
                    if (validateClient.error) {
                        this.$toast.add({ severity: 'error', summary: 'Error', detail: validateClient.message, life: 4000 });
                    } else if (!validateClient.error && !validateClient.data) {
                        this.$toast.add({ severity: 'info', summary: 'Info', detail: validateClient.message, life: 4000 });
                    } else {
                        this.$toast.add({ severity: 'success', summary: 'Exitoso', detail: validateClient.message, life: 4000 });
                        let data_to_send
                        if (this.selectedPackage !== null) {
                            let paquetes = ruta.packages
                            let result = paquetes.filter(pa => pa.title === this.selectedPackage.title)
                            if (result.length > 0) {
                                data_to_send = {
                                    client: {
                                        _id: validateClient.data._id,
                                        email: validateClient.data.email,
                                        document: validateClient.data.document,
                                        name: validateClient.data.name
                                    },
                                    route_id: ruta._id,
                                    route: ruta,
                                    package: result[0],
                                    more_books: reservas?.length > 0 ? reservas : []
                                }
                            } else {
                                this.$toast.add({ severity: 'info', summary: 'Info', detail: 'No fue posible asignar el paquete', life: 4000 });
                            }
                        } else {
                            data_to_send = {
                                client: {
                                    _id: validateClient.data._id,
                                    email: validateClient.data.email,
                                    document: validateClient.data.document,
                                    name: validateClient.data.name
                                },
                                route_id: ruta._id,
                                route: ruta,
                                more_books: reservas?.length > 0 ? reservas : []
                            }
                        }
                        this.$store.dispatch('setRouteBuy', data_to_send);
                        this.dialogReservar = false
                        this.rutaSeleccionada = null
                        this.reserva = null
                        this.client_exist = null
                        this.showRuta = null
                        this.$router.push('/proceso-pago')
                    }
                }
            } catch (error) {
                console.log("reservaUsuarioExistente ~ error:", error);
            }
        },
        async showPasarela() {
            try {

            } catch (error) {
                console.log("showPasarela error:", error)
            }
        },
        async crearReserva(reserva, ruta) {
            try {
                if (!reserva && !ruta) {
                    this.$toast.add({ severity: 'error', summary: 'Error', detail: `Datos personales o ruta seleccionada no existe`, life: 4000 });
                } else {
                    const create_client = await this.httpService.postRequest('clients/create', reserva)
                    if (create_client.error) {
                        this.$toast.add({ severity: 'error', summary: 'Error', detail: create_client.message, life: 4000 });
                    } else if (!create_client.error && !create_client.data) {
                        this.$toast.add({ severity: 'info', summary: 'Info', detail: create_client.message, life: 4000 });
                    } else {
                        this.$toast.add({ severity: 'success', summary: 'Exitoso', detail: 'Usuario creado correctamente', life: 4000 });
                        let data_to_send
                        if (this.selectedPackage !== null) {
                            let paquetes = ruta.packages
                            let result = paquetes.filter(pa => pa.title === this.selectedPackage.title)
                            if (result.length > 0) {
                                data_to_send = {
                                    client: {_id: create_client.data._id, ...reserva},
                                    route: ruta,
                                    package: result[0],

                                }
                            } else {
                                this.$toast.add({ severity: 'info', summary: 'Info', detail: 'No fue posible asignar el paquete', life: 4000 });
                            }
                        } else {
                            data_to_send = {
                                client: {_id: create_client.data._id, ...reserva},
                                route: ruta,
                            }
                        }
                        this.$store.dispatch('setRouteBuy', data_to_send)
                        this.client = {
                            email: create_client.data.email,
                            document: create_client.data.document
                        }
                        this.dialogCantidadReservas = true

                        // this.$router.push('/payment')
                    }


                    // const create_reserva = await this.httpService.postRequest('dashboard/createPrebookedNew', data_to_send)
                    // if (create_reserva.error) {
                    //     this.$toast.add({ severity: 'error', summary: 'Error', detail: create_reserva.message, life: 4000 });
                    // } else if (!create_reserva.error && !create_reserva.data) {
                    //     this.$toast.add({ severity: 'info', summary: 'Info', detail: create_reserva.message, life: 4000 });
                    // } else {
                    //     this.$toast.add({ severity: 'success', summary: 'Exitoso', detail: 'Ruta reservada con éxito', life: 4000 });
                    //     this.dialogReservar = false
                    //     this.rutaSeleccionada = null
                    //     this.reserva = null
                    //     this.client_exist = null
                    //     this.showRuta = null
                    // }
                }
            } catch (error) {
                console.log("crearReserva ~ error:", error);
            }
        },
        async showRutaEvent(ruta) {
            try {
                this.showRuta = true
                this.rutaSeleccionada = ruta
                this.selectedPackage = null
            } catch (error) {
                console.log("showRutaEvent ~ error:", error);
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
        pushReserva(campos) {
            try {
                if (campos) {
                    let campos_null = [];
                    const keys = [
                        'document',
                        'type_document',
                        'first_name',
                        'last_name',
                        'phone_number',
                        'email',
                        'rh',
                        'eps',
                    ]
                    keys.forEach(key => {
                        if (!campos[key]) {
                            campos_null.push(key)
                        }
                    })
                    if (campos_null?.length > 0) {
                        campos_null.forEach(campo => {
                            this.$toast.add({ severity: 'error', summary: 'Error', detail: `El campo ${campo} es obligatorio`, life: 4000 });
                        });
                    } else {
                        this.addReservas.push(campos)
                        this.dialogAddReserva = false
                        this.reserva = {}
                    }
                }
            } catch (error) {
                console.log("pushReserva ~ error:", error)
            }
        },

        async validarCampos(campos, ruta) {
            try {
                if (campos) {
                    let campos_null = [];
                    const keys = [
                        'document',
                        'type_document',
                        'first_name',
                        'last_name',
                        'phone_number',
                        'email',
                        'rh',
                        'eps',
                    ]
                    keys.forEach(key => {
                        if (!campos[key]) {
                            campos_null.push(key)
                        }
                    })
                    if (campos_null?.length > 0) {
                        campos_null.forEach(campo => {
                            this.$toast.add({ severity: 'error', summary: 'Error', detail: `El campo ${campo} es obligatorio`, life: 4000 });
                        });
                    } else {
                        this.crearReserva(campos, ruta)
                    }
                }
            } catch (error) {
                console.log("validarCampos ~ error:", error);
            }
        },
        async reservarRuta(ruta, paquete) {
            try {
                this.reserva = {}
                this.dialogReservar = true
                this.rutaSeleccionada = ruta
                this.client_exist = null
            } catch (error) {
                console.log("reservarRuta ~ error:", error);
            }
        },
        viewRoute(ruta) {
            try {
            console.log("🚀 ~ viewRoute ~ ruta:", ruta)
             // Formatea el nombre de la ruta para el título
    const formattedTitle = ruta.title.replace(/\s+/g, '-').toLowerCase(); 
                this.$store.dispatch('setViewRoute', ruta);
                this.$router.push({
      path: '/detalles-ruta/' + formattedTitle, // Cambia la ruta para que use el nombre
      query: { id: ruta._id }, // Agrega el id en la query
    });
            } catch (error) {
                console.log("viewRoute ~ error:", error)
            }
        }
    }
}

</script>

<style scoped >


.p-carousel .p-carousel-content .p-carousel-container .p-carousel-items-content .p-carousel-items-container .p-carousel-item-active .p-btn{
    touch-action: auto;
    pointer-events: auto;

}

.p-carousel .p-carousel-content .p-carousel-prev, .p-carousel .p-carousel-content .p-carousel-next {
    pointer-events: auto !important;
}
.p-button {
    font-family: 'acumin', sans-serif;
    font-style: normal;
}

.mob-carousel-item {

    .mob-carousel-img-container {
        height: 100%;
        width: 100%;
        display: grid;
        justify-items: center;
        align-items: center;

        .mob-carousel-img {
            align-self: center;
            height: auto;
            max-height: 100%;
        }
    }
}
</style>