<template>
    <!-- <div class="mt-0" v-if="$store.state.route_to_buy !== null"> -->
    <div class="mt-0">
   
        <div class="mx-auto"
            :style="$vuetify.display.xs ? 'margin: 1vh !important; margin-top: 0px !important;' : 'margin: 6vh !important; margin-top: 0px !important;'">
            <div>
                <v-row no-gutters
                    :style="$vuetify.display.xs ? 'background-color: #EEE9D7;' : 'border-radius: 20px; background-color: #EEE9D7;'">
                    <v-col cols="12" xl="6" lg="6" md="6" sm="12" style="background-color: #EEE9D7;">
                        <div class="px-8 py-8 h-100"
                            :style="$vuetify.display.xs ? 'border-radius: 20px;  background: #203A33; color: white;' : 'border-bottom-left-radius: 20px; border-top-left-radius: 20px;background: #203A33; color: white;'">
                            <div class="d-flex justify-content-between" style=" float: right;">

                                <img src="../../public/images/logoblanco.png" alt="Image" height="100" class=""
                                    style="float: right; opacity: 0.7">
                            </div>
                            <div class="container px-5"
                                style="font-family: 'acumin', sans-serif;font-style: normal; font-weight: normal;">

                                <p class="mb-0"
                                    style="font-size: 3vh; font-family: 'acumin', sans-serif;font-style: normal; font-weight: bold;">
                                    {{ route?.title ? route.title : 'Sin título' }}</p>
                                <h1 class="mt-0 mb-0"
                                    style="font-family: 'acumin', sans-serif;font-style: normal; font-weight: bold;">{{
                                        paquete?.price ? 'COP $' + paquete.price.toLocaleString('es-CO') :
                                            'Sin precio' }}</h1>
                                <p class="mb-0" style="font-size: 3.2vh;">{{ route?.dates ? 'Fecha inicio: ' +
                                    route.dates[0] : 'Sin fecha' }}</p>
                                <p class="mb-0" style="font-size: 2.6vh;">{{ route?.dates ? 'Días de duración: ' +
                                    route.dates?.length : 'Sin días' }}</p>
                                <div>
                                    <div class="mt-4 d-flex justify-content-between"
                                        @click="showDetails = !showDetails">
                                        <p class="mb-0  font-bold" style="font-size: 3vh;">{{ paquete?.title ?
                                            paquete.title
                                            : 'Sin título' }}</p>
                                        <v-icon v-if="!showDetails">pi pi-angle-up</v-icon>
                                        <v-icon v-if="showDetails">pi pi-angle-down</v-icon>

                                    </div>
                                    <hr class="mt-1" style="background-color: white; color: white">
                                    <div v-if="!showDetails">
                                        <p class="ml-1 mr-1 mt-0 mb-3 text-left">
                                            {{ paquete?.description ? paquete.description : 'Sin description' }}

                                        </p>
                                        <div v-if="paquete?.includes?.length > 0" class="ml-1 mr-1 mb-3 mt-2">
                                            <p style="font-size: 3vh;" class="text-left  mt-2 mb-0">El paquete incluye:
                                            </p>
                                            <span v-for="(item, index) of paquete.includes" class="">{{ item ? (index +
                                                1)
                                                !==
                                                paquete.includes?.length ? item + ' - ' : item : '' }}</span>

                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <div class="mt-4 d-flex justify-content-between" @click="showUsers = !showUsers">
                                        <p class="mb-0  font-bold" style="font-size: 3vh;">Usuarios</p>
                                        <v-icon v-if="!showUsers">pi pi-angle-up</v-icon>
                                        <v-icon v-if="showUsers">pi pi-angle-down</v-icon>
                                    </div>
                                    <hr class="mt-1" style="background-color: white; color: white">
                                    <div v-if="!showUsers">
                                        <ul class="mt-3 ml-7">
                                            <li v-for="(user, index) in usuarios" :key="index" style="">{{ user.name ?
                                                user.name : user.first_name ? user.first_name + ' ' + user.last_name :
                                                    'Sin nombre' }} - {{ user.email }}</li>
                                        </ul>
                                    </div>
                                </div>
                                <div v-if="!route.is_prebook && !finish_prebook"
                                    class="mt-8 d-flex justify-content-between">
                                    <p class="mb-0  font-bold" style="font-size: 3vh;">Subtotal</p>
                                    <p class="mb-0  font-bold" style="font-size: 3vh;">{{ paquete?.price ? 'COP $' +
                                        paquete.price.toLocaleString('es-CO') : 'Sin precio' }}</p>
                                </div>
                                <div v-else-if="!route.is_prebook && finish_prebook"
                                    class="mt-8 d-flex justify-content-between">
                                    <p class="mb-0  font-bold" style="font-size: 3vh;">Abono de pre reserva</p>
                                    <p class="mb-0  font-bold" style="font-size: 3vh;">{{ price_discount ? 'COP $' +
                                        price_discount.toLocaleString('es-CO') : 'Sin precio' }}</p>
                                </div>
                                <div v-else class="mt-1 d-flex justify-content-between">
                                    <p class="mb-0  font-bold" style="font-size: 3vh;">Pre reserva</p>
                                    <p class="mb-0  font-bold" style="font-size: 3vh;">{{ 'COP $' +
                                        calculatePrebook().toLocaleString('es-CO') }}</p>
                                </div>
                                <hr class="mt-1 mb-0" style="background-color: white; color: white">
                                <div v-if="!route.is_prebook" class="mt-0 d-flex justify-content-between">
                                    <p class="mb-0  font-bold" style="font-size: 3vh;">Total</p>
                                    <p class="mb-0  font-bold" style="font-size: 3vh;">{{ total_price ? 'COP $' +
                                        total_price.toLocaleString('es-CO') : 'Sin precio' }}</p>
                                </div>
                                <div v-else class="mt-1 d-flex justify-content-between">
                                    <p class="mb-0  font-bold" style="font-size: 3vh;">Total</p>
                                    <p class="mb-0  font-bold" style="font-size: 3vh;">{{ total_price_prebook ? 'COP $'
                                        +
                                        total_price_prebook.toLocaleString('es-CO') : 'Sin precio' }}</p>
                                </div>
                            </div>
                        </div>
                    </v-col>
                    <v-col cols="12" xl="6" lg="6" md="6" sm="12"
                        :style="$vuetify.display.xs ? 'background-color: #EEE9D7; margin-top: 4%' : 'background-color: #EEE9D7; border-top-right-radius: 20px;'">
                        <div v-if="!typePayment" class="h-100 px-8 py-3"
                            style="font-family: 'acumin', sans-serif;font-style: normal; font-weight: normal; color: #231F20"
                            :style="$vuetify.display.xs ? 'background-color: white; border-top-right-radius: 20px; border-top-left-radius: 20px;' : 'background-color: white; border-top-right-radius: 20px; border-bottom-right-radius: 20px;'">
                            <p class="mb-0 font-bold mt-5"
                                style="color: #231F20;font-size: 3.5vh; text-align: center; ">
                                Selecciona un método de pago</p>
                            <div class="mt-10"
                                :style="$vuetify.display.xs ? 'justify-content: center; text-align: center' : 'display: flex; justify-content: space-around; margin-top: 0vh;'">

                                <Button label="Pagar con PSE" @click="typePayment = 'pse'"
                                    :class="$vuetify.display.xs ? 'mb-3' : 'mt-2 '"
                                    style="color: white; background-color: #BF5E40; border: 1px solid #BF5E40;" />

                                <Button label="Pagar con Sistecrédito" @click="typePayment = 'sistecredito'"
                                    :class="$vuetify.display.xs ? '' : 'mt-2 '"
                                    style="color: white; background-color: #BF5E40; border: 1px solid #BF5E40;" />
                            </div>


                        </div>


                        <div v-if="!declinedPay && !errorPay && !approvedPay && typePayment === 'pse'"
                            class="h-100 px-8 py-3"
                            style="font-family: 'acumin', sans-serif;font-style: normal; font-weight: normal; color: #231F20"
                            :style="$vuetify.display.xs ? 'background-color: white; border-top-right-radius: 20px; border-top-left-radius: 20px;' : 'background-color: white; border-top-right-radius: 20px; border-bottom-right-radius: 20px;'">
                            <div class="container px-5 py-0"
                                style="font-family: 'acumin', sans-serif;font-style: normal; font-weight: normal;">
                                <p v-if="!route.is_prebook" class="mb-0 font-bold"
                                    style="color: #231F20;font-size: 3.5vh; ">
                                    Pagar con PSE
                                    <Button @click="typePayment = null" size="small" icon="pi pi-chevron-left"
                                        severity="danger" rounded aria-label="Cancel" style="float: right;" />

                                </p>
                                <p v-else class="mb-0 font-bold" style="color: #231F20;font-size: 3.5vh; ">Ingresa tus
                                    datos
                                </p>

                            </div>
                            <div class="px-5 p-fluid mt-5">
                                <div class="field mb-1">
                                    <label for="name" class="">Nombre Completo</label>
                                    <InputText ref="name" id="name" v-model="dataPay.name" :required="true" autofocus
                                        placeholder="" />
                                </div>
                                <div class="field mb-1">
                                    <label for="email" class="">Correo</label>
                                    <InputText ref="email" id="email" v-model="dataPay.email" :required="true" autofocus
                                        placeholder="" />
                                </div>
                                <div class="field mb-1">
                                    <label for="phone" class="">Celular</label>
                                    <InputText ref="phone" id="phone" v-model="dataPay.phone" :required="true" autofocus
                                        placeholder="" />
                                </div>
                                <v-row>
                                    <v-col cols="6">
                                        <div class="field mb-1">
                                            <label for="typeDoc" class="">Tipo Doc</label>

                                            <Dropdown v-model="dataPay.type_doc" :required="true" autofocus
                                                :options="['CC', 'NIT']" placeholder="Seleccione un tipo doc" />
                                        </div>
                                    </v-col>
                                    <v-col cols="6">
                                        <div class="field mb-1">
                                            <label for="document" class="">Documento</label>
                                            <InputText ref="document" id="document" v-model="dataPay.document"
                                                :required="true" autofocus placeholder="" />
                                        </div>
                                    </v-col>
                                </v-row>
                                <v-row class="mt-0">
                                    <v-col cols="6">
                                        <div class="field mb-1">
                                            <label for="typePerson" class="">Tipo Persona</label>
                                            <Dropdown ref="typePerson" v-model="dataPay.type_person" :required="true"
                                                :options="[{ label: 'Natural', code: 0 }, { label: 'Jurídica', code: 1 }]"
                                                optionLabel="label" placeholder="" />
                                            <!-- <InputText ref="typePerson" id="typePerson" v-model="dataPay.type_person"
                                                :required="true" autofocus placeholder="Natural" /> -->
                                        </div>
                                    </v-col>
                                    <v-col cols="6">
                                        <div class="field mb-1">
                                            <label for="inst" class="">Institución Financiera</label>
                                            <!-- <InputText ref="inst" id="inst" v-model="dataPay.bank" :required="true"
                                                autofocus placeholder="Bancolombia" /> -->
                                            <Dropdown ref="inst" v-model="dataPay.bank" :required="true"
                                                :options="financial_institutions"
                                                optionLabel="financial_institution_name" placeholder="" />
                                        </div>
                                    </v-col>
                                </v-row>
                                <div :class="$vuetify.display.xs ? '' : 'mx-auto mt-7 d-flex justify-center'" >
                                    <Checkbox v-model="checkbox" :binary="true" class="mr-2 mt-3" />
                                    <p>Acepto haber leído los <a
                                            href="https://wompi.com/assets/downloadble/reglamento-Usuarios-Colombia.pdf"
                                            target="_blank" style="color: blue">términos y condiciones y la política de
                                            privacidad</a> para hacer esta compra.</p>
                                    <Checkbox v-model="checkbox2" :binary="true" class="mr-2 mt-3" />
                                    <p>Acepto las <a href="#" @click.prevent="showPdfImg" style="color: blue">políticas
                                            de
                                            tratamiento de imagen</a> y <a href="#" @click.prevent="showPdf"
                                            style="color: blue"> exoneración de responsabilidad </a>
                                    </p>
                                </div>
                                <div v-if="checkbox && checkbox2 && !loading"
                                    class="mx-auto mt-7 d-flex justify-center">

                                    <Button label="Pagar" class="m-1" @click="validarCampos(reserva, route)"
                                        style="color: white; background-color: #BF5E40 ; border: 1px solid #BF5E40" />
                                    <Button class="m-1" label="Regresar" @click="$router.go(-1)"
                                        style="color: #203A33; background-color: white ; border: 1px solid #203A33" />
                                </div>
                                <div v-if="loading === true">
                                    <v-progress-linear indeterminate color="#203a33" height="15" striped class="mt-2">

                                    </v-progress-linear>
                                </div>
                            </div>
                        </div>
                        <div v-if="!declinedPay && !errorPay && !approvedPay && typePayment === 'sistecredito'"
                            class="h-100 px-8 py-3"
                            style="font-family: 'acumin', sans-serif;font-style: normal; font-weight: normal; color: #231F20"
                            :style="$vuetify.display.xs ? 'background-color: white; border-top-right-radius: 20px; border-top-left-radius: 20px;' : 'background-color: white; border-top-right-radius: 20px; border-bottom-right-radius: 20px;'">
                            <div class="container px-5 py-0"
                                style="font-family: 'acumin', sans-serif;font-style: normal; font-weight: normal;">
                                <p v-if="!route.is_prebook" class="mb-0 font-bold"
                                    style="color: #231F20;font-size: 3.5vh; ">

                                    Pagar con Sistecrédito
                                    <Button @click="typePayment = null" size="small" icon="pi pi-chevron-left"
                                        severity="danger" rounded aria-label="Cancel" style="float: right;" />

                                </p>

                                <p v-else class="mb-0 font-bold" style="color: #231F20;font-size: 3.5vh; ">Ingresa tus
                                    datos


                                </p>

                            </div>
                            <div class="px-5 p-fluid mt-5">
                                <v-row>
                                    <v-col cols="6">
                                        <div class="field mb-1">
                                            <label for="name" class="">Nombre</label>
                                            <InputText ref="name" id="name" v-model="dataSis.name" :required="true"
                                                autofocus placeholder="" />
                                        </div>
                                    </v-col>
                                    <v-col cols="6">
                                        <div class="field mb-1">
                                            <label for="name" class="">Apellido</label>
                                            <InputText ref="name" id="name" v-model="dataSis.lastName" :required="true"
                                                autofocus placeholder="" />
                                        </div>
                                    </v-col>
                                </v-row>


                                <div class="field mb-1">
                                    <label for="email" class="">Correo</label>
                                    <InputText ref="email" id="email" v-model="dataSis.email" :required="true" autofocus
                                        placeholder="" />
                                </div>
                                <div class="field mb-1">
                                    <label for="phone" class="">Celular</label>
                                    <InputText ref="phone" id="phone" v-model="dataSis.phone" :required="true" autofocus
                                        placeholder="" />
                                </div>
                                <v-row>
                                    <v-col cols="6">
                                        <div class="field mb-1">
                                            <label for="typeDoc" class="">Tipo Doc</label>

                                            <Dropdown v-model="dataSis.docType" :required="true" autofocus
                                                :options="['CC', 'NIT']" placeholder="Seleccione un tipo doc" />
                                        </div>
                                    </v-col>
                                    <v-col cols="6">
                                        <div class="field mb-1">
                                            <label for="document" class="">Documento</label>
                                            <InputText ref="document" id="document" v-model="dataSis.document"
                                                :required="true" autofocus placeholder="" />
                                        </div>
                                    </v-col>
                                </v-row>
                                <v-row class="mt-0">
                                    <v-col cols="6">
                                        <div class="field mb-1">
                                            <label for="city" class="">Cuidad</label>
                                            <InputText ref="city" id="city" v-model="dataSis.city" :required="true"
                                                autofocus placeholder="" />
                                        </div>
                                    </v-col>
                                    <v-col cols="6">
                                        <div class="field mb-1">
                                            <label for="address" class="">Dirección</label>
                                            <InputText ref="address" id="address" v-model="dataSis.address"
                                                :required="true" autofocus placeholder="" />
                                        </div>
                                    </v-col>
                                </v-row>
                                <div :class="$vuetify.display.xs ? '' : 'mx-auto mt-7 d-flex justify-center'">
                                    <Checkbox v-model="checkbox" :binary="true" class="mr-2 mt-3" />
                                    <p>Acepto haber leído los <a
                                            href="https://wompi.com/assets/downloadble/reglamento-Usuarios-Colombia.pdf"
                                            target="_blank" style="color: blue">términos y condiciones y la política de
                                            privacidad</a> para hacer esta compra.</p>
                                    <Checkbox v-model="checkbox2" :binary="true" class="mr-2 mt-3" />
                                    <p>Acepto las <a href="#" @click.prevent="showPdfImg" style="color: blue">políticas
                                            de
                                            tratamiento de imagen</a> y <a href="#" @click.prevent="showPdf"
                                            style="color: blue"> exoneración de responsabilidad </a>
                                    </p>
                                </div>
                                <div v-if="checkbox && checkbox2 && !loading"
                                    class="mx-auto mt-7 d-flex justify-center">

                                    <Button label="Pagar" class="m-1" @click="createPaymentSis"
                                        style="color: white; background-color: #BF5E40 ; border: 1px solid #BF5E40" />
                                    <Button class="m-1" label="Regresar" @click="$router.go(-1)"
                                        style="color: #203A33; background-color: white ; border: 1px solid #203A33" />
                                </div>
                                <div v-if="loading === true">
                                    <v-progress-linear indeterminate color="#203a33" height="15" striped class="mt-2">

                                    </v-progress-linear>
                                </div>
                            </div>
                        </div>
                        <div v-if="declinedPay" class="h-100 px-8 py-3"
                            style="font-family: 'acumin', sans-serif;font-style: normal; font-weight: normal; color: #231F20"
                            :style="$vuetify.display.xs ? 'background-color: white; border-top-right-radius: 20px; border-top-left-radius: 20px;' : 'background-color: white; border-top-right-radius: 20px; border-bottom-right-radius: 20px;'">
                            <div class="container px-5 py-0"
                                style="font-family: 'acumin', sans-serif;font-style: normal; font-weight: normal;">
                                <p v-if="!route.is_prebook" class="mb-0 font-bold"
                                    style="color: #231F20;font-size: 3.5vh; margin-top: 30vh; ">
                                    Pago rechazado, inténtelo de nuevo con otra institución financiera.</p>
                            </div>
                            <div class="mx-auto mt-7 d-flex justify-center">

                                <Button label="Intentar de nuevo" class="m-1" @click="tryPay()"
                                    style="color: white; background-color: #BF5E40 ; border: 1px solid #BF5E40" />

                            </div>
                        </div>
                        <div v-if="errorPay" class="h-100 px-8 py-3"
                            style="font-family: 'acumin', sans-serif;font-style: normal; font-weight: normal; color: #231F20"
                            :style="$vuetify.display.xs ? 'background-color: white; border-top-right-radius: 20px; border-top-left-radius: 20px;' : 'background-color: white; border-top-right-radius: 20px; border-bottom-right-radius: 20px;'">
                            <div class="container px-5 py-0"
                                style="font-family: 'acumin', sans-serif;font-style: normal; font-weight: normal;">
                                <p v-if="!route.is_prebook" class="mb-0 font-bold"
                                    style="color: #231F20;font-size: 3.5vh; margin-top: 30vh; ">
                                    Error en el pago, inténtelo de nuevo con otra institución financiera.</p>
                            </div>
                            <div class="mx-auto mt-7 d-flex justify-center">

                                <Button label="Intentar de nuevo" class="m-1" @click="tryPay()"
                                    style="color: white; background-color: #BF5E40 ; border: 1px solid #BF5E40" />

                            </div>
                        </div>
                        <div v-if="approvedPay" class="h-100 px-8 py-3"
                            style="font-family: 'acumin', sans-serif;font-style: normal; font-weight: normal; color: #231F20"
                            :style="$vuetify.display.xs ? 'background-color: white; border-top-right-radius: 20px; border-top-left-radius: 20px;' : 'background-color: white; border-top-right-radius: 20px; border-bottom-right-radius: 20px;'">
                            <div class="container px-5 py-0"
                                style="font-family: 'acumin', sans-serif;font-style: normal; font-weight: normal;">
                                <p v-if="!route.is_prebook" class="mb-0 font-bold"
                                    style="color: #231F20;font-size: 3.5vh; margin-top: 30vh; ">
                                    Pago completado con éxito!
                                    Bienvenido a coleccionar kilómetros con Espíritu de Montaña!</p>
                            </div>
                            <div class="mx-auto mt-7 d-flex justify-center">
                                <Button label="Finalizar" class="m-1" @click="this.$router.push('/')"
                                    style="color: white; background-color: #BF5E40 ; border: 1px solid #BF5E40" />

                            </div>
                        </div>
                    </v-col>
                </v-row>
            </div>

            <Dialog v-model:visible="dialog_declined" modal header="Transacción rechazada"
                :style="$vuetify.display.xs ? { width: '100%' } : { width: '70%' }">
                <div class="container">
                    <v-row no-gutters class="mt-3">
                        <v-col cols="12" md="12" lg="6" xl="6" class="" style=" padding: 10px;">
                            <div class="card-methods" @click="this.$router.push('/')">
                                <div class="card-icon">
                                    <i class="fa-regular fa-credit-card  fa-xl" style="color:  rgb(255 255 255)"></i>
                                </div>
                                <div class="ml-3">
                                    <p class="mb-0 mt-1">{{ 'Cancelar pago' }}</p>
                                </div>
                                <div>
                                    <p></p>
                                </div>


                            </div>
                        </v-col>
                        <v-col cols="12" md="12" lg="6" xl="6" class="" style=" padding: 10px;">
                            <div class="card-methods" @click="tryAgain()">
                                <div class="card-icon">
                                    <i class="fa-solid fa-cart-shopping fa-xl" style="color:  rgb(255 255 255)"></i>
                                </div>
                                <div class="ml-3">
                                    <p class="mb-0 mt-1">{{ 'Probar otro método de pago' }}</p>
                                </div>
                                <div>
                                    <p></p>
                                </div>
                            </div>
                        </v-col>
                    </v-row>
                </div>
            </Dialog>


        </div>
    </div>
