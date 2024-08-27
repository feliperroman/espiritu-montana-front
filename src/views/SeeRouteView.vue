<template>
    <div v-if="route">
        <div id="seccion1"></div>
        <div class="card mt-0" style="margin: 0.5rem; background-color: #231F20; color: #eee9d7">
            <Button v-if="!$vuetify.display.xs && !$vuetify.display.sm" icon="pi pi-arrow-circle-left"
                class="p-button-rounded  p-button-text" v-tooltip.top="'Regresar'" @click="$router.push('/explorar-rutas')"
                style="color: #BF5E40; float: right;" />
            <v-row no-gutters>
                <v-col cols="12" sm="12" md="6" lg="6" xl="6">
                    <div>
                       
                        <v-carousel cycle interval="4000" show-arrows="hover"
                            :style="$vuetify.display.xs || $vuetify.display.sm ? '  height: auto' : $vuetify.display.lg ? 'max-height: 70vh;' : 'max-width: 80%; margin-left: auto; margin-right: auto; border-radius: 20px !important;'">
                            <template v-slot:prev="{ props }">
                                <v-btn variant="elevated" @click="props.onClick" icon="pi pi-angle-left"></v-btn>
                            </template>
                            <template v-slot:next="{ props }">
                                <v-btn variant="elevated" icon="pi pi-angle-right" @click="props.onClick"></v-btn>
                            </template>
                            <v-carousel-item v-for="(img, index) of route.images" :key="index" :src="displayedImage(img)"
                                :style="$vuetify.display.xs || $vuetify.display.sm ? '' : $vuetify.display.lg ? 'max-height: 474px;' : 'max-width: 80% ; margin-left: auto; margin-right: auto; border-radius: 20px !important;'"></v-carousel-item>

                        </v-carousel>
                    </div>
                </v-col>
                <v-col cols="12" sm="12" md="6" lg="6" xl="6" style="position: relative; overflow-x: hidden; overflow-y: auto;">
                    <h2 style="text-align: center; text-transform: uppercase; font-family: 'nexarust', sans-serif;font-style: normal; font-weight: bold;"
                        class="text-center" :style=" $vuetify.display.xs ? 'margin-top: 1rem' :  $vuetify.display.sm ? 'margin-top: 1rem' : ''">{{ route.title ?
                            route.title.toUpperCase() : 'Sin título' }}</h2>
                    <div v-if="route.finalizada">
                        <h4
                            style="text-align: center; text-transform: uppercase; color: #BF5E40; font-family: 'acumin', sans-serif;font-style: normal; font-weight: bold;">
                            Ruta finalizada</h4>
                    </div>
                    <div class="mt-0 mb-4">
                        <p style="text-align: center;font-family: 'acumin', sans-serif;font-style: normal; font-weight: bold;" class="text-center mt-2 mb-4"><strong>{{route?.finalizada ? 'Sin cupos' : 'Ocupación del evento'}}</strong></p>

                        <v-progress-linear :model-value="valueProgress(route.quantity_persons, route.assistants?.length)"
                            color="#203A33" height="15" striped class="mt-0">
                            <template v-slot:default="{ value }">
                                <strong style="color: #EEE9D7">{{ Math.ceil(value) }}%</strong>
                            </template>
                        </v-progress-linear>
                    </div>
                    <div class="mb-4" v-if="route.packages?.length > 0 && !route.finalizada">
                        <p class="text-center mt-2 mb-4"><strong>Selecciona un paquete:</strong></p>
                        <div class="mt-1 mb-4"
                            :style="$vuetify.display.xs || $vuetify.display.sm ? 'text-align:center;' : 'display: flex; justify-content: space-around;'">
                            <Button v-for="(pack, index) of route.packages" :key="index" :label="pack.title"
                                icon="pi pi-eye" class="mt-2 ml-2 mr-2 p-button-outlined" rounded
                                v-tooltip.top="'Ver detalle del paquete'"
                                style="background-color: #EEE9D7; border: 0px solid ;color: #BF5E40; margin: 0"
                                @click="seePackage(pack)" />
                        </div>
                    </div>
                    
                    <v-row class="mt-3 mb-0">
                        <v-col cols="12" xl="4" lg="2" md="4" sm="4" style="display: flex;">
                            <p><strong>Nivel: </strong>{{ route.level }}</p>
                        </v-col>
                        <v-col cols="12" xl="4" lg="4" md="4" sm="4" style="display: flex;">
                            <p><strong>Cupos disponibles: </strong>{{ cuposdisponibles(route.quantity_persons,
                                route.assistants) }}
                            </p>
                        </v-col>
                        <v-col cols="12" xl="4" lg="3" md="4" sm="4" style="display: flex;">
                            <p><strong>Kilómetros: </strong>{{ route.km }}</p>
                        </v-col>
                        <v-col cols="12" xl="4" lg="4" md="4" sm="4" style="display: flex;">
                            <div class="d-flex">
                                <p class="mt-0 mr-2"><strong>Categoría:</strong></p>
                                <Tag class="mr-1 mb-1  mt-0 py-0 p-1" :value="route.category ? route.category : 'Sin categoría'"
                                    :severity="'success'" style="background-color: #BF5E40" />
                            </div>

                        </v-col>
                    </v-row>

                    <div v-if="!$vuetify.display.xs && !$vuetify.display.sm" class="d-flex mt-3 justify-content-between"
                        style="">
                        
                        <div class="d-flex">
                            <p class="mt-1 mr-2"><strong>Fechas: </strong></p>
                            <Tag class="mr-1 mb-1 "  style="background-color: #BF5E40"  v-for="(date, index) in route.dates" :value="date" severity="success" />
                        </div>

                    </div>

                    <div v-else class="mt-3 ">
                        <div class="d-flex">
                            <p class="mt-1 mr-2"><strong>Fechas: </strong></p>
                            <Tag class="mr-1 mb-1 "  style="background-color: #BF5E40"  v-for="(date, index) in route.dates" :value="date" severity="success" />
                        </div>
                       
                    </div>

                    <p v-if="route?.includes?.length > 0" class="text-center mb-0 mt-2"><strong>Incluye:</strong></p>


                    <div class="d-flex justify-content-center" v-if="route?.includes?.length > 0">

                        <ul v-for="(item, index) in route.includes" :key="index" class="mt-3  ">
                            <li class="text-center mr-1 ml-1" style="list-style-type: none;">{{ item }}</li>
                        </ul>
                    </div>

                    <div v-if="!route.packages?.length" class="d-flex mt-5" style="justify-content: space-between;">
                        <Button @click="viewRoute(route, index)" icon="pi pi-eye" label="Regresar"
                            style="color: rgb(0 86 147); background-color: white;" />
                        <Button @click="viewRoute(route, index)" icon="pi pi-eye" label="Reservar" style="color: white" />
                    </div>

                    
                </v-col>
            </v-row>
            <div class=" mb-4" :style="route.finalizada ? $vuetify.display.xl ? 'min-height: 25vh' : $vuetify.display.lg ? 'min-height: 15vh' : 'min-height: 5vh' : ''">
                        <p :style="$vuetify.display.xs ? 'text-align: center;' : ''" style="font-family: 'acumin', sans-serif;font-style: normal; font-weight: bold;" class="mt-7" v-html="route.description"></p>
                    </div>
        </div>

        <Dialog v-if="showPaquete" v-model:visible="showPaquete" modal :header="'Detalle del paquete'" :closable="false"
            :closeOnEscape="true" style="background-color: #EEE9D7; " :style="{ width: $vuetify.display.xs || $vuetify.display.sm ? '96%' : '50vw' }">
            <div class="mt-0 text-center" :style="$vuetify.display.xs ? '' : 'margin: 1%'">
                <div  style="font-family: 'acumin', sans-serif;font-style: normal; font-weight: normal;"
                    :style="$vuetify.display.xs ? 'text-align: center; margin-bottom: 3%; margin-top: 2%' : 'display: flex; justify-content: space-between;'">
                    <h4 class="mt-0 " style="color: #231F20"><strong>{{ selectedPackage.title ? selectedPackage.title.toUpperCase() : 'Sin título'
                    }}</strong> </h4>
                    <Tag  v-if="!$vuetify.display.xs" class="ml-2  " :value="selectedPackage.price ? 'INVERSIÓN COP $' +
                        selectedPackage.price.toLocaleString() : ''" :severity="'success'"
                        style="min-height: 5vh;  min-width: 43vh;font-size: 3vh;background-color: #BF5E40; font-family: 'acumin', sans-serif;font-style: normal; font-weight: normal;" />
                </div>
                <div v-if="$vuetify.display.xs" style="text-align: center; margin-bottom: 8%;">
                    <Tag  class="ml-2  " :value="selectedPackage.price ? ' COP $' +
                        selectedPackage.price.toLocaleString() : ''" :severity="'success'"
                        style="height: 5vh;  font-size: 3vh;background-color: #BF5E40; font-family: 'acumin', sans-serif;font-style: normal; font-weight: normal;" />
                </div>
                <div class="mt-5" style="font-family: 'acumin', sans-serif;font-style: normal; font-weight: normal;" v-if="route.prebook"
                    :style="$vuetify.display.xs ? 'text-align: center; margin-bottom: 8%' : 'display: flex; justify-content: space-between;'">
                    <h5 class="mt-0 " style="color: #231F20"><strong>{{ 'PRE RESERVA' + ' ' + route.percentage_prebook + '%' }}</strong> </h5>
                    <Tag  class="ml-2  " :value="selectedPackage.price ? 'INVERSIÓN COP $' +
                        calculatePrebook().toLocaleString() : ''" :severity="'success'"
                        style="min-height: 5vh;  min-width: 43vh;background-color: #BF5E40; font-family: 'acumin', sans-serif;font-style: normal; font-weight: normal;" />
                </div>

                <p style="font-family: 'acumin', sans-serif; font-style: normal; font-weight: normal; min-height: 7vh;" class="ml-1 mr-1 mt-3 mb-3 "
                    :style="$vuetify.display.xs ? 'text-aling:center; display: flex; justify-content: center;' : 'text-aling: left;'">
                    {{ selectedPackage.description ? selectedPackage.description : 'Sin descripción' }}
                </p>
                <div class="ml-1 mr-1 mb-3 ">
                    <p  style="color: #231F20; font-family: 'acumin', sans-serif; font-style: normal; font-weight: bold;" class="text-left font-bold mt-0 mb-0"
                        :style="$vuetify.display.xs ? 'text-aling:center; display: flex; justify-content: center; margin-bottom: 2% !important' : ''">
                        El paquete incluye:</p>
                    <span style=" font-family: 'acumin', sans-serif;" v-for="(item, index) of selectedPackage.includes" class="">{{ item ? (index + 1) !==
                        selectedPackage.includes?.length ? item + ' - ' : item : '' }}</span>
                </div>



                <div v-if="!route.finalizada" class="mt-7 mb-2" :style="$vuetify.display.xs? '': 'display: flex; justify-content: space-around;'">
                        <Button v-if="route.prebook" label="Pre-reserva" :class="$vuetify.display.xs? 'p-fluid w-100 m-1' :''"
                        @click="reservarRuta(route, selectedPackage, true)"
                        style="background-color: #BF5E40; color: white;height: 50%; border: 1px solid #BF5E40" />
                  
                    <Button label="Reserva full" :class="$vuetify.display.xs? 'p-fluid w-100 m-1' :''" @click="reservarRuta(route, selectedPackage)"
                        style="background-color: #BF5E40; color: white;height: 50%; border: 1px solid #BF5E40" />
                    <Button label="Regresar" :class="$vuetify.display.xs? 'p-fluid w-100 m-1' :''" @click="showPaquete = false"
                        style="background-color: white; color: #203A33;height: 50%; border: 1px solid #203A33" />

                </div>
                <div v-else>
                    <h3
                        style="text-align: center; text-transform: uppercase; color: red; font-family: 'acumin', sans-serif;font-style: normal; font-weight: bold;">
                        Ruta finalizada</h3>
                    <Button label="Regresar" class="" @click="showPaquete = false"
                        style="background-color: white; color: #203A33;height: 50%; border: 1px solid #203A33" />
                </div>
            </div>
        </Dialog>

        <!-- DIALOGO PARA RESERVAR LA RUTA -->

        <Dialog v-if="dialogReservar === true && route != null" v-model:visible="dialogReservar" modal
            header="Reservar cupo" :style="{ width: $vuetify.display.xs ? '96%' : $vuetify.display.sm ? '90%' : '45vw' }">
            <div v-if="client_exist === null" :style="$vuetify.display.xs? '': 'display: flex; justify-content: space-around;'" style="font-family: 'acumin', sans-serif;font-style: normal; font-weight: normal;">
                <Button label="Soy usuario registrado" class="mt-2 ml-2 mr-2" :class="$vuetify.display.xs? 'p-fluid w-100 m-1' :''" @click="client_exist = true"
                    style="color: white; background-color: #BF5E40 ; border: 1px solid #BF5E40; font-family: 'acumin', sans-serif;font-style: normal; font-weight: normal;" />
                <Button :class="$vuetify.display.xs? 'p-fluid w-100 m-1' :''" label="Soy usuario nuevo" class="mt-2 ml-2 mr-2" @click="client_exist = false"
                    style="background-color: #ffffff; color: #203A33; border: 1px solid #203A33; font-family: 'acumin', sans-serif;font-style: normal; font-weight: normal;" />
            </div>
            <div class="p-fluid" v-if="client_exist !== null">
                <div class="mt-3" v-if="client_exist === false">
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
                        <label for="eps" class="">Vegano/Vegetariano</label>
                        <!-- <InputText ref="eps" id="eps" v-model="reserva.eps" :required="true" autofocus
                                placeholder="Escriba el nombre de su eps" /> -->
                        <Dropdown  ref="vegan" id="vegan" v-model="reserva.vegan" :options="['Sí', 'No']" 
                            placeholder="Selecciona una opción" />
                    </div>
                    <div v-if="reserva.vegan === 'Sí'" class="field">
                        <label for="eps" class="">Qué definitivamente no comes?</label>
                        <Textarea v-model="reserva.vegan_observations" rows="5" cols="30" />
                    </div>
                 
                    <div class="field">
                        <label for="eps" class="">Observaciones de salud</label>
                        <Textarea v-model="reserva.health_observations" rows="5" cols="30" />

                    </div>
                    <div>
                        <Button label="Finalizar" :class=" $vuetify.display.xs ? '' : 'mt-2 ml-2 mr-2'" @click="validarCampos(reserva, route)"
                            style="color: white; background-color: #BF5E40; border: 1px solid #BF5E40;" />
                          
                    </div>
                </div>
                <div class="mt-3" v-if="client_exist === true">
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
                        <Button label="Finalizar" :class=" $vuetify.display.xs ? '' : 'mt-2 ml-2 mr-2'" @click="validateClientFlieds(client)"
                            style="color: white; background-color: #BF5E40 ; border: 1px solid #BF5E40;" />
                            <v-progress-linear v-if="loadingProgress"
                                    indeterminate
                                    color="#203a33" height="15" striped class="mt-2">
                                 
                                </v-progress-linear>
                    </div>
                </div>

            </div>
        </Dialog>

        <!-- DIALOGO PARA LA CANTIDAD DE RESERVAS -->

        <Dialog v-if="dialogCantidadReservas === true" v-model:visible="dialogCantidadReservas" modal
            header="Cantidad de reservas"
            :style="{ width: $vuetify.display.xs ? '96%' : $vuetify.display.sm ? '90%' : '45vw' }">
            <div>
                <div class="mb-3 text-center">
                    <h4 v-if="!no_show_btn">Total cupos a reservar: {{ addReservas?.length > 0 ? addReservas.length + 1
                        : 1 }}</h4>
                    <h4 v-if="no_show_btn">Pre reservas a pagar: {{ addReservas?.length > 0 ? addReservas.length + 1 : 1
                    }}</h4>
                </div>
                <div class="d-flex " style="justify-content: center;">
                    <Button label="Pagar" class="mt-2 ml-2 mr-2"
                        @click="reservaUsuarioExistente(client, route, this.addReservas)"
                        style="color: white; background-color: #BF5E40 ; border: 1px solid #BF5E40;" />
                    <Button v-if="!no_show_btn" label="Añadir más cupos" class="mt-2 ml-2 mr-2" @click="addCupo()"
                        style="background-color: #ffffff; color: #BF5E40; border: 1px solid #BF5E40;" />
                </div>
            </div>
        </Dialog>

        <!-- DIALOGO PARA RESERVAR LA RUTA -->

        <Dialog v-if="dialogAddReserva === true && route != null" v-model:visible="dialogAddReserva" modal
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
                        <label for="eps" class="">Vegano/Vegetariano</label>
                        <!-- <InputText ref="eps" id="eps" v-model="reserva.eps" :required="true" autofocus
                                placeholder="Escriba el nombre de su eps" /> -->
                        <Dropdown  ref="vegan" id="vegan" v-model="reserva.vegan_observations" :options="['Sí', 'No']" 
                            placeholder="Selecciona una opción" />
                    </div>
                    <div v-if="reserva.vegan === 'Sí'" class="field">
                        <label for="eps" class="">Qué definitivamente no comes?</label>
                        <Textarea v-model="reserva.health_observations" rows="5" cols="30" />
                    </div>
                    <div class="field">
                        <label for="eps" class="">Observaciones de salud</label>
                        <Textarea v-model="reserva.health_observations" rows="5" cols="30" />

                    </div>
                    <div>
                        <Button label="Continuar" class="mt-2 ml-2 mr-2" @click="pushReserva(reserva)"
                            style="background-color: #BF5E40; color: white" />
                    </div>
                </div>
            </div>
        </Dialog>



    </div>
    <div v-else style="text-align:center; padding-top: 20%;" class="loader">
                            <h3>Cargando...</h3>
                            <v-progress-circular indeterminate></v-progress-circular>
                        </div>
