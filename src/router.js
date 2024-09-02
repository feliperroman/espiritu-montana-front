import { createRouter, createWebHashHistory } from 'vue-router';
import App from './App.vue';

const routes = [
    {
      path: '/',
      name: 'app',
      component: App,
      children: [
        {
          path: '/',
          name: 'dashboard',
          component: () => import('./views/DashboardView.vue'),
          // meta: {
          //     requiresAuth: false,
          //     isTradeUser: true,
  
          // }
        },
        {
          path: '/verprereserva',
          name: 'verprereserva',
          component: () => import('./views/seePrebook.vue')
        },
        {
          path: '/explorar-rutas',
          name: 'explorar-rutas', // Cambiado de '/rutas'
          component: () => import('./views/RoutesView.vue')
        },
        {
          path: '/galeria-fotos',
          name: 'galeria-fotos', // Cambiado de '/gallery'
          component: () => import('./views/Gallery.vue')
        },
        {
          path: '/detalles-ruta/:name', // Cambiado de '/verRuta/:id'
          name: 'detalles-ruta', 
          component: () => import('./views/SeeRouteView.vue'),
          props: route => ({ nombreRuta: route.params.nombreRuta }) // Para pasar el nombre de la ruta
        },
        {
          path: '/quienesSomos',
          name: 'quienesSomos',
          component: () => import('./views/QuieneSomosView.vue')
        },
        {
          path: '/dashboardAdmin',
          name: 'dashboardAdmin',
          component: () => import('./views/DashboardAdmin.vue'),
          meta: {
            requiresAuth: true,
          }
        },
        {
          path: '/admin/gestionar-rutas', // Cambiado de '/rutasAdmin'
          name: 'gestionar-rutas',
          component: () => import('./views/AllRoutesAdmin.vue'),
          meta: {
            requiresAuth: true,
          }
        },
        {
          path: '/admin/nueva-ruta', // Cambiado de '/crearRuta'
          name: 'crearRuta',
          component: () => import('./views/CreateRoute.vue'),
          meta: {
            requiresAuth: true,
          }
        },
        {
          path: '/admin/gestionar-clientes', // Cambiado de '/verClientes'
          name: 'gestionar-clientes',
          component: () => import('./views/AllClientsAdmin.vue'),
          meta: {
            requiresAuth: true,
          }
        },
        {
          path: '/admin/nuevo-cliente', // Cambiado de '/crearCliente'
          name: 'crearCliente',
          component: () => import('./views/CreateClientAdmin.vue'),
          meta: {
            requiresAuth: true,
          }
        },
        {
          path: '/admin/moderar-comentarios', // Cambiado de '/verComentarios'
          name: 'moderar-comentarios',
          component: () => import('./views/seeComments.vue'),
          meta: {
            requiresAuth: true,
          }
        },
        {
          path: '/admin/gestionar-imagenes', // Cambiado de '/verImagenes'
          name: 'gestionar-imagenes',
          component: () => import('./views/seeImages.vue'),
          meta: {
            requiresAuth: true,
          }
        },
        {
          path: '/admin/gestionar-videos', // Cambiado de '/verVideos'
          name: 'gestionar-videos',
          component: () => import('./views/seeVideos.vue'),
          meta: {
            requiresAuth: true,
          }
        },
        {
          path: '/admin/gestionar-media', // Cambiado de '/media'
          name: 'gestionar-media',
          component: () => import('./views/MediaAdmin.vue'),
          meta: {
            requiresAuth: true,
          }
        },
        {
          path: '/proceso-pago', // Cambiado de '/payment'
          name: 'proceso-pago',
          component: () => import('./views/Payment.vue')
        },
      ]
    },
    {
      path: '/loginAdmin', // Cambiado de '/loginAdmin'
      name: 'loginAdmin',
      component: () => import('./views/Login.vue')
    },
    // {
    //     path: '/login',
    //     name: 'login',
    //     component: () => import('./pages/Login.vue')
    // }
  ];

const router = createRouter({
    history: createWebHashHistory(),
    routes,
});

 router.beforeEach(async (to, from, next) => {
    if (to.matched.some(record => record.meta.requiresAuth)) {
        //Authentication Check
        const token = localStorage.getItem('tkn');
        const rol = localStorage.getItem('rol')

        if (token && rol === 'admin') {
            //Check if token is valid
            return next()
        }
        return next('/loginAdmin')
    }

    
    next()
//     if (to.matched.some(record => record.meta.requireRole)) {
//         //Authentication Check
//         const token = localStorage.getItem('token')
//         const role = localStorage.getItem('roleUser')

//         if (token) {
//             //Check if token is valid
//             if (role == 'DEVELOPER' || role == 'ANALYTIC_ADMIN') {

//                 return next()
//             }
//             return next('/notfoundRole')
//         }
//         return next('/login')

//     }


//     if (to.matched.some(record => record.meta.noTradeUser)) {
//         const token = localStorage.getItem('token')
//         const role = localStorage.getItem('roleUser')

//         if (token) {
//             //Check if token is valid
//             if (role == 'TRADE_USER') {
//                 return next('/notfoundRole');
//             }
//             return next();
//         }
//         return next('/login')

//     }

//     if (to.matched.some(record => record.meta.isTradeUser)) {
//         const token = localStorage.getItem('token')
//         const role = localStorage.getItem('roleUser')

//         if (token) {
//             //Check if token is valid
//             if (role == 'TRADE_USER') {
//                 return next('/crearPqc');
//             }
//             return next();
//         }
//         return next('/login')

//     }

//     next()

 })

export default router;