</template>

<script>
import moment from 'moment'
import axios from "axios";
import httpServices from "../services/httpServices";

export default {
    name: "Prices",
    components: {},
    data() {
        return {
            route: {},
            paquete: {},
            usuarios: [],
            showUsers: false,
            showDetails: false,
            dataPay: {},
            httpService: new httpServices(),
            step: 1, //////////////1
            total_price: null,
            total_price_prebook: null,
            moment: moment,
            exist_card: false,
            exist_nequi: false,
            // route: this.$store.state.route_to_buy,
            payWith: null, ///////null
            card_info: {},
            nequi_info: {},
            checkbox: null,
            checkbox2: null,
            pdfExo: '',
            link_pdf: null,
            pre_token: null,
            currentCardBackground: Math.floor(Math.random() * 25 + 1), // just for fun :D
            cardName: "",
            cardNumber: "",
            cardMonth: "",
            cardYear: "",
            cardCvv: "",
            minCardYear: new Date().getFullYear(),
            amexCardMask: "###############",
            otherCardMask: "################",
            cardNumberTemp: "",
            isCardFlipped: false,
            focusElementStyle: null,
            isInputFocused: false,
            progressLinear: false,
            incrementValue: 1,
            incrementLinear: false,
            alertCard: false,
            messageCard: null,
            // data_company: this.$store.state.data_company,
            // base_url: process.env.VUE_APP_API_PAYMENT,
            token: null,
            id_fuente: null,
            pay_success: false, ////////false
            interval: null,
            // credit_card: this.$store.state.creditsCard,
            dialog_my_cards: false,
            pay_card_existing: false,
            payment_source_company: null,

            //NEQUI 
            token_nequi: null,
            nequiLinear: false,
            // old_nequi: this.$store.state.paymentNequi,
            dialog_my_nequis: false,
            payment_source_nequi: null,
            pay_nequi_existing: false,

            //Factura
            data_factura: null,

            //dialog_declined
            dialog_declined: false,
            current_client: null,
            finish_prebook: null,
            price_discount: null,
            payment_methods: null,
            financial_institutions: [],
            loading: false,
            errorPay: false,
            declinedPay: false,
            approvedPay: false,
            invoice: null,
            typePayment: null,
            dataSis: {}

        };
    },
    async created() {
        try {
            // if (this.$store.state.route_to_buy === null) {
            //     this.$router.push('/')
            // } else {
            //     this.setData(this.$store.state.route_to_buy)
            //     await this.getTokenAcceptance()
            // }
        } catch (error) {
            console.log("payment created ~ error:", error);
        }
    },
    mounted() {
        try {
            // this.cardNumberTemp = this.otherCardMask;
            // this.setCreditCard(this.$store.state.creditsCard)
            // this.setNumberNequi(this.$store.state.paymentNequi)
        } catch (error) {
            console.log("Payment.vue:448 ~ mounted ~ error:", error)
        }
    },
    computed: {
        getCardType() {
            let number = this.cardNumber;
            let re = new RegExp("^4");
            if (number.match(re) != null) return "visa";
            re = new RegExp("^(34|37)");
            if (number.match(re) != null) return "amex";
            re = new RegExp("^5[1-5]");
            if (number.match(re) != null) return "mastercard";
            re = new RegExp("^6011");
            if (number.match(re) != null) return "discover";
            re = new RegExp('^9792')
            if (number.match(re) != null) return 'troy'
            return "visa"; // default type
        },
        generateCardNumberMask() {
            return this.getCardType === "amex" ? this.amexCardMask : this.otherCardMask;
        },
        minCardMonth() {
            if (this.cardYear === this.minCardYear) return new Date().getMonth() + 1;
            return 1;
        }
    },
    watch: {
        cardYear() {
            if (this.cardMonth < this.minCardMonth) {
                this.cardMonth = "";
            }
        }
    },

    methods: {
        showPdfImg() {
            try {
                const pdfPath = 'uso-imagen.pdf'; // Reemplaza 'tu_archivo.pdf' con la ruta real
                let pdfUrl = new URL(`../assets/${pdfPath}`, import.meta.url);
                fetch(pdfUrl)
                    .then(response => response.blob())
                    .then(blob => {
                        let pdfFile = URL.createObjectURL(blob);
                        window.open(pdfFile, '_blank');
                    });
                window.open(pdfFile, '_blank');
            } catch (error) {
                console.log("showPdfImg error", error)
            }
        },
        showPdf() {
            try {
                const pdfPath = 'exoneracion-responsabilidad.pdf'; // Reemplaza 'tu_archivo.pdf' con la ruta real
                let pdfUrl = new URL(`../assets/${pdfPath}`, import.meta.url);
                fetch(pdfUrl)
                    .then(response => response.blob())
                    .then(blob => {
                        let pdfFile = URL.createObjectURL(blob);
                        window.open(pdfFile, '_blank');
                    });
                window.open(pdfFile, '_blank');
            } catch (error) {
                console.log("showPdf error", error)
            }
        },
        async invoicePaid() {
            try {
                const invoice_paid = await this.httpService.postRequest('clients/updateInvoice', this.invoice);
                create_reserva = await this.httpService.postRequest('clients/bookRoute', this.$store.state.route_to_buy);
            } catch (error) {
                console.log(" invoicePaid ~ error:", error);
            }
        },
        async tryPay() {
            try {
                this.dataPay = {}
                this.pre_token = null
                this.loading = false
                this.errorPay = false
                this.declinedPay = false
                this.checkbox = null
                this.checkbox2 = null
                this.setData(this.$store.state.route_to_buy)
                await this.getTokenAcceptance()
            } catch (error) {
                console.log("tryPay ~ error:", error);
            }
        },
        validateFieldsPSE(objeto) {
            try {
                const fields = ['name', 'email', 'phone', 'type_doc', 'document', 'type_person', 'bank']
                for (let campo of fields) {
                    if (!(campo in objeto) || objeto[campo] === null || objeto[campo] === undefined) {
                        return false;
                    }
                }
                return true;
            } catch (error) {
                console.log("validateFieldsPSE ~ error:", error)
            }
        },
        async getTokenAcceptance() {
            try {
                const get_token = await this.httpService.getRequestQuery('payment/token_prefirmado', { test: false });
                if (get_token.error || !get_token.data) {
                    this.$toast.add({ severity: 'error', summary: 'Error', detail: get_token.message, life: 4000 });
                } else {
                    const { token_acceptance, payment_methods } = get_token.data
                    this.pre_token = token_acceptance
                    this.getFinancialInstitutions(token_acceptance)
                    this.payment_methods = payment_methods
                }
            } catch (error) {
                console.log("getTokenAcceptance ~ error:", error)
            }
        },
        async getFinancialInstitutions(token_acceptance) {
            try {
                const get_financial_institutions = await this.httpService.getRequestQuery('payment/financial_institutions', { test: false, token_acceptance: token_acceptance });
                if (get_financial_institutions.error || !get_financial_institutions.data) {
                    this.$toast.add({ severity: 'error', summary: 'Error', detail: get_financial_institutions.message, life: 4000 });
                } else {
                    this.financial_institutions = get_financial_institutions.data
                }
            } catch (error) {
                console.log("getFinancialInstitutions ~ error:", error);
            }
        },
        async createInvoice(client, route, more_books) {
            try {
                const create_invoice = await this.httpService.postRequest('clients/createInvoice', { client, route, more_books });
                if (!create_invoice.error) {
                    this.invoice = create_invoice.data
                }
            } catch (error) {
                console.log("🚀 ~ file: Payment.vue:350 ~ createInvoice ~ error:", error)
            }
        },
        generarReferenciaPago() {
            let caracteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
            let referencia = '';
            for (let i = 0; i < 12; i++) {
                let indice = Math.floor(Math.random() * caracteres.length);
                referencia += caracteres.charAt(indice);
            }
            return referencia;
        },
        async createPaymentSis() {
            try {
                this.loading = true
                const create_invoice = await this.httpService.postRequest('sistecredito/createpay', this.dataSis);
                if (create_invoice.error) {
                    this.loading = false
                } else {
                    this.loading = false
                    window.open(create_invoice.paymentRedirectUrl, '_blank');

                }
            } catch (error) {
                console.log("🚀 ~ createPaymentSis ~ error:", error)

            }
        },
        async validarCampos() {
            try {
                // if (this.route.is_prebook) {
                //     this.createPreBook()
                //     let mesagge = `Hola Espirítu de Montaña, Espero estén teniendo un excelente día. Quería informarles que he realizado una pre reserva para una ruta con Espíritu de Montaña. Detalles de la reserva: Cliente: ${this.current_client.name}, Email: ${this.current_client.email}, Número de documento: ${this.current_client.document}, Ruta: ${this.route.title}`
                //     let msg = 'Hola, soy ' + this.current_client.name + '! Acabo de realizar una pre reserva para la ruta ' + this.route.title + '. Este es mi correo "' + this.current_client.email + '" y documento "' + this.current_client.document + '"'
                //     let wp = 'https://api.whatsapp.com/send?phone=573054499987&text=' + mesagge
                //     window.open(
                //         wp,
                //         '_blank'
                //     );
                // } else {
                let validate = this.validateFieldsPSE(this.dataPay)
                if (!validate) {
                    this.$toast.add({ severity: 'info', summary: 'Info', detail: 'Completa los campos para continuar', life: 4000 });
                } else {
                    let ref = this.generarReferenciaPago()
                    let data_fields_pse = this.dataPay
                    let price_prebook
                    if (this.route.is_prebook) {
                        price_prebook = this.calculatePrebook()
                    }
                    let cantidadEnCentavos = this.route.is_prebook ? price_prebook * 100 : this.paquete.price * 100;
                    let data_pse = {
                        "client_id": this.current_client._id,
                        "document": this.current_client.document,
                        "test": false,
                        "customer_email": this.current_client.email,
                        "referencia": ref,
                        "amount_in_cents": cantidadEnCentavos,
                        "reference": ref,
                        "currency": "COP",
                        "payment_method": {
                            "type": "PSE",
                            "user_type": data_fields_pse.type_person.code, // Tipo de persona, natural (0) o jurídica (1)
                            "user_legal_id_type": data_fields_pse.type_doc, // Tipo de documento, CC o NIT
                            "user_legal_id": data_fields_pse.document, // Número de documento
                            "financial_institution_code": data_fields_pse.bank.financial_institution_code, // Código (`code`) de la institución financiera
                            "payment_description": `Pago de ruta, ref: ${ref}` // Descripción de lo que está pagando. Máximo 64 caracteres
                        },
                        "acceptance_token": this.pre_token,
                        "customer_data": {
                            "phone_number": data_fields_pse.phone,
                            "full_name": data_fields_pse.name
                        }
                    }
                    const generate_link = await this.httpService.postRequest('payment/pay', data_pse)
                    if (generate_link.data.data) {
                        this.loading = true
                        let id = generate_link.data.data.id
                        let document = data_fields_pse.document
                        let attempts = 0;
                        let maxAttempts = 5;
                        while (attempts < maxAttempts) {
                            let longpolling = await this.getLinkPay({ client_document: document, id: id, test: false });
                            if (!longpolling.error) {
                                const { payment_method } = longpolling.data;
                                if (payment_method.extra && payment_method.extra.async_payment_url) {
                                    window.open(payment_method.extra.async_payment_url, '_blank');
                                    this.longpolling({ client_document: document, id: id, test: false });
                                    this.loading = false;
                                    break;
                                } else {
                                    attempts++;
                                    await new Promise(resolve => setTimeout(resolve, 2000)); // Esperar 2 segundos
                                }
                            } else {
                                console.error("Error al obtener el enlace de pago:", longpolling);
                                this.loading = false
                                this.$toast.add({ severity: 'Error', summary: 'Error', detail: 'Error al obtener el enlace de pago', life: 4000 });
                            }
                        }
                        if (attempts >= maxAttempts) {
                            this.loading = false
                            this.$toast.add({ severity: 'Error', summary: 'Error', detail: 'Error al obtener el enlace de pago', life: 4000 });
                            // Aquí puedes manejar el caso en que se agoten los intentos, por ejemplo, mostrar un mensaje al usuario
                        }
                    }

                    // const create_reserva = await this.httpService.postRequest('clients/bookRoute', this.$store.state.route_to_buy);
                    // console.log("validarCampos ~ create_reserva:", create_reserva)
                    // }
                }
            } catch (error) {
                console.log("🚀 ~ file: Payment.vue:318 ~ validarCampos ~ error:", error)
            }

        },
        async getLinkPay(data) {
            try {
                const longpolling = await this.httpService.postRequest('payment/longpolling', data)
                if (!longpolling.error) {
                    if (longpolling.data.status === 'ERROR') {
                        this.errorPay = true
                        if (longpolling.data.status_message) {
                            this.$toast.add({ severity: 'Error', summary: 'Error', detail: longpolling.data.status_message, life: 4000 });
                        }
                    } else if (longpolling.data.status === 'DECLINED') {
                        this.declinedPay = true
                        if (longpolling.data.status_message) {
                            this.$toast.add({ severity: 'Error', summary: 'Error', detail: longpolling.data.status_message, life: 4000 });
                        }
                    } else {
                        return longpolling
                    }

                } else {
                    return longpolling
                }
            } catch (error) {
                console.log("🚀 ~ getLinkPay ~ error:", error);
            }
        },
        // async longpolling(data) {
        //     try {
        //         const longpolling = await this.httpService.postRequest('payment/longpolling', data)
        //         if (!longpolling.error) {
        //             if(longpolling.data.status === 'ERROR'){
        //                 this.errorPay = true
        //             }else if(longpolling.data.status === 'DECLINED'){
        //                 this.declinedPay = true
        //             }else{
        //                 return longpolling
        //             }
        //         }else{
        //             this.$toast.add({ severity: 'Error', summary: 'Error', detail: 'Error al obtener el status de pago', life: 4000 });
        //         }
        //     } catch (error) {
        //         console.log("🚀 ~ longpolling ~ error:", error);
        //     }
        // },
        async longpolling(data) {
            try {
                const longpolling = await this.httpService.postRequest('payment/longpolling', data);
                if (!longpolling.error) {
                    if (longpolling.data.status === 'ERROR') {
                        this.errorPay = true;
                    } else if (longpolling.data.status === 'DECLINED') {
                        this.declinedPay = true;
                    } else if (longpolling.data.status === 'PENDING') {
                        await this.delay(3000);
                        await this.longpolling(data);
                    } else if (longpolling.data.status === 'APPROVED') {
                        this.approvedPay = true
                        this.invoicePaid()
                    }
                } else {
                    this.$toast.add({ severity: 'error', summary: 'Error', detail: 'Error al obtener el estado de pago', life: 4000 });
                }
            } catch (error) {
                console.log("🚀 ~ longpolling ~ error:", error);
            }
        },

        // Función de espera (delay) para esperar un cierto tiempo antes de volver a realizar la solicitud
        async delay(ms) {
            return new Promise(resolve => setTimeout(resolve, ms));
        },
        async createPreBook() {
            try {
                const create_prereserva = await this.httpService.postRequest('clients/prebookRoute', this.$store.state.route_to_buy);
            } catch (error) {
                console.log("createPreBook ~ error:", error)
            }
        },
        calculatePrebook() {
            try {
                let price = this.paquete.price
                let percentage_prebook = this.route.percentage_prebook
                let multi = price * percentage_prebook
                let new_price = multi / 100
                return new_price
            } catch (error) {
                console.log("calculatePrebook error", error);
            }
        },
        async priceTotalPreebook() {
            try {
                let number_books
                let price
                if (this.usuarios?.length > 1) {
                    number_books = this.usuarios.length
                } else {
                    number_books = 1
                }
                if (this.paquete?.price) {
                    price = this.paquete.price
                } else {
                    price = this.route.price
                }
                let percentage_prebook = this.route.percentage_prebook
                let multi = price * percentage_prebook
                let new_price = multi / 100
                let result = (new_price * number_books)
                this.total_price_prebook = result

            } catch (error) {
                console.log("priceTotal ~ error:", error)
            }
        },
        setData(ruta) {
            try {
                let { client, package: paquete, more_books, route } = ruta
                this.createInvoice(client, route, more_books?.length > 0 ? more_books : null)

                if (more_books?.length > 0) {
                    more_books.push(client)
                }
                this.usuarios = more_books?.length > 0 ? more_books : [client]
                this.route = route
                this.paquete = paquete
                this.dataPay.name = client.name
                this.dataPay.email = client.email
                this.dataPay.document = client.document
                this.current_client = client
                if (this.route.is_prebook) {
                    this.priceTotalPreebook()
                } else if (client.prebook === true && client.percentage) {
                    this.price_total_after_book()
                } else {
                    this.priceTotal()
                }
            } catch (error) {
                console.log("🚀 ~ file: Payment.vue:1087 ~ error:", error);
            }
        },
        async price_total_after_book() {
            try {
                let number_books
                let price
                if (this.usuarios?.length > 1) {
                    number_books = this.usuarios.length
                } else {
                    number_books = 1
                }
                if (this.paquete?.price) {
                    price = this.paquete.price
                } else {
                    price = this.route.price
                }
                let percentage_prebook = this.route.percentage_prebook
                let multi = price * percentage_prebook
                let new_price = multi / 100
                let descuento = (new_price * number_books)
                let all_price = (price * number_books)
                let result = all_price - descuento
                this.total_price = result
                this.finish_prebook = true
                this.price_discount = descuento

            } catch (error) {
                console.log("price_total_after_book ~ error:", error);
            }
        },
        async priceTotal() {
            try {
                let number_books
                let price
                if (this.usuarios?.length > 1) {
                    number_books = this.usuarios.length
                } else {
                    number_books = 1
                }
                if (this.paquete?.price) {
                    price = this.paquete.price
                } else {
                    price = this.route.price
                }
                let result = price * number_books
                this.total_price = result

            } catch (error) {
                console.log("priceTotal ~ error:", error)
            }
        },
        async createReserva() {
            try {
                const create_reserva = await this.httpService.postRequest('clients/bookRoute', this.route);
                if (create_reserva.error) {

                } else if (!create_reserva.error && !create_reserva.data) {

                } else {

                }
            } catch (error) {
                console.log("createReserva ~ error:", error)
            }
        },
        async createNewNequi() {
            try {
                this.dialog_my_nequis = false
                const token_prefirmado = await axios.get('token_prefirmado?test=true', { baseURL: this.base_url });
                let data = token_prefirmado.data
                let token = data.data.token
                this.pre_token = token.acceptance_token
                this.link_pdf = token.permalink
                this.step = 2
                this.payWith = 'nequi'
                this.nequi_info = {}
            } catch (error) {
                console.log("createNewNequi ~ error:", error);
            }
        },
        selectNequi(nequi, index) {
            try {
                if (nequi !== null && index !== null) {
                    this.dialog_my_nequis = false
                    this.id_fuente = nequi.fuente_id
                    this.step = 3
                    this.payWith = 'nequi'
                }
            } catch (error) {
                console.log("selectNequi error:", error)
            }
        },
        async payPlanNequi() {
            try {
                if (this.id_fuente !== null) {
                    this.incrementLinear = true
                    this.incremetLinear();
                    let price_normal = this.total_price
                    let price = price_normal + '00'
                    let amount = parseInt(price)
                    let email = this.route.client.email
                    let reference = moment().format()
                    let pay = {
                        "amount_in_cents": amount,
                        "currency": "COP",
                        "client_document": this.route.client.document,
                        "reference": email + reference,
                        "customer_email": email,
                        "payment_source_id": this.id_fuente.toString(),
                        "test": true,
                        "route": this.route.route
                    }
                    const create_pay = await this.httpService.postRequest('payment/rec_pay', pay)
                    if (create_pay.error) {
                        this.incrementLinear = false
                        clearInterval(this.interval)
                        this.incrementValue = 0
                    } else if (!create_pay.data) {
                        this.incrementLinear = false
                        clearInterval(this.interval)
                        this.incrementValue = 0
                    } else {
                        const data = create_pay.data
                        let id_pay = data.id
                        if (data.status === 'PENDING') {
                            await this.payStatus(id_pay);
                        } else if (data.status === 'DECLINED') {
                            this.incrementLinear = false
                        } else {

                        }
                    }
                }
            } catch (error) {
                console.log("payPlanNequi ~ error:", error);
            }
        },
        validateFieldsNequi(nequi_info) {
            try {
                if (this.checkbox === true && this.checkbox2 === true) {
                    let errors = []
                    if (!nequi_info.name || nequi_info.name === '') {
                        errors.push('nombre titular');
                    }
                    if (!nequi_info.phone_number || nequi_info.phone_number?.length < 10 || nequi_info.phone_number === '') {
                        errors.push('número');
                    }
                    if (errors.length > 0) {
                        this.nequiLinear = false
                        clearInterval(this.interval)
                        this.incrementValue = 0
                        let string = ""
                        errors.forEach(error => {
                            string = string + `${error}, `
                        })
                        let message = 'Completa correctamente los campos ' + string
                        let messagetoshow = message.substring(0, message.length - 2);
                        this.$toast.add({ severity: 'error', summary: 'Error', detail: messagetoshow, life: 6000 });
                    } else {
                        this.nequiLinear = true
                        this.incremetLinear();
                        this.registerNequi(nequi_info)
                    }
                } else {
                    this.$toast.add({ severity: 'error', summary: 'Error', detail: 'Acepta los términos y condiciones', life: 5000 });
                }
            } catch (error) {
                console.log("validateFields ~ error:", error);
            }
        },
        cancelStep2Nequi() {
            try {
                this.step = 1
                this.nequiLinear = false
                clearInterval(this.interval)
                this.incrementValue = 0
                this.nequi_info = {}
                this.checkbox = null
                this.checkbox2 = null
            } catch (error) {
                console.log("cancelStep2Nequi ~ error:", error);
            }
        },
        async registerNequi(nequi) {
            try {
                const nequi_data = {
                    "name": nequi.name,
                    "phone_number": nequi.phone_number,
                    "test": true
                }

                const tokenization_nequi = await this.httpService.postRequest('payment/nequi/tokenization', nequi_data)
                if (tokenization_nequi.error) {
                    this.nequiLinear = false
                    clearInterval(this.interval)
                    this.incrementValue = 0
                } else {
                    const data = tokenization_nequi.data
                    this.checkNequiStatus(data.id)
                }
            } catch (error) {
                console.log("registerNequi ~ error:", error)
            }
        },
        async checkNequiStatus(id) {
            try {
                if (id !== null) {
                    const nequi_data = {
                        "token": id,
                        "test": true
                    }

                    const check_status = await this.httpService.postRequest('payment/nequi/status', nequi_data)
                    if (check_status.error) {
                        this.nequiLinear = false
                        clearInterval(this.interval)
                        this.incrementValue = 0
                    } else {
                        let status = check_status.data.status
                        if (status === 'PENDING') {
                            this.checkNequiStatus(id)
                        } else if (status === 'ERROR') {
                            this.nequiLinear = false
                            clearInterval(this.interval)
                            this.incrementValue = 0
                        } else if (status === 'APPROVED') {
                            this.fuentePagoNequi(id, this.route.client)
                        }
                    }
                }
            } catch (error) {
                console.log("checkNequiStatus ~ error:", error)
            }
        },
        async fuentePagoNequi(id, client) {
            try {
                let fuente_pago = {
                    "type": "NEQUI",
                    "token": id,
                    "client_document": client.document,
                    "customer_email": client.email,
                    "app_id": "demo",
                    "acceptance_token": this.pre_token,
                    "test": true
                }


                const create_payment_source = await this.httpService.postRequest('payment/nequi/fuente_pago', fuente_pago)
                if (create_payment_source.error) {
                    this.pre_token = null
                } else if (!create_payment_source.data) {
                    this.pre_token = null
                } else {
                    this.pre_token = null
                    let data = create_payment_source.data
                    if (data.status === "AVAILABLE") {
                        this.$store.dispatch('addNequi', data)
                        this.old_nequi = this.$store.state.paymentNequi
                        this.nequiLinear = false
                        clearInterval(this.interval)
                        this.incrementValue = 0
                        this.id_fuente = data.fuente_id
                        this.step = 3
                    }
                }
            } catch (error) {
                console.log("fuentePagoNequi ~ error:", error);
            }
        },
        async payPlanWithPaymentSource(payment_source) {
            try {
                if (payment_source !== null) {
                    this.incrementLinear = true
                    this.incremetLinear()
                    let price_normal = this.total_price
                    let price = price_normal + '00'
                    let amount = parseInt(price)
                    let email = this.route.client.email
                    let reference = moment().format()
                    let pay = {
                        company_id: this.route.client.document,
                        reference: email + reference,
                        amount_in_cents: amount,
                        customer_email: email,
                        "payment_source_id": payment_source.fuente_id.toString(),
                        "test": true,
                        "route": this.route.route
                    }
                    const create_pay = await this.httpService.postRequest('payment/rec_pay', pay)
                    if (create_pay.error) {
                        this.incrementLinear = false
                    } else if (!create_pay.data) {
                        this.incrementLinear = false
                        clearInterval(this.interval)
                        this.incrementValue = 0
                    } else {
                        const data = create_pay.data
                        let id_pay = data.id
                        if (data.status === 'PENDING') {
                            await this.payStatus(id_pay);
                        } else {
                            this.incrementLinear = false
                            clearInterval(this.interval)
                        }
                    }
                }
            } catch (error) {
                console.log("payPlanWithPaymentSource ~ error:", error);
            }
        },
        async descountCredits() {
            try {
                let buy_plan = await this.makeRequestService.postRequest('wallet/buyPlan', { plan_id: this.plan._id });
                if (buy_plan.error) {
                    console.log(buy_plan, 'Error al comprar plan');
                } else if (!buy_plan.error && !buy_plan.data) {
                    console.log(buy_plan, 'error null data null');
                } else {
                    this.$store.dispatch('updateTokens', buy_plan.data);
                    this.$store.dispatch('currentPlan', buy_plan.plan);
                }
            } catch (error) {
                console.log(" descountCredits ~ error:", error)
            }
        },
        selectCard(card, index) {
            try {
                if (card !== null && index !== null) {
                    let data_card = card.tdc_data
                    let string = '*****#######' + data_card.last_four
                    this.cardNumber = string
                    this.cardMonth = data_card?.exp_month ? data_card.exp_month : 'n/a'
                    this.cardYear = data_card.exp_year
                    this.cardName = data_card.card_holder
                    this.dialog_my_cards = false
                    this.pay_card_existing = true
                    this.payment_source_company = card
                    this.id_fuente = card.fuente_id
                }
            } catch (error) {
                console.log("selectCard ~ error:", error);
            }
        },
        showMyCards() {
            try {
                this.dialog_my_cards = true
            } catch (error) {
                console.log("showMyCards ~ error:", error);
            }
        },
        setCreditCard(cards) {
            try {
                if (cards?.length > 0) {
                    this.credit_card = cards
                    this.exist_card = true
                }
            } catch (error) {
                console.log("setCreditCard ~ error:", error)
            }
        },
        setNumberNequi(nequi) {
            try {
                if (nequi?.length > 0) {
                    this.old_nequi = nequi
                    this.exist_nequi = true
                }
            } catch (error) {
                console.log("setNumberNequi error", error)

            }
        },
        validateFields() {
            try {
                if (this.checkbox === true) {
                    let errors = []
                    this.progressLinear = true
                    this.incremetLinear()
                    if (this.cardNumber === "" || this.cardNumber.length < 14) {
                        errors.push('número tarjeta')
                    }
                    if (this.cardName === "" || this.cardName.length === 0) {
                        errors.push('nombre titular')
                    }
                    if (this.cardMonth === "" || this.cardMonth.length < 2) {
                        errors.push('mes')
                    }
                    if (this.cardYear === "" || this.cardYear.length < 2) {
                        errors.push('año')
                    }
                    if (this.cardCvv === "" || this.cardCvv.length < 3) {
                        errors.push('cvv')
                    }
                    if (errors.length > 0) {
                        this.progressLinear = false
                        clearInterval(this.interval)
                        this.incrementValue = 0
                        let string = ""
                        errors.forEach(error => {
                            string = string + `${error}, `
                        })
                        let message = 'Faltan los campos ' + string
                        let messagetoshow = message.substring(0, message.length - 2);
                        this.messageCard = messagetoshow
                        this.alertCard = true
                        setTimeout(() => {
                            this.messageCard = null
                            this.alertCard = false
                        }, 5000)
                    } else {
                        let card = {
                            "number": this.cardNumber,
                            "exp_month": this.cardMonth, // Mes de expiración (como string de 2 dígitos) card.month
                            "exp_year": this.cardYear, // Año de expiración (como string de 2 dígitos) card.year
                            "cvc": this.cardCvv, // Código de seguridad (como string de 3 o 4 dígitos) card.cvc
                            "card_holder": this.cardName, // card.name
                            "test": true
                        }
                        let card_example = {
                            "number": "4242424242424242", // Número de tarjeta (como un string, sin espacios)
                            "exp_month": "06", // Mes de expiración (como string de 2 dígitos)
                            "exp_year": "29", // Año de expiración (como string de 2 dígitos)
                            "cvc": "123", // Código de seguridad (como string de 3 o 4 dígitos)
                            "card_holder": "Pedro Pérez",
                            "test": true
                        }
                        this.registerCard(card)
                    }
                } else {
                    this.messageCard = 'Acepta los términos y condiciones'
                    this.alertCard = true
                    setTimeout(() => {
                        this.messageCard = null
                        this.alertCard = false
                    }, 5000)
                }
            } catch (error) {
                console.log("validateFields ~ error:", error);
            }
        },
        flipCard(status) {
            this.isCardFlipped = status;
        },
        focusInput(e) {
            this.isInputFocused = true;
            let targetRef = e.target.dataset.ref;
            let target = this.$refs[targetRef];
            // this.focusElementStyle = {
            //     width: `${target.offsetWidth}px`,
            //     height: `${target.offsetHeight}px`,
            //     transform: `translateX(${target.offsetLeft}px) translateY(${target.offsetTop}px)`
            // }
        },
        blurInput() {
            let vm = this;
            setTimeout(() => {
                if (!vm.isInputFocused) {
                    vm.focusElementStyle = null;
                }
            }, 300);
            vm.isInputFocused = false;
        },
        required(v) {
            return !!v || 'Field is required'
        },
        hideCards() {
            try {
                this.dialog_my_cards = false
                this.step = 1
                this.payWith = null
            } catch (error) {
                console.log("hideCards ~ error:", error);
            }
        },
        async addNewCard() {
            try {
                if (!this.credit_card) {
                    this.createNewCard();
                } else {
                    this.dialog_my_cards = true
                    if (!this.pre_token || !this.link_pdf) {
                        const token_prefirmado = await axios.get('token_prefirmado?test=true', {
                            baseURL: this.base_url,
                        });
                        let data = token_prefirmado.data
                        let token = data.data.token
                        this.pre_token = token.acceptance_token
                        this.link_pdf = token.permalink
                    }
                    this.step = 3
                    this.payWith = 'card'
                }

            } catch (error) {
                console.log("addNewCard ~ error:", error)
            }
        },
        async createNewCard() {
            try {
                this.dialog_my_cards = false
                const token_prefirmado = await this.httpService.getRequest('payment/token_prefirmado?test=true')
                if (token_prefirmado.error) {
                    this.$toast.add({ severity: 'error', summary: 'Error', detail: token_prefirmado.message, life: 4000 });
                } else {
                    let data = token_prefirmado.data
                    let token = data.token
                    this.pre_token = token.acceptance_token
                    this.link_pdf = token.permalink
                    this.step = 2
                    this.payWith = 'card'
                }
            } catch (error) {
                console.log("createNewCard ~ error:", error)
            }
        },
        async stepNequi() {
            try {
                const token_prefirmado = await this.httpService.getRequest('payment/token_prefirmado?test=true');
                if (token_prefirmado.error) {
                    this.$toast.add({ severity: 'error', summary: 'Error', detail: token_prefirmado.message, life: 4000 });
                } else {
                    let data = token_prefirmado.data
                    let token = data.token
                    this.pre_token = token.acceptance_token
                    this.link_pdf = token.permalink
                    this.step = 2
                    this.payWith = 'nequi'
                }
            } catch (error) {
                console.log("stepNequi ~ error:", error);
            }
        },
        async secondStep(payWith) {
            try {
                if (this.dialog_my_cards === false && this.exist_card === false) {
                    if (!this.pre_token || !this.link_pdf) {
                        const token_prefirmado = await axios.get('token_prefirmado?test=true', {
                            baseURL: this.base_url,
                        });

                        let data = token_prefirmado.data
                        let token = data.data.token
                        this.pre_token = token.acceptance_token
                        this.link_pdf = token.permalink
                    }
                    if (payWith === 'card') {
                        this.step = 2
                        this.payWith = payWith
                    } else if (payWith === 'nequi') {
                        this.step = 2
                        this.payWith = payWith
                    } else {
                    }
                }
            } catch (error) {
                console.log(" secondStep ~ error:", error);
            }
        },
        isNumber(e) {
            let char = String.fromCharCode(e.keyCode);
            if (/^\d+$/.test(char)) return true;
            else e.preventDefault();
        },
        async makeTransaction(card_data) {
            try {
                let price_normal = this.total_price
                let price = price_normal + '00'
                let amount = parseInt(price)
                let email = this.route.client.email
                let reference = moment().format()

                let data = {
                    "test": true,
                    "id": card_data.id,
                    "token": this.pre_token,
                    "created_at": moment().format(),
                    "amount_in_cents": amount,
                    "reference": email + reference,
                    "customer_email": email,
                    "currency": "COP",
                    "payment_method_type": "CARD",
                    "payment_method": {
                        "type": "CARD",
                        "extra": {
                            "name": card_data.card_holder,
                            "brand": card_data.brand,
                            "last_four": card_data.last_four,
                            "processor_response_code": "51" // Código de respuesta del procesador y/o emisor de la tarjeta
                        },
                        "installments": 2
                    },

                }
                const make_transaction = await this.httpService.postRequest('payment/make_transaction', data)
            } catch (error) {
                console.log("makeTransaction ~ error:", error);
            }
        },
        async registerCard(card) {
            try {
                if (card.number !== null && card.cvc !== null) {
                    const create_tokenization = await this.httpService.postRequest('payment/tokenization', card)
                    console.log("create_tokenization:", create_tokenization)
                    if (create_tokenization.error) {
                        this.progressLinear = false
                        clearInterval(this.interval)
                        this.incrementValue = 0
                    } else if (create_tokenization.error === null && create_tokenization.data === null) {
                        this.progressLinear = false
                        clearInterval(this.interval)
                        this.incrementValue = 0
                    } else {
                        const result = create_tokenization.data
                        const status = result.status
                        console.log("🚀 ~ file: Payment.vue:1134 ~ registerCard ~ status:", status)
                        const data = result.data
                        console.log("🚀 ~ file: Payment.vue:1136 ~ registerCard ~ data:", data)
                        if (status === 'CREATED' && data !== null) {
                            const { id, brand } = data;
                            // this.makeTransaction(data)
                            this.createFuentePago(id, this.route.client, this.pre_token, brand, 'CARD', true)
                        } else {
                            this.progressLinear = false
                            clearInterval(this.interval)
                            this.incrementValue = 0
                            this.messageCard = 'No fue posible tokenizar los datos'
                            this.alertCard = true
                            setTimeout(() => {
                                this.messageCard = null
                                this.alertCard = false
                            }, 4000)
                        }
                    }
                }
            } catch (error) {
                console.log("registerCard ~ error:", error);
            }
        },
        async createFuentePago(token, client, acceptance_token, brand, type, test) {
            try {
                let fuente_pago = {
                    "client_document": client.document,
                    "customer_email": client.email,
                    "type": type,
                    "token": token,
                    "app_id": "demo",
                    "brand": brand,
                    "acceptance_token": acceptance_token,
                    "test": test
                }
                console.log("🚀 ~ file: Payment.vue:1160 ~ createFuentePago ~ fuente_pago:", fuente_pago)
                const create_fuente_pago = await this.httpService.postRequest('payment/fuente_pago', fuente_pago)
                console.log("🚀create_fuente_pago:", create_fuente_pago)
                if (create_fuente_pago.error) {
                    this.pre_token = null
                    this.progressLinear = false
                    clearInterval(this.interval)
                    this.incrementValue = 0
                } else {
                    const data = create_fuente_pago.data
                    this.pre_token = null
                    if (data.status === 'AVAILABLE') {
                        this.$store.dispatch('addCreditCard', data)
                        this.credit_card = this.$store.state.creditsCard
                        this.progressLinear = false
                        clearInterval(this.interval)
                        this.incrementValue = 0
                        this.step = 3
                        this.token = token
                        this.id_fuente = data.fuente_id
                    } else {
                        this.messageCard = 'No fue posible crear la fuente de pago, estado: ' + data.status ? data.status : 'no creada'
                        this.alertCard = true
                        setTimeout(() => {
                            this.messageCard = null
                            this.alertCard = false
                        }, 5000)
                    }
                }
            } catch (error) {
                console.log("createFuentePago ~ error:", error);
                if (error.response.data) {
                    let error = error.response.data.err[0]
                    console.log("🚀 ~ file: Payment.vue:1799 ~ createFuentePago ~ error:", error)
                }
            }
        },
        async incremetLinear() {
            try {
                this.interval = setInterval(() => {
                    if (this.incrementValue < 100) {
                        this.incrementValue = this.incrementValue + 1
                    } else {
                        this.incrementValue = 0
                    }
                }, 150)

            } catch (error) {
                console.log("incremetLinear ~ error:", error);

            }
        },
        async payPlan() {
            try {
                this.incrementLinear = true
                this.incremetLinear();
                let price_normal = this.total_price
                let price = price_normal + '00'
                let amount = parseInt(price)
                let email = this.route.client.email
                let reference = moment().format()
                let pay = {
                    "amount_in_cents": amount,
                    "currency": "COP",
                    "reference": email + reference,
                    "customer_email": this.route.client.email,
                    "client_document": this.route.client.document,
                    "payment_type": "CARD", //hardcode por ahora siempre card
                    "cuotas": 1,
                    "payment_source_id": this.id_fuente.toString(),
                    "test": true,
                    "route": this.route.route
                }
                const create_pay = await this.httpService.postRequest('payment/rec_pay', pay)
                if (create_pay.error) {
                    this.progressLinear = false
                } else if (!create_pay.data) {
                    this.progressLinear = false
                } else {
                    const data = create_pay.data
                    let id_pay = data.id
                    if (data.status === 'PENDING') {
                        await this.payStatus(id_pay);
                    } else if (data.status === 'DECLINED') {
                        this.progressLinear = false
                        //Manejar error de crear fuente de pago
                    } else {

                    }
                }
            } catch (error) {
                console.log("payPlan ~ error:", error);
            }
        },

        async payStatus(id) {
            try {
                if (id !== null) {
                    const body = {
                        "id": id,
                        "test": true,
                        "client_document": this.route.client.document,
                    }
                    const create_pay = await this.httpService.postRequest('payment/pay_status', body)
                    if (create_pay.error) {
                        this.progressLinear = false
                    } else if (!create_pay.data) {
                        this.progressLinear = false
                    } else {
                        const data = create_pay.data
                        if (data.data_transaccion.status === 'APPROVED') {
                            this.createFactura(data)
                            this.pay_success = true
                            this.progressLinear = false
                            this.incrementLinear = false
                            clearInterval(this.interval)
                            this.incrementValue = 0
                            // this.descountCredits()
                        } else if (data.data_transaccion.status === 'PENDING') {
                            setTimeout(() => {
                                this.payStatus(id);
                            }, 2000);
                        } else if (data.data_transaccion.status === 'DECLINED') {
                            this.dialog_declined = true
                            this.progressLinear = false
                            this.incrementLinear = false
                            clearInterval(this.interval)
                            this.incrementValue = 0
                        } else {
                            this.dialog_declined = true
                        }
                    }
                }
            } catch (error) {
                console.log("payStatus ~ error:", error)
            }
        },
        createFactura(data) {
            try {
                if (data !== null) {
                    this.createReserva()
                    let date = data.data_transaccion?.created_at ? moment(data.data_transaccion.created_at).format('MMM DD YYYY') : moment().format('MMM DD YYYY')
                    let referencia = data.referencia
                    let metodo = this.payWith === 'card' ? 'Tarjeta' : this.payWith === 'nequi' ? 'Nequi' : 'n/a'
                    let status = data.data_transaccion?.status === 'APPROVED' ? 'Aprobado' : 'n/a'
                    let factura = {
                        fecha: date.toUpperCase(),
                        referencia: referencia,
                        metodo: metodo,
                        status: status
                    }
                    this.data_factura = factura
                }
            } catch (error) {
                console.log("createFactura ~ error:", error);
            }
        },
        endPayment() {
            try {
                this.pay_success = false
                this.data_factura = null
                this.$router.push('/')
            } catch (error) {
                console.log("endPayment ~ error:", error);
            }
        },
        tryAgain() {
            try {
                this.step = 1
                this.payWith = null
                this.pre_token = null
                this.link_pdf = null
                this.checkbox = null
                this.id_fuente = null
                this.pay_success = false
                this.dialog_declined = false
                this.cardName = ""
                this.cardNumber = ""
                this.cardMonth = ""
                this.cardYear = ""
                this.cardCvv = ""
                this.card_info = {}
                this.nequi_info = {}
            } catch (error) {
                console.log("tryAgain ~ error:", error);
            }
        },
        async deletePaymentSource(fuente_id) {
            try {
                if (fuente_id != null) {
                    let body = {
                        company_id: this.data_company._id,
                        fuente_id: fuente_id.toString()
                    }
                    const delete_payment = await axios.post('delete_payment', body, {
                        baseURL: this.base_url,
                    });
                    if (delete_payment.data.error) {

                    } else if (!delete_payment.data.data) {

                    } else {
                        let payment_source = delete_payment.data.data
                        let cards = payment_source.filter(source => source.type === 'CARD')
                        let nequi = payment_source.filter(source => source.type === 'NEQUI')
                        if (cards?.length > 0) {
                            this.$store.dispatch('setCreditsCards', cards)
                            this.credit_card = this.$store.state.creditsCard
                        }
                        if (nequi?.length > 0) {
                            this.$store.dispatch('setNequi', nequi)
                            this.old_nequi = this.$store.state.paymentNequi
                        }
                        this.cancelPay()
                    }
                }
            } catch (error) {
                console.log("deleteMetodo ~ error:", error);
            }
        },
        cancelPay() {
            try {
                this.step = 1
                this.pre_token = null
                this.link_pdf = null
                this.checkbox = null
                this.id_fuente = null
                this.pay_success = false
                this.dialog_declined = false
                this.cardName = ""
                this.cardNumber = ""
                this.cardMonth = ""
                this.cardYear = ""
                this.cardCvv = "",
                    this.card_info = {}
                this.nequi_info = {}
            } catch (error) {
                console.log("cancelPay ~ error:", error)
            }
        }
    }
};
</script>


