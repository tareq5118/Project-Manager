<!-- src/layouts/MainLayout.vue -->
<template>
  <v-app id="app">
    <!-- Sidebar -->
    <v-navigation-drawer
      v-model="drawer"
      :permanent="isDesktop"
      app
      width="260"
      class="pa-2"
      elevation="1"
    >
      <v-list-item two-line class="py-4">
        <v-list-item-avatar>
          <v-icon size="36" color="primary">mdi-format-list-checks</v-icon>
        </v-list-item-avatar>

        <v-list-item-content>
          <v-list-item-title class="font-weight-bold">{{ $t('appTitle') }}</v-list-item-title>
          <v-list-item-subtitle class="text--secondary">{{ $t('appSubtitle') }}</v-list-item-subtitle>
        </v-list-item-content>
      </v-list-item>

      <v-divider class="my-2" />

      <v-list nav dense>
        <v-list-item
          v-for="item in items"
          :key="item.to"
          :to="item.to"
          router
          link
          :active-class="'v-item--active'"
          @click="onNavClick"
        >
          <v-list-item-icon><v-icon>{{ item.icon }}</v-icon></v-list-item-icon>
          <v-list-item-content>
            <v-list-item-title>{{ $t(item.title) }}</v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </v-list>

      <v-spacer />

     
    </v-navigation-drawer>

    <!-- Topbar -->
    <v-app-bar app dense elevate-on-scroll flat>
      <v-btn icon @click.stop="drawer = !drawer" class="mr-2" v-if="!isDesktop">
        <v-icon>mdi-menu</v-icon>
      </v-btn>

      <v-toolbar-title class="text-h6">{{ pageTitle }}</v-toolbar-title>

      <v-spacer />

      <!-- Theme toggle -->
      <v-tooltip bottom>
        <template #activator="{ on, attrs }">
          <v-btn icon v-bind="attrs" v-on="on" @click="toggleTheme" :title="$t('navbar.toggleTheme')">
            <v-icon>{{ isDark ? 'mdi-weather-night' : 'mdi-white-balance-sunny' }}</v-icon>
          </v-btn>
        </template>
        <span>{{ isDark ? $t('dark') : $t('light') }}</span>
      </v-tooltip>

      <!-- Language toggle -->
      <v-btn outlined dense small class="mx-2" @click="toggleLanguage" :title="$t('toggleLang')">
        <v-icon left small>mdi-translate</v-icon>
        {{ nextLangLabel }}
      </v-btn>

      <!-- User Menu -->
      <v-menu offset-y>
        <template #activator="{ props }">
          <v-btn text v-bind="props" class="d-flex align-center">
            <v-avatar size="32" class="mr-2">
              <v-icon large>mdi-account-circle</v-icon>
            </v-avatar>
            <span class="mr-2">{{ userName }}</span>
            <v-icon>mdi-chevron-down</v-icon>
          </v-btn>
        </template>

        <v-list>
          <v-list-item @click="goProfile">
            <v-list-item-title>{{ $t('profile') }}</v-list-item-title>
          </v-list-item>
          <v-list-item @click="confirmLogout" class="red--text">
            <v-list-item-title>{{ $t('logout') }}</v-list-item-title>
          </v-list-item>
        </v-list>
      </v-menu>
    </v-app-bar>

    <!-- main content -->
    <v-main>
      <v-container fluid class="pa-4">
        <router-view />
      </v-container>
    </v-main>

    <!-- Logout confirmation dialog -->
    <v-dialog v-model="logoutDialog" max-width="420">
      <v-card>
        <v-card-title class="text-h6">{{ $t('logoutTitle') }}</v-card-title>
        <v-card-text>{{ $t('logoutText') }}</v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn text @click="logoutDialog = false">{{ $t('cancel') }}</v-btn>
          <v-btn color="error" @click="logout" dark>{{ $t('logout') }}</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-app>
</template>

<script>
import { useAuthStore } from '@/stores/authStore' // تأكد مسار الـ store لديك

