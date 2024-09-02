<template>
  <Toast />
  <a href="" class="float" target="_blank" @click="toWpp()">
    <i class="pi pi-whatsapp my-float"></i>
  </a>
  <div @click="onWrapperClick">
    <AppTopBar @menu-toggle="onMenuToggle()" style="position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    z-index: 1000;" />
    <div v-if="showMenu" class="layout-sidebar" @click="onSidebarClick"
      :style="$vuetify.display.xs ? 'left: -9px;' : ''">
      <AppMenu :model="menu" @menuitem-click="onMenuItemClick" />
    </div>
    <div v-if="$route.path == '/'">
      <v-carousel class="carousel-image" cycle interval="4000" hide-delimiters :show-arrows="false" height="100vh">
        <v-carousel-item :show-arrows="false" :src="carousel01" cover />
        <v-carousel-item :show-arrows="false" :src="carousel02" cover />
        <v-carousel-item :show-arrows="false" :src="carousel03" cover />
        <v-carousel-item :show-arrows="false" :src="carousel04" cover />
        <v-carousel-item :show-arrows="false" :src="carousel05" cover />
        <v-carousel-item :show-arrows="false" :src="carousel06" cover />
      </v-carousel>
      <div style="position: absolute;
      z-index: 2;
      width: 90%;
  top: 55%; /* Posiciona el elemento en la mitad vertical */
  left: 50%; /* Posiciona el elemento en la mitad horizontal */
  transform: translate(-50%, -50%); /* Centra el elemento */
  color: #EEE9D7; /* Color del texto */
  text-align: center;
  /* Centra el texto horizontalmente */">
        <h1 class="mt-0 mb-0"
          :style="$vuetify.display.xl ? 'font-size: 14vh;' : $vuetify.display.lg ? 'font-size: 12vh;' : $vuetify.display.md ? 'font-size: 10vh;' : $vuetify.display.sm ? 'font-size: 8vh;' : $vuetify.display.xs ? 'font-size: 5vh;' : ''"
          style=" font-family: 'nexarust', sans-serif;font-style: normal; font-weight: bold; ">{{
            $store.state.cms_dashboard ? $store.state.cms_dashboard.header_title_one : '' }}</h1>
        <h2 class="mt-0 mb-0"
          :style="$vuetify.display.xl ? 'font-size: 14vh;' : $vuetify.display.lg ? 'font-size: 14vh;' : $vuetify.display.md ? 'font-size: 12vh;' : $vuetify.display.sm ? 'font-size: 10vh;' : $vuetify.display.xs ? 'font-size: 6vh;' : ''"
          style="font-family: 'nexarust', sans-serif !important; font-weight: normal; ">{{ $store.state.cms_dashboard ?
            $store.state.cms_dashboard.header_title_two : '' }}</h2>


      </div>
    </div>
    <div class="layout-main-container wrapper img-back">

      <div class="layout-main " :style="$route.path == '/' ? '' : 'margin-top: 70px;'">
        <router-view />
      </div>
    </div>

    <!-- <transition name="layout-mask">
      <div class="layout-mask p-component-overlay" v-if="mobileMenuActive"></div>
    </transition> -->
    <AppFooter />

  </div>
</template>

<script>
import HttpService from './services/httpServices'
import carousel01 from './assets/imgs/carousel01.webp'
import carousel02 from './assets/imgs/carousel02.webp'
import carousel03 from './assets/imgs/carousel03.webp'
import carousel04 from './assets/imgs/carousel04.webp'
import carousel05 from './assets/imgs/carousel05.jpg'
import carousel06 from './assets/imgs/carousel06.webp'
import carousel4 from '../public/images/Slider1.jpg';
import carousel2 from '../public/images/Slider2.jpg';
import carousel3 from '../public/images/Slider3.jpg';
import carousel1 from '../public/images/Slider4.jpg';
import AppTopBar from './components/Header.vue';
import AppMenu from './AppMenu.vue';
import AppFooter from './AppFooter.vue';