<style lang="scss" scoped>
@import url("https://fonts.googleapis.com/css?family=Source+Code+Pro:400,500,600,700|Source+Sans+Pro:400,600,700&display=swap");


body {
    background: #ddeefc;
    font-family: "Source Sans Pro", sans-serif;
    font-size: 16px;
}




* {
    box-sizing: border-box;

    &:focus {
        outline: none;
    }
}

.back_icon1 {
    color: #7500c4;
    background-color: white;
    box-shadow: rgba(0, 0, 0, 0.12) 0px 3px 6px, rgba(0, 0, 0, 0.12) 0px 3px 6px !important;
    border-radius: 50px;
    width: 37px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: -8px;
}

.header-recibo {
    background-color: rgb(0 86 147);
    padding: 3%;
    border-top-left-radius: 20px;
    border-top-right-radius: 20px;
    color: white;
    font-family: 'Montserrat';
}

.body-recibo {
    padding-top: 2%;

}

.container-recibo {
    border-radius: 20px;
    box-shadow: rgba(149, 157, 165, 0.2) 0px 8px 24px;
    margin-left: 20%;
    margin-right: 20%;
    font-family: 'Montserrat';
    margin-bottom: 10px;
}

.summary-recibo {
    background-color: #f7f7f7;
    display: flex;
    justify-content: space-between;
    padding: 1%;
    border-radius: 20px;
}