export default {
  name: 'MainLayout',
  data() {
    return {
      drawer: true,
      logoutDialog: false,
      isDark: (localStorage.getItem('theme') || 'light') === 'dark',
    }
  },
  computed: {
    userName() {
      const auth = useAuthStore()
      return auth.user?.name || auth.user?.email || this.$t('guest')
    },
   
    pageTitle() {
      return this.$t('dashboard')
    },
    nextLangLabel() {
      return this.$i18n?.locale === 'ar' ? 'EN' : 'ع'
    },
    items() {
      return [
        { icon: 'mdi-folder-open', title: 'projects', to: '/ProjectDashboardApi' },
        { icon: 'mdi-chart-bar', title: 'analytics', to: '/Dashboard' },
        { icon: 'mdi-account-group', title: 'users', to: '/invitationsPage' },
        { icon: 'mdi-cog', title: 'settings', to: '/profile' }
      ]
    }
  },
  methods: {
   

    goProfile() {
      this.$router.push('/profile').catch(()=>{})
    },

    confirmLogout() {
      this.logoutDialog = true
    },

    logout() {
      const auth = useAuthStore()
      auth.clearToken()
      this.logoutDialog = false
      this.$router.push('/Login').catch(()=>{})
    },

    toggleLanguage() {
      const newLocale = this.$i18n.locale === 'ar' ? 'en' : 'ar'
      this.$i18n.locale = newLocale
      document.documentElement.lang = newLocale
      document.documentElement.dir = newLocale === 'ar' ? 'rtl' : 'ltr'
      localStorage.setItem('locale', newLocale)
      window.dispatchEvent(new CustomEvent('locale-changed', { detail: { locale: newLocale } }))
    },

    toggleTheme() {
      this.isDark = !this.isDark
      localStorage.setItem('theme', this.isDark ? 'dark' : 'light')
      if (this.isDark) document.body.classList.add('theme--dark')
      else document.body.classList.remove('theme--dark')
      window.dispatchEvent(new CustomEvent('theme-changed', { detail: { dark: this.isDark } }))
    }
  },
  mounted() {
    const locale = localStorage.getItem('locale')
    if (locale && this.$i18n && this.$i18n.locale !== locale) {
      this.$i18n.locale = locale
      document.documentElement.lang = locale
      document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr'
    }
    const theme = localStorage.getItem('theme') || 'light'
    if (theme === 'dark') document.body.classList.add('theme--dark')
    else document.body.classList.remove('theme--dark')

    window.addEventListener('resize', this.handleResize)
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.handleResize)
  },
  methods: {
    handleResize() {
      this.drawer = this.drawer
    },
    onNavClick() {
      if (!this.isDesktop) this.drawer = false
    },
    goProfile() {
      this.$router.push('/profile').catch(()=>{})
    },
    confirmLogout() {
      this.logoutDialog = true
    },
    logout() {
      const auth = useAuthStore()
      auth.clearToken()
      this.logoutDialog = false
      this.$router.push('/login').catch(()=>{})
    },
    toggleLanguage() {
      const newLocale = this.$i18n.locale === 'ar' ? 'en' : 'ar'
      this.$i18n.locale = newLocale
      document.documentElement.lang = newLocale
      document.documentElement.dir = newLocale === 'ar' ? 'rtl' : 'ltr'
      localStorage.setItem('locale', newLocale)
      window.dispatchEvent(new CustomEvent('locale-changed', { detail: { locale: newLocale } }))
    },
    toggleTheme() {
      this.isDark = !this.isDark
      localStorage.setItem('theme', this.isDark ? 'dark' : 'light')
      if (this.isDark) document.body.classList.add('theme--dark')
      else document.body.classList.remove('theme--dark')
      window.dispatchEvent(new CustomEvent('theme-changed', { detail: { dark: this.isDark } }))
    }
  }
}
</script>

<style scoped>
.v-item--active {
  background: rgba(25, 118, 210, 0.08);
  border-radius: 6px;
}
.v-toolbar-title {
  min-width: 220px;
}
#app {
  min-height: 100vh;
}
.v-main {
  background: var(--v-background-base);
}
</style>
