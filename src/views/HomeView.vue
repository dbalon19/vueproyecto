<template>
  <v-container>
    <v-row>
      <!-- Columna izquierda -->
      <v-col cols="12" sm="2">
        <v-sheet rounded="lg" min-height="268">
          <!-- Espacio lateral izquierdo -->
        </v-sheet>
      </v-col>

      <!-- Columna central -->
      <v-col cols="12" sm="8">
        <v-sheet
          min-height="70vh"
          rounded="lg"
          class="pa-4"
        >
          <!-- Barra para agregar tarjeta -->
          <v-row class="mb-4">
            <v-col cols="9">
              <v-text-field
                v-model="newCardTitle"
                label="Nueva tarjeta"
                outlined
                dense
                :disabled="isLoading"
              ></v-text-field>
            </v-col>
            <v-col cols="3" class="d-flex align-center">
              <v-btn
                color="primary"
                @click="addCardHandler"
                :disabled="!newCardTitle || isLoading"
                :loading="isLoading"
              >
                <v-icon left>mdi-plus</v-icon>
                Agregar
              </v-btn>
            </v-col>
          </v-row>

          <!-- Indicador de carga -->
          <v-progress-linear
            v-if="isLoading && cards.length === 0"
            indeterminate
            color="primary"
            class="mb-4"
          ></v-progress-linear>

          <!-- Mensaje cuando no hay tarjetas -->
          <v-alert
            v-if="!isLoading && cards.length === 0"
            type="info"
            outlined
            class="mb-4"
          >
            No hay tarjetas disponibles. Agrega una nueva tarjeta usando el campo de arriba.
          </v-alert>

          <!-- Tarjetas dinámicas -->
          <div class="d-flex flex-wrap justify-center align-start">
            <v-card
              v-for="card in cards"
              :key="card.id"
              class="ma-4"
              max-width="344"
              outlined
            >
              <v-list-item three-line>
                <v-list-item-content>
                  <div class="text-overline mb-4">SOBRELÍNEA</div>
                  <v-list-item-title class="text-h5 mb-1">
                    {{ card.title }}
                  </v-list-item-title>
                  <v-list-item-subtitle>
                    Galgo divisivamente hola fríamente cariñosamente
                  </v-list-item-subtitle>
                </v-list-item-content>

                <v-list-item-avatar tile size="80" color="grey"></v-list-item-avatar>
              </v-list-item>

              <v-card-actions>
                <v-btn
                  outlined
                  rounded
                  text
                  color="blue"
                  @click="openEditDialog(card)"
                  :disabled="isLoading"
                >
                  <v-icon left small>mdi-pencil</v-icon>
                  Editar
                </v-btn>
                <v-spacer></v-spacer>
                <v-btn
                  outlined
                  rounded
                  text
                  color="red"
                  @click="removeCardHandler(card.id)"
                  :disabled="isLoading"
                >
                  <v-icon left small>mdi-delete</v-icon>
                  Eliminar
                </v-btn>
              </v-card-actions>
            </v-card>
          </div>

          <!-- Diálogo para editar -->
          <v-dialog v-model="editDialog" max-width="500px">
            <v-card>
              <v-card-title>
                <span class="text-h5">Editar Tarjeta</span>
              </v-card-title>
              <v-card-text>
                <v-container>
                  <v-row>
                    <v-col cols="12">
                      <v-text-field
                        v-model="editedCard.title"
                        label="Título"
                        outlined
                        dense
                      ></v-text-field>
                    </v-col>
                  </v-row>
                </v-container>
              </v-card-text>
              <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn
                  color="grey darken-1"
                  text
                  @click="closeEditDialog"
                >
                  Cancelar
                </v-btn>
                <v-btn
                  color="primary"
                  @click="saveEdit"
                  :disabled="!editedCard.title"
                  :loading="isLoading"
                >
                  Guardar
                </v-btn>
              </v-card-actions>
            </v-card>
          </v-dialog>
        </v-sheet>
      </v-col>

      <!-- Columna derecha -->
      <v-col cols="12" sm="2">
        <v-sheet rounded="lg" min-height="268">
          <!-- Espacio lateral derecho -->
        </v-sheet>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'

export default {
  name: 'HomeView',

  data: () => ({
    newCardTitle: '',
    editDialog: false,
    editedCard: {
      id: null,
      title: '',
    },
  }),

  computed: {
    ...mapGetters(['allCards', 'isLoading']),
    cards() {
      return this.allCards
    }
  },

  async mounted() {
    // Cargar tarjetas desde Firebase al montar el componente
    await this.fetchCards()
  },

  methods: {
    ...mapActions(['fetchCards', 'addCard', 'updateCard', 'removeCard']),

    async addCardHandler() {
      if (!this.newCardTitle) return
      
      try {
        await this.addCard({ title: this.newCardTitle })
        this.newCardTitle = ''
        // Mostrar mensaje de éxito
        console.log('✓ Tarjeta agregada exitosamente')
      } catch (error) {
        console.error('Error completo:', error)
        console.error('Código de error:', error.code)
        console.error('Mensaje:', error.message)
        
        // Mensaje más específico
        let mensaje = 'Error al agregar la tarjeta.'
        if (error.code === 'permission-denied') {
          mensaje = 'Error: Permisos denegados. Verifica las reglas de seguridad en Firebase.'
        } else if (error.code === 'unavailable') {
          mensaje = 'Error: No se puede conectar a Firebase. Verifica tu conexión.'
        }
        alert(mensaje + '\nRevisa la consola para más detalles.')
      }
    },

    async removeCardHandler(id) {
      if (confirm('¿Estás seguro de que deseas eliminar esta tarjeta?')) {
        try {
          await this.removeCard(id)
        } catch (error) {
          console.error('Error al eliminar tarjeta:', error)
          alert('Error al eliminar la tarjeta. Intenta nuevamente.')
        }
      }
    },

    openEditDialog(card) {
      this.editedCard = { ...card }
      this.editDialog = true
    },

    closeEditDialog() {
      this.editDialog = false
      this.editedCard = { id: null, title: '' }
    },

    async saveEdit() {
      if (!this.editedCard.title) return

      try {
        await this.updateCard({
          id: this.editedCard.id,
          title: this.editedCard.title
        })
        this.closeEditDialog()
      } catch (error) {
        console.error('Error al actualizar tarjeta:', error)
        alert('Error al actualizar la tarjeta. Intenta nuevamente.')
      }
    },
  },
}
</script>