.wrapper {
    min-height: 100vh;
    display: flex;
    padding: 50px 15px;

    @media screen and (max-width: 700px),
    (max-height: 500px) {
        flex-wrap: wrap;
        flex-direction: column;
    }
}

.card-methods {
    border-style: solid;
    padding: 8px;
    border-width: 2px;
    border-radius: 35px;
    border-color: #dddddd;
    background-color: #f7f7f7;
    display: flex;
    justify-content: space-between;
}

.icon-methods {
    padding: 8px;
    border-width: 2px;
    border-radius: 35px;
    display: flex;
    justify-content: space-between;
}

.card-icon {
    border-style: solid;
    border-radius: 34px;
    border-width: 2px;
    padding: 8px 12px 12px 12px;
    border-color: #005693;
    margin: 4px;
    background-color: #005693;
}

.card-image-icon {
    padding: 5px;
    margin-top: -15px;
    margin-right: 5px;
}

.card-form {
    max-width: 570px;

    // margin: auto;
    width: 100%;

    @media screen and (max-width: 576px) {
        margin: 0 auto;
    }


    &__inner {
        background: #fff;
        // box-shadow: 3px 13px 30px 0px rgba(21, 34, 67, 0.2);
        box-shadow: 0 4px 14px 0 rgba(90, 116, 148, 0.4);
        border-radius: 10px;
        padding: 35px;
        // padding-top: 180px;

        @media screen and (max-width: 480px) {
            padding: 25px;
            // padding-top: 165px;
        }

        @media screen and (max-width: 360px) {
            padding: 15px;
            // padding-top: 165px;
        }
    }

    &__row {
        display: flex;
        align-items: flex-start;

        @media screen and (max-width: 480px) {
            flex-wrap: wrap;
        }
    }

    &__col {
        flex: auto;
        margin-right: 35px;

        &:last-child {
            margin-right: 0;
        }

        @media screen and (max-width: 480px) {
            margin-right: 0;
            flex: unset;
            width: 100%;
            margin-bottom: 20px;

            &:last-child {
                margin-bottom: 0;
            }
        }

        &.-cvv {
            max-width: 150px;

            @media screen and (max-width: 480px) {
                max-width: initial;
            }
        }
    }

    &__group {
        display: flex;
        align-items: flex-start;
        flex-wrap: wrap;

        .card-input__input {
            flex: 1;
            margin-right: 15px;

            &:last-child {
                margin-right: 0;
            }
        }
    }

    &__button {
        width: 100%;
        height: 55px;
        background: #2364d2;
        border: none;
        border-radius: 5px;
        font-size: 22px;
        font-weight: 500;
        font-family: "Source Sans Pro", sans-serif;
        box-shadow: 3px 10px 20px 0px rgba(35, 100, 210, 0.3);
        color: #fff;
        margin-top: 20px;
        cursor: pointer;

        @media screen and (max-width: 480px) {
            margin-top: 10px;
        }
    }
}