export default {
  emits: ['change-theme'],
  data() {
    return {
      layoutMode: 'static',
      showMenu: false,
      all_img_carousel: [
        carousel01,
        carousel02,
        carousel03,
        carousel04,
        carousel05,
        carousel06
      ],
      httpService: new HttpService(),
      carousel1: carousel1,
      carousel2: carousel2,
      carousel01: carousel01,
      carousel02: carousel02,
      carousel03: carousel03,
      carousel04: carousel04,
      carousel05: carousel05,
      carousel06: carousel06,
      url_base: import.meta.env.DEV ? import.meta.env.VITE_RUTA_IMG_LOCAL : import.meta.env.VITE_RUTA_IMG,
      carousel3: carousel3,
      carousel4: carousel4,
      arrayImages: [carousel4, carousel3, carousel2],
      staticMenuInactive: true,
      overlayMenuActive: true,
      mobileMenuActive: true,
      menu: [
        {
          items: [
            { label: 'Inicio', icon: 'pi pi-fw pi-home', to: '/' }
          ]
        },
        {
          items: [
            {
              label: 'Rutas y eventos', icon: 'pi pi-fw pi-chart-line', to: '/explorar-rutas'
            },
            {
              label: 'Galería', icon: 'pi pi-fw pi-camera', to: '/galeria-fotos'

            },
            {
              label: 'Rutas Admin', icon: 'pi pi-fw pi-chart-line', visible: () => this.isAdmin(),
              items: [
                {
                  label: 'Crear ruta', icon: 'pi pi-fw pi-globe', to: '/admin/nueva-ruta',
                },
                {
                  label: 'Ver todas', icon: 'pi pi-fw pi-book', to: '/admin/gestionar-rutas',
                },
              ]
            },
            {
              label: 'Clientes Admin', icon: 'pi pi-fw pi-user', visible: () => this.isAdmin(),
              items: [
                {
                  label: 'Crear cliente', icon: 'pi pi-fw pi-plus', to: '/admin/nuevo-cliente',
                },
                {
                  label: 'Ver clientes', icon: 'pi pi-fw pi-book', to: '/admin/gestionar-clientes',
                }
              ]
            },
            {
              label: 'Gestión Media', icon: 'pi pi-fw pi-camera', visible: () => this.isAdmin(),
              items: [
                {
                  label: 'Agregar Media', icon: 'pi pi-fw pi-plus', to: '/admin/gestionar-media',
                },
                {
                  label: 'Ver comentarios', icon: 'pi pi-fw pi-star-fill', to: '/admin/moderar-comentarios',
                },
                {
                  label: 'Ver imagenes', icon: 'pi pi-fw pi-images', to: '/admin/gestionar-imagenes',
                },
                {
                  label: 'Ver videos', icon: 'pi pi-fw pi-youtube', to: '/admin/gestionar-videos',
                }
              ]
            },
          ]
        },
      ]
    }
  },
  watch: {
    $route() {
      this.menuActive = false;
      this.$toast.removeAllGroups();
    }
  },
  created() {
    // this.getGallery()
    this.all_img_carousel = [carousel01]
  },
  methods: {
    displayedImage(image) {
      const basePath = this.url_base;
      //OJO ESTO
      if (image) {
        return basePath + image;
      } else {
        return basePath;
      }
    },
    async getGallery() {
      try {
        const get_gallery = await this.httpService.getRequest('clients/getCarousel')
        if (get_gallery.error) {
          this.$toast.add({ severity: 'error', summary: 'Error', detail: 'Ha ocurrido un error al mostrar la galería', life: 4000 });
          this.loader = false
        } else if (!get_gallery.data && !get_gallery.error) {
          this.$toast.add({ severity: 'info', summary: 'Info', detail: 'No existen imagenes', life: 4000 });
          this.loader = false
        } else {
          this.all_img_carousel = get_gallery.data
          this.loader = false
        }
      } catch (error) {
        this.$toast.add({ severity: 'error', summary: 'Error', detail: 'Error en la función getGallery', life: 4000 });
      }
    },
    toWpp() {
      let msg = 'Hola! Tengo interes en obtener más información sobre las rutas de MTB que ofrecen. ¿Podrían ayudarme?'
      let wp = 'https://api.whatsapp.com/send?phone=573054499987&text=' + msg
      window.open(
        wp,
        '_blank'
      );
    },
    isAdmin() {
      try {
        const role = localStorage.getItem('rol')
        if (role === 'admin') {
          return true;
        } else {
          return false;
        }
      } catch (error) {
        console.log("isAdmin error:", error);
      }
    },
    hideMenu() {
      const role = localStorage.getItem('rol')
      if (role === 'admin') {
        return false;
      } else {
        return true;
      }
    },

    onWrapperClick() {
      if (!this.menuClick) {
        this.overlayMenuActive = false;
        this.mobileMenuActive = false;
      }

      this.menuClick = false;
    },
    onMenuToggle() {
      this.showMenu = !this.showMenu;



      event.preventDefault();

    },
    hideMenuToggle() {
      this.menuClick = true;

      if (this.isDesktop()) {
        if (this.layoutMode === 'overlay') {
          if (this.mobileMenuActive === true) {
            this.overlayMenuActive = true;
          }

          this.overlayMenuActive = !this.overlayMenuActive;
          this.mobileMenuActive = false;
        }
        else if (this.layoutMode === 'static') {
          this.staticMenuInactive = !this.staticMenuInactive;
        }
      }
      else {
        this.mobileMenuActive = !this.mobileMenuActive;
      }

      event.preventDefault();

    },
    onSidebarClick() {
      this.menuClick = true;
    },
    onMenuItemClick(event) {
      if (event.item && !event.item.items) {
        this.overlayMenuActive = false;
        this.mobileMenuActive = false;
        this.onMenuToggle()
      }
    },
    onLayoutChange(layoutMode) {
      this.layoutMode = layoutMode;
    },
    addClass(element, className) {
      if (element.classList)
        element.classList.add(className);
      else
        element.className += ' ' + className;
    },
    removeClass(element, className) {
      if (element.classList)
        element.classList.remove(className);
      else
        element.className = element.className.replace(new RegExp('(^|\\b)' + className.split('').join('|') + '(\\b|$)', 'gi'), ' ');
    },
    isDesktop() {
      return window.innerWidth >= 992;
    },
    isSidebarVisible() {
      if (this.isDesktop()) {
        if (this.layoutMode === 'static')
          return !this.staticMenuInactive;
        else if (this.layoutMode === 'overlay')
          return this.overlayMenuActive;
      }

      return true;
    }
  },
  computed: {
    containerClass() {
      return ['layout-wrapper', {
        'layout-overlay': this.layoutMode === 'overlay',
        'layout-static': this.layoutMode === 'static',
        'layout-static-sidebar-inactive': this.staticMenuInactive && this.layoutMode === 'static',
        'layout-overlay-sidebar-active': this.overlayMenuActive && this.layoutMode === 'overlay',
        'layout-mobile-sidebar-active': this.mobileMenuActive,
        'p-input-filled': this.$primevue.config.inputStyle === 'filled',
        'p-ripple-disabled': this.$primevue.config.ripple === false
      }];
    },
    logo() {
      return (this.$appState.darkTheme) ? "images/logo-white.svg" : "images/logo.svg";
    }
  },
  beforeUpdate() {
    if (this.mobileMenuActive)
      this.addClass(document.body, 'body-overflow-hidden');
    else
      this.removeClass(document.body, 'body-overflow-hidden');
  },
  components: {
    'AppTopBar': AppTopBar,
    'AppMenu': AppMenu,
    'AppFooter': AppFooter,
  }
}
</script>

