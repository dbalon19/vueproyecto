<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" md="8">
        <h1 class="text-h3 text-center mb-6">EXAMEN</h1>
        
        <!-- Formulario para agregar nuevo panel -->
        <v-card class="mb-6" outlined>
          <v-card-title class="pb-2">
            <v-icon left color="primary">mdi-plus-circle</v-icon>
            Agregar Nuevo Panel
          </v-card-title>
          <v-card-text>
            <v-row>
              <v-col cols="12">
                <v-text-field
                  v-model="newPanel.titulo"
                  label="Título del Panel"
                  outlined
                  dense
                  :disabled="isLoading"
                  placeholder="Ej: Sistemas Programables"
                ></v-text-field>
              </v-col>
              <v-col cols="12">
                <v-textarea
                  v-model="newPanel.contenido"
                  label="Contenido del Panel"
                  outlined
                  rows="4"
                  :disabled="isLoading"
                  placeholder="Describe el contenido del panel..."
                ></v-textarea>
              </v-col>
            </v-row>
          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn
              color="primary"
              @click="addPanelHandler"
              :disabled="!newPanel.titulo || !newPanel.contenido || isLoading"
              :loading="isLoading"
            >
              <v-icon left>mdi-content-save</v-icon>
              Guardar Panel
            </v-btn>
          </v-card-actions>
        </v-card>

        <!-- Indicador de carga -->
        <v-progress-linear
          v-if="isLoading && panelData.length === 0"
          indeterminate
          color="primary"
          class="mb-4"
        ></v-progress-linear>

        <!-- Mensaje cuando no hay paneles -->
        <v-alert
          v-if="!isLoading && panelData.length === 0"
          type="info"
          outlined
          class="mb-4"
        >
          No hay paneles disponibles. Usa el formulario de arriba para agregar el primero.
        </v-alert>
        
        <!-- Expansion Panels -->
        <v-expansion-panels v-if="panelData.length > 0">
          <v-expansion-panel
            v-for="(item, i) in panelData"
            :key="i"
          >
            <v-expansion-panel-header>
              <div class="d-flex align-center">
                <v-icon left color="primary" small>mdi-book-open-variant</v-icon>
                {{ item.titulo }}
              </div>
            </v-expansion-panel-header>
            <v-expansion-panel-content>
              <p class="mb-4">{{ item.contenido }}</p>
              
              <!-- Botones de acción para cada panel -->
              <v-divider class="mb-3"></v-divider>
              <div class="d-flex justify-end">
                <v-btn
                  small
                  outlined
                  color="blue"
                  @click="openEditPanelDialog(item)"
                  :disabled="isLoading"
                  class="mr-2"
                >
                  <v-icon left small>mdi-pencil</v-icon>
                  Editar
                </v-btn>
                <v-btn
                  small
                  outlined
                  color="red"
                  @click="removePanelHandler(item.id)"
                  :disabled="isLoading"
                >
                  <v-icon left small>mdi-delete</v-icon>
                  Eliminar
                </v-btn>
              </div>
            </v-expansion-panel-content>
          </v-expansion-panel>
        </v-expansion-panels>

        <!-- Diálogo para editar panel -->
        <v-dialog v-model="editDialog" max-width="600px">
          <v-card>
            <v-card-title>
              <span class="text-h5">Editar Panel</span>
            </v-card-title>
            <v-card-text>
              <v-container>
                <v-row>
                  <v-col cols="12">
                    <v-text-field
                      v-model="editedPanel.titulo"
                      label="Título"
                      outlined
                      dense
                    ></v-text-field>
                  </v-col>
                  <v-col cols="12">
                    <v-textarea
                      v-model="editedPanel.contenido"
                      label="Contenido"
                      outlined
                      rows="6"
                    ></v-textarea>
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
                @click="saveEditPanel"
                :disabled="!editedPanel.titulo || !editedPanel.contenido"
                :loading="isLoading"
              >
                Guardar
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'

export default {
  name: 'ExamenView',

  data: () => ({
    newPanel: {
      titulo: '',
      contenido: ''
    },
    editDialog: false,
    editedPanel: {
      id: null,
      titulo: '',
      contenido: ''
    }
  }),

  computed: {
    ...mapGetters(['allPanelData', 'isLoading']),
    panelData() {
      return this.allPanelData
    }
  },

  async mounted() {
    // Cargar paneles desde Firebase al montar el componente
    await this.fetchPanelData()
  },

  methods: {
    ...mapActions(['fetchPanelData', 'addPanel', 'updatePanel', 'removePanel']),

    async addPanelHandler() {
      if (!this.newPanel.titulo || !this.newPanel.contenido) return
      
      try {
        await this.addPanel({
          titulo: this.newPanel.titulo,
          contenido: this.newPanel.contenido
        })
        
        // Limpiar el formulario
        this.newPanel.titulo = ''
        this.newPanel.contenido = ''
        
        console.log('✓ Panel agregado exitosamente')
      } catch (error) {
        console.error('Error completo:', error)
        console.error('Código de error:', error.code)
        console.error('Mensaje:', error.message)
        
        let mensaje = 'Error al agregar el panel.'
        if (error.code === 'permission-denied') {
          mensaje = 'Error: Permisos denegados. Verifica las reglas de seguridad en Firebase.'
        } else if (error.code === 'unavailable') {
          mensaje = 'Error: No se puede conectar a Firebase. Verifica tu conexión.'
        }
        alert(mensaje + '\nRevisa la consola para más detalles.')
      }
    },

    async removePanelHandler(id) {
      if (confirm('¿Estás seguro de que deseas eliminar este panel?')) {
        try {
          await this.removePanel(id)
          console.log('✓ Panel eliminado exitosamente')
        } catch (error) {
          console.error('Error al eliminar panel:', error)
          alert('Error al eliminar el panel. Intenta nuevamente.')
        }
      }
    },

    openEditPanelDialog(panel) {
      this.editedPanel = { ...panel }
      this.editDialog = true
    },

    closeEditDialog() {
      this.editDialog = false
      this.editedPanel = { id: null, titulo: '', contenido: '' }
    },

    async saveEditPanel() {
      if (!this.editedPanel.titulo || !this.editedPanel.contenido) return

      try {
        await this.updatePanel({
          id: this.editedPanel.id,
          titulo: this.editedPanel.titulo,
          contenido: this.editedPanel.contenido
        })
        this.closeEditDialog()
        console.log('✓ Panel actualizado exitosamente')
      } catch (error) {
        console.error('Error al actualizar panel:', error)
        alert('Error al actualizar el panel. Intenta nuevamente.')
      }
    }
  }
}
</script>

<style scoped>
.text-h3 {
  color: #1976d2;
  font-weight: bold;
}
</style>