.card-item {
    max-width: 430px;
    height: 270px;
    margin-left: auto;
    margin-right: auto;
    position: relative;
    z-index: 2;
    width: 100%;

    @media screen and (max-width: 480px) {
        max-width: 310px;
        height: 220px;
        width: 90%;
    }

    @media screen and (max-width: 360px) {
        height: 180px;
    }

    &.-active {
        .card-item__side {
            &.-front {
                transform: perspective(1000px) rotateY(180deg) rotateX(0deg) rotateZ(0deg);
            }

            &.-back {
                transform: perspective(1000px) rotateY(0) rotateX(0deg) rotateZ(0deg);
                // box-shadow: 0 20px 50px 0 rgba(81, 88, 206, 0.65);
            }
        }
    }

    &__focus {
        position: absolute;
        z-index: 3;
        border-radius: 5px;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        transition: all 0.35s cubic-bezier(0.71, 0.03, 0.56, 0.85);
        opacity: 0;
        pointer-events: none;
        overflow: hidden;
        border: 2px solid rgba(255, 255, 255, 0.65);

        &:after {
            content: "";
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            background: rgb(8, 20, 47);
            height: 100%;
            border-radius: 5px;
            filter: blur(25px);
            opacity: 0.5;
        }

        &.-active {
            opacity: 1;
        }
    }

    &__side {
        border-radius: 15px;
        overflow: hidden;
        // box-shadow: 3px 13px 30px 0px rgba(11, 19, 41, 0.5);
        box-shadow: 0 7px 19px 0 rgba(14, 42, 90, 0.55);
        transform: perspective(2000px) rotateY(0deg) rotateX(0deg) rotate(0deg);
        transform-style: preserve-3d;
        transition: all 0.8s cubic-bezier(0.71, 0.03, 0.56, 0.85);
        backface-visibility: hidden;
        height: 100%;

        &.-back {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            transform: perspective(2000px) rotateY(-180deg) rotateX(0deg) rotate(0deg);
            z-index: 2;
            padding: 0;
            // background-color: #2364d2;
            // background-image: linear-gradient(
            //   43deg,
            //   #4158d0 0%,
            //   #8555c7 46%,
            //   #2364d2 100%
            // );
            height: 100%;

            .card-item__cover {
                transform: rotateY(-180deg)
            }
        }
    }

    &__bg {
        max-width: 100%;
        display: block;
        max-height: 100%;
        height: 100%;
        width: 100%;
        object-fit: cover;
    }

    &__cover {
        height: 100%;
        background-color: #1c1d27;
        position: absolute;
        height: 100%;
        background-color: #1c1d27;
        left: 0;
        top: 0;
        width: 100%;
        border-radius: 15px;
        overflow: hidden;

        &:after {
            content: "";
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
            background: rgba(6, 2, 29, 0.45);
        }
    }

    &__top {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        margin-bottom: 40px;
        padding: 0 10px;

        @media screen and (max-width: 480px) {
            margin-bottom: 25px;
        }

        @media screen and (max-width: 360px) {
            margin-bottom: 15px;
        }
    }

    &__chip {
        width: 60px;

        @media screen and (max-width: 480px) {
            width: 50px;
        }

        @media screen and (max-width: 360px) {
            width: 40px;
        }
    }

    &__type {
        height: 45px;
        position: relative;
        display: flex;
        justify-content: flex-end;
        max-width: 100px;
        margin-left: auto;
        width: 100%;

        @media screen and (max-width: 480px) {
            height: 40px;
            max-width: 90px;
        }

        @media screen and (max-width: 360px) {
            height: 30px;
        }
    }

    &__typeImg {
        max-width: 100%;
        object-fit: contain;
        max-height: 100%;
        object-position: top right;
    }

    &__info {
        color: #fff;
        width: 100%;
        max-width: calc(100% - 85px);
        padding: 10px 15px;
        font-weight: 500;
        display: block;

        cursor: pointer;

        @media screen and (max-width: 480px) {
            padding: 10px;
        }
    }

    &__holder {
        opacity: 0.7;
        font-size: 13px;
        margin-bottom: 6px;

        @media screen and (max-width: 480px) {
            font-size: 12px;
            margin-bottom: 5px;
        }
    }

    &__wrapper {
        font-family: "Source Code Pro", monospace;
        padding: 25px 15px;
        position: relative;
        z-index: 4;
        height: 100%;
        text-shadow: 7px 6px 10px rgba(14, 42, 90, 0.8);
        user-select: none;

        @media screen and (max-width: 480px) {
            padding: 20px 10px;
        }
    }

    &__name {
        font-size: 18px;
        line-height: 1;
        white-space: nowrap;
        max-width: 100%;
        overflow: hidden;
        text-overflow: ellipsis;
        text-transform: uppercase;

        @media screen and (max-width: 480px) {
            font-size: 16px;
        }
    }

    &__nameItem {
        display: inline-block;
        min-width: 8px;
        position: relative;
    }

    &__number {
        font-weight: 500;
        line-height: 1;
        color: #fff;
        font-size: 27px;
        margin-bottom: 35px;
        display: inline-block;
        padding: 10px 15px;
        cursor: pointer;

        @media screen and (max-width: 480px) {
            font-size: 21px;
            margin-bottom: 15px;
            padding: 10px 10px;
        }

        @media screen and (max-width: 360px) {
            font-size: 19px;
            margin-bottom: 10px;
            padding: 10px 10px;
        }
    }

    &__numberItem {
        width: 16px;
        display: inline-block;

        &.-active {
            width: 30px;
        }

        @media screen and (max-width: 480px) {
            width: 13px;

            &.-active {
                width: 16px;
            }
        }

        @media screen and (max-width: 360px) {
            width: 12px;

            &.-active {
                width: 8px;
            }
        }
    }

    &__content {
        color: #fff;
        display: flex;
        align-items: flex-start;
    }

    &__date {
        flex-wrap: wrap;
        font-size: 18px;
        margin-left: auto;
        padding: 10px;
        display: inline-flex;
        width: 80px;
        white-space: nowrap;
        flex-shrink: 0;
        cursor: pointer;

        @media screen and (max-width: 480px) {
            font-size: 16px;
        }
    }

    &__dateItem {
        position: relative;

        span {
            width: 22px;
            display: inline-block;
        }
    }

    &__dateTitle {
        opacity: 0.7;
        font-size: 13px;
        width: 100%;

        @media screen and (max-width: 480px) {
            font-size: 12px;
            padding-bottom: 5px;
        }
    }

    &__band {
        background: rgba(0, 0, 19, 0.8);
        width: 100%;
        height: 50px;
        margin-top: 30px;
        position: relative;
        z-index: 2;

        @media screen and (max-width: 480px) {
            margin-top: 20px;
        }

        @media screen and (max-width: 360px) {
            height: 40px;
            margin-top: 10px;
        }
    }

    &__cvv {
        text-align: right;
        position: relative;
        z-index: 2;
        padding: 15px;

        .card-item__type {
            opacity: 0.7;
        }

        @media screen and (max-width: 360px) {
            padding: 10px 15px;
        }
    }

    &__cvvTitle {
        padding-right: 10px;
        font-size: 15px;
        font-weight: 500;
        color: #fff;
        margin-bottom: 5px;
    }

    &__cvvBand {
        height: 45px;
        background: #fff;
        margin-bottom: 30px;
        text-align: right;
        display: flex;
        align-items: center;
        justify-content: flex-end;
        padding-right: 10px;
        color: #1a3b5d;
        font-size: 18px;
        border-radius: 4px;
        box-shadow: 0px 10px 20px -7px rgba(32, 56, 117, 0.35);

        @media screen and (max-width: 480px) {
            height: 40px;
            margin-bottom: 20px;
        }

        @media screen and (max-width: 360px) {
            margin-bottom: 15px;
        }
    }
}