<style lang="scss">
.carousel-image::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
  /* Ajusta el valor alpha según la opacidad deseada */
  z-index: 1;
  /* Asegura que el fondo oscuro esté sobre la imagen */
}

.im {

  width: 100% !important;
  height: 100% !important;

}

.float {
  position: fixed;
  width: 60px;
  height: 56px;
  bottom: 22px;
  right: 18px;
  background-color: #25d366;
  color: #FFF;
  border-radius: 50px;
  text-align: center;
  font-size: 30px;
  /* box-shadow: 2px 2px 3px #999; */
  z-index: 100;
}

.my-float {
  margin-top: 16px;
}

body {
  background-color: #EEE9D7 //background-color: black // background-repeat: repeat;
    // background-image: linear-gradient(180deg, rgba(0, 0, 0, 0.663) 0%, rgba(0, 0, 0, 0.664) 35%, rgba(0, 0, 0, 0.666) 100%), url(/public/images/Rutas/ruta_jardin.jpg) !important;

}



@import './App.scss';



@media screen and (max-width : 425px) {


  .wrapper {
    display: flex !important;
    flex-direction: column !important;
    min-height: 100vh !important;
    justify-content: space-between !important;
    padding: 2rem 2rem 2rem 4rem !important;
    transition: margin-left 0.2s !important;
    padding-left: 0rem !important;
    padding-right: 0rem !important;
  }



}
</style>
