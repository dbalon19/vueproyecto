<template>
  <v-app id="inspire">
    <!-- Barra superior -->
    <v-app-bar app color="white" flat>
      <v-avatar
        :color="$vuetify.breakpoint.smAndDown ? 'grey darken-1' : 'transparent'"
        size="32"
      ></v-avatar>

      <v-tabs centered class="ml-n9" color="grey darken-1" v-model="currentTab">
        <v-tab v-for="(link, index) in links" :key="index" @click="navigateTo(link.route)">
          {{ link.name }}
        </v-tab>
      </v-tabs>

      <v-avatar
        class="hidden-sm-and-down"
        color="grey darken-1 shrink"
        size="32"
      ></v-avatar>
    </v-app-bar>

    <!-- Contenido principal -->
    <v-main class="grey lighten-3">
      <router-view></router-view>
    </v-main>
  </v-app>
</template>

<script>
export default {
  data: () => ({
    currentTab: 0,
    links: [
      { name: 'Dashboard', route: '/' },
      { name: 'Messages', route: '/about' },
      { name: 'EXAMEN', route: '/examen' }
    ],
    newCardTitle: '',
    cards: [
      { id: 1, title: 'Sistemas programables' },
      { id: 2, title: 'Programacon web' },
      { id: 3, title: 'Taller de investigación' },
      { id: 4, title: 'Desarrollo y servicios web' },
      { id: 5, title: 'Servicio social' },
    ],
    editDialog: false,
    editedCard: {
      id: null,
      title: '',
    },
  }),
  methods: {
    navigateTo(route) {
      if (this.$route.path !== route) {
        this.$router.push(route)
      }
    },
    addCard() {
      const newId = this.cards.length ? Math.max(...this.cards.map(c => c.id)) + 1 : 1
      this.cards.push({ id: newId, title: this.newCardTitle })
      this.newCardTitle = ''
    },
    removeCard(id) {
      this.cards = this.cards.filter(card => card.id !== id)
    },
    openEditDialog(card) {
      this.editedCard = { ...card }
      this.editDialog = true
    },
    closeEditDialog() {
      this.editDialog = false
      this.editedCard = { id: null, title: '' }
    },
    saveEdit() {
      const index = this.cards.findIndex(card => card.id === this.editedCard.id)
      if (index !== -1) {
        this.cards[index].title = this.editedCard.title
      }
      this.closeEditDialog()
    },
  },
}
</script>

<style scoped>

</style>