.card-list {
    margin-bottom: -130px;

    @media screen and (max-width: 480px) {
        margin-bottom: -120px;
    }
}

.card-input {
    margin-bottom: 20px;

    &__label {
        font-size: 14px;

        font-weight: 500;
        color: #1a3b5d;
        width: 100%;
        display: block;
        user-select: none;
    }

    &__input {
        width: 100%;
        height: 50px;
        border-radius: 5px;
        box-shadow: none;
        border: 1px solid #ced6e0;
        transition: all 0.3s ease-in-out;
        font-size: 18px;
        padding: 5px 15px;
        background: none;
        color: #1a3b5d;
        font-family: "Source Sans Pro", sans-serif;

        &:hover,
        &:focus {
            border-color: #3d9cff;
        }

        &:focus {
            box-shadow: 0px 10px 20px -13px rgba(32, 56, 117, 0.35);
        }

        &.-select {
            -webkit-appearance: none;
            background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAeCAYAAABuUU38AAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAUxJREFUeNrM1sEJwkAQBdCsngXPHsQO9O5FS7AAMVYgdqAd2IGCDWgFnryLFQiCZ8EGnJUNimiyM/tnk4HNEAg/8y6ZmMRVqz9eUJvRaSbvutCZ347bXVJy/ZnvTmdJ862Me+hAbZCTs6GHpyUi1tTSvPnqTpoWZPUa7W7ncT3vK4h4zVejy8QzM3WhVUO8ykI6jOxoGA4ig3BLHcNFSCGqGAkig2yqgpEiMsjSfY9LxYQg7L6r0X6wS29YJiYQYecemY+wHrXD1+bklGhpAhBDeu/JfIVGxaAQ9sb8CI+CQSJ+QmJg0Ii/EE2MBiIXooHRQhRCkBhNhBcEhLkwf05ZCG8ICCOpk0MULmvDSY2M8UawIRExLIQIEgHDRoghihgRIgiigBEjgiFATBACAgFgghEwSAAGgoBCBBgYAg5hYKAIFYgHBo6w9RRgAFfy160QuV8NAAAAAElFTkSuQmCC');
            background-size: 12px;
            background-position: 90% center;
            background-repeat: no-repeat;
            padding-right: 30px;
        }
    }
}