</template>

<script>
import HttpService from '../services/httpServices'
export default {
    components: {},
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
            httpService: new HttpService(),
            route: this.$store.state.viewRoute,
            url_base: import.meta.env.DEV ? import.meta.env.VITE_RUTA_IMG_LOCAL : import.meta.env.VITE_RUTA_IMG,
            showPaquete: false,
            selectedPackage: null,
            reserva: {},
            dialogReservar: false,
            client_exist: null,
            client: {},
            addReservas: [],
            dialogCantidadReservas: false,
            dialogAddReserva: false,
            is_prebook: null,
            no_show_btn: null,
            loadingProgress: false

        }
    },
    created() {
        if (!this.route || this.route === undefined) {
            if(!this.$route.query.id){
                this.$router.push('/');
            }else{
                this.getRoute(this.$route.query.id)
            }
        }
    },
    mounted() {
        try {
            this.scrollToSection('seccion1')
            if(this.route){

                this.route = this.marcarEventosFinalizados(this.route)

            }
        } catch (error) {

        }

    },
    methods: {
        async getRoute(id_route){
            try {
                const get_route = await this.httpService.postRequest('routes/get', {route: id_route});
                if(get_route.error){
                    this.$toast.add({ severity: 'error', summary: 'Error', detail: `No fue posible ver la ruta, contacta con el equipo de soporte`, life: 4000 });

                }else{
                this.route = this.marcarEventosFinalizados(get_route.data)
                this.$store.dispatch('setViewRoute', get_route.data);
                }
                
            } catch (error) {
                console.log("getRoute ~ error:", error);
            }
        },
        scrollToSection(sectionId) {
            const element = document.getElementById(sectionId);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        },
        marcarEventosFinalizados(evento) {
            const fechaActual = new Date();

            const obtenerFechaProxima = fechas => {
                return fechas
                    .map(fecha => new Date(fecha.split("/").reverse().join("-")))
                    .sort((a, b) => a - b)[0];
            };
            const fechaProxima = obtenerFechaProxima(evento.dates); // Utiliza tu lógica para obtener la fecha más próxima

            if (fechaProxima < fechaActual) {
                evento.finalizada = true;
            }


            return evento;
        },
        calculatePrebook() {
            try {
                let price = this.selectedPackage.price
                let percentage_prebook = this.route.percentage_prebook
                let multi = price * percentage_prebook
                let new_price = multi / 100
                return new_price
            } catch (error) {
                console.log("calculatePrebook error", error);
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

        addCupo() {
            try {
                this.dialogAddReserva = true
                this.reserva = {}
            } catch (error) {
                console.log("addCupo ~ error:", error)
            }
        },
        async reservaUsuarioExistente(cliente, ruta, reservas) {
            try {
                if (!cliente && !ruta) {
                    this.$toast.add({ severity: 'error', summary: 'Error', detail: `Datos personales o ruta seleccionada no existe`, life: 4000 });
                } else {
                    const validateClient = await this.httpService.postRequest('dashboard/validateClient', { ...cliente, route_id: ruta._id });
                    if (validateClient.error) {
                        this.$toast.add({ severity: 'error', summary: 'Error', detail: validateClient.message, life: 4000 });
                    } else if (!validateClient.error && !validateClient.data) {
                        this.$toast.add({ severity: 'info', summary: 'Info', detail: validateClient.message, life: 4000 });
                    } else {
                        // this.$toast.add({ severity: 'success', summary: 'Exitoso', detail: validateClient.message, life: 4000 });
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
                                        name: validateClient.data.name,
                                        prebook: validateClient.data.prebook,
                                        percentage: validateClient.data.percentage,
                                        nopay: validateClient.data.nopay,
                                        message: validateClient.data.message,
                                    },
                                    route_id: ruta._id,
                                    route: { ...ruta, is_prebook: this.is_prebook ? this.is_prebook : false },
                                    package: result[0],
                                    more_books: reservas?.length > 0 ? reservas : null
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
                                    name: validateClient.data.name,
                                    prebook: validateClient.data.prebook,
                                    percentage: validateClient.data.percentage,
                                    nopay: validateClient.data.nopay,
                                    message: validateClient.data.message,
                                },
                                route_id: ruta._id,
                                route: { ...ruta, is_prebook: this.is_prebook ? this.is_prebook : false },
                                more_books: reservas?.length > 0 ? reservas : null
                            }
                        }
                        if (data_to_send.client.nopay === true) {
                            this.$toast.add({ severity: 'info', summary: 'Info', detail: data_to_send.client.message, life: 4000 });
                        } else if (data_to_send.client.prebook === true && this.is_prebook === true) {
                            this.$toast.add({ severity: 'info', summary: 'Info', detail: 'Ya tienes una pre reserva', life: 4000 });
                            this.dialogReservar = false
                            this.dialogCantidadReservas = false

                        } else {
                            this.$store.dispatch('setRouteBuy', data_to_send);
                            this.$router.push('/proceso-pago');
                        }

                    }
                }
            } catch (error) {
                console.log("reservaUsuarioExistente ~ error:", error);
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
                    }
                }
            } catch (error) {
                console.log("crearReserva ~ error:", error);
            }
        },
        validarCampos(campos, ruta) {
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
        async validateClientFlieds(cliente) {
            try {
                this.loadingProgress = true
                const validateClient = await this.httpService.postRequest('dashboard/validateClient', { ...cliente, route_id: this.route._id });
                if (validateClient.error) {
                    this.loadingProgress = false
                    this.$toast.add({ severity: 'error', summary: 'Error', detail: validateClient.message, life: 4000 });
                } else if (!validateClient.error && !validateClient.data) {
                    this.loadingProgress = false
                    this.$toast.add({ severity: 'info', summary: 'Info', detail: validateClient.message, life: 4000 });
                } else {
                    // this.dialogReservar = false
                    let client = validateClient.data
                    if (client.prebook) {
                        this.no_show_btn = true
                    } else {
                        this.no_show_btn = false
                    }
                    this.dialogCantidadReservas = true
                    this.loadingProgress = false

                }
            } catch (error) {
                console.log("validateClientFlieds ~ error:", error)

            }
        },
        async reservarRuta(ruta, paquete, is_prebook) {
            try {
                if (is_prebook === true) {
                    this.is_prebook = true
                } else {
                    this.is_prebook = false
                }
                this.reserva = {}
                this.dialogReservar = true
                this.client_exist = null
            } catch (error) {
                console.log("reservarRuta ~ error:", error);
            }
        },
        seePackage(paquete) {
            try {
                this.showPaquete = true
                this.selectedPackage = paquete

            } catch (error) {
                console.log("seePackage ~ error:", error);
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
        cuposdisponibles(dispo, asistentes) {
            try {
                let result = dispo - asistentes?.length
                return Math.round(result);
            } catch (error) {
                console.log("cuposdisponibles ~ error:", error);
            }
        }

    }
}
</script>

<style></style>
