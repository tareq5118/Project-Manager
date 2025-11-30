// // src/plugins/vuetify.js
// import 'vuetify/styles'
// import { createVuetify } from 'vuetify'
// import { aliases, mdi } from 'vuetify/iconsets/mdi'

// const vuetify = createVuetify({
//   theme: {
//     defaultTheme: 'light',
//     themes: {
//       light: {
//         dark: false,
//         colors: {
//           primary: '#1976D2',
//           secondary: '#26A69A',
//           error: '#E53935',
//           success: '#43A047',
//           background: '#F5F5F5',
//         },
//       },
//       dark: {
//         dark: true,
//         colors: {
//           primary: '#2196F3',
//           secondary: '#26A69A',
//           error: '#EF5350',
//           success: '#66BB6A',
//           background: '#121212',
//         },
//       },
//     },
//   },
//   icons: {
//     defaultSet: 'mdi',
//     aliases,
//     sets: { mdi },
//   },
// })

// export default vuetify
/**
 * plugins/vuetify.js
 *
 * Framework documentation: https://vuetifyjs.com`
 */

// Styles
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

// Composables
import { createVuetify } from 'vuetify'

import colors from 'vuetify/util/colors'

const currentTheme = localStorage.getItem('theme') || 'light'

import i18n from './i18n'
import { useI18n } from 'vue-i18n'

import { createVueI18nAdapter } from 'vuetify/locale/adapters/vue-i18n'


// https://vuetifyjs.com/en/introduction/why-vuetify/#feature-guides
export default createVuetify({
  locale: {
    adapter: createVueI18nAdapter({ i18n, useI18n })
  },
  theme: {
    
    defaultTheme: currentTheme,
    themes: {
      global: {
        variables: {
          'body-font-family': '"Poppins", "Cairo", sans-serif',
        }
      },
      light: {
        dark: false,
        colors: {
          background: '#fafafa',
          surface: '#fff',
          primary: '#6200EE',
          'primary-darken-1': '#3700B3',
          secondary: '#03DAC6',
          'secondary-darken-1': '#018786',
          error: '#B00020',
          info: '#2196F3',
          success: '#4CAF50',
          warning: '#FB8C00',
        },

        variables: {
          'body-font-family': '"Poppins", "Cairo", sans-serif',
        }
      },
      dark: {
        dark: true,
        colors: {
          background: '#121212',
          surface: '#121212',
          primary: '#BB86FC',
          'primary-darken-1': '#3700B3',
          secondary: '#03DAC6',
          'secondary-darken-1': '#03DAC6',
          error: '#CF6679',
          info: '#2196F3',
          success: '#4CAF50',
          warning: '#FB8C00',
        },
      },
    }
  },
})