.slide-fade-up-enter-active {
    transition: all 0.25s ease-in-out;
    transition-delay: 0.1s;
    position: relative;
}

.slide-fade-up-leave-active {
    transition: all 0.25s ease-in-out;
    position: absolute;
}

.slide-fade-up-enter {
    opacity: 0;
    transform: translateY(15px);
    pointer-events: none;
}

.slide-fade-up-leave-to {
    opacity: 0;
    transform: translateY(-15px);
    pointer-events: none;
}

.slide-fade-right-enter-active {
    transition: all 0.25s ease-in-out;
    transition-delay: 0.1s;
    position: relative;
}

.slide-fade-right-leave-active {
    transition: all 0.25s ease-in-out;
    position: absolute;
}

.slide-fade-right-enter {
    opacity: 0;
    transform: translateX(10px) rotate(45deg);
    pointer-events: none;
}

.slide-fade-right-leave-to {
    opacity: 0;
    transform: translateX(-10px) rotate(45deg);
    pointer-events: none;
}



.github-btn {
    position: absolute;
    right: 40px;
    bottom: 50px;
    text-decoration: none;
    padding: 15px 25px;
    border-radius: 4px;
    box-shadow: 0px 4px 30px -6px rgba(36, 52, 70, 0.65);
    background: #24292e;
    color: #fff;
    font-weight: bold;
    letter-spacing: 1px;
    font-size: 16px;
    text-align: center;
    transition: all .3s ease-in-out;

    @media screen and (min-width: 500px) {
        &:hover {
            transform: scale(1.1);
            box-shadow: 0px 17px 20px -6px rgba(36, 52, 70, 0.36);
        }
    }

    @media screen and (max-width: 700px) {
        position: relative;
        bottom: auto;
        right: auto;
        margin-top: 20px;

        &:active {
            transform: scale(1.1);
            box-shadow: 0px 17px 20px -6px rgba(36, 52, 70, 0.36);
        }
    }
}
</style>