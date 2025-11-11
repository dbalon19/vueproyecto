import Vue from 'vue'
import Vuex from 'vuex'
import { db } from '../Firebase'
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore'

Vue.use(Vuex)

export default new Vuex.Store({
  state: {
    cards: [],
    panelData: [],
    loading: false,
    error: null
  },
  getters: {
    allCards: state => state.cards,
    allPanelData: state => state.panelData,
    isLoading: state => state.loading,
    getError: state => state.error
  },
  mutations: {
    SET_CARDS(state, cards) {
      state.cards = cards
    },
    ADD_CARD(state, card) {
      state.cards.push(card)
    },
    UPDATE_CARD(state, updatedCard) {
      const index = state.cards.findIndex(card => card.id === updatedCard.id)
      if (index !== -1) {
        Vue.set(state.cards, index, updatedCard)
      }
    },
    REMOVE_CARD(state, cardId) {
      state.cards = state.cards.filter(card => card.id !== cardId)
    },
    SET_PANEL_DATA(state, panels) {
      state.panelData = panels
    },
    ADD_PANEL(state, panel) {
      state.panelData.push(panel)
    },
    UPDATE_PANEL(state, updatedPanel) {
      const index = state.panelData.findIndex(panel => panel.id === updatedPanel.id)
      if (index !== -1) {
        Vue.set(state.panelData, index, updatedPanel)
      }
    },
    REMOVE_PANEL(state, panelId) {
      state.panelData = state.panelData.filter(panel => panel.id !== panelId)
    },
    SET_LOADING(state, status) {
      state.loading = status
    },
    SET_ERROR(state, error) {
      state.error = error
    }
  },
  actions: {
    // Acciones para TARJETAS (Cards)
    async fetchCards({ commit }) {
      commit('SET_LOADING', true)
      commit('SET_ERROR', null)
      try {
        const querySnapshot = await getDocs(collection(db, 'cards'))
        const cards = []
        querySnapshot.forEach((doc) => {
          cards.push({ id: doc.id, ...doc.data() })
        })
        commit('SET_CARDS', cards)
      } catch (error) {
        console.error('Error al obtener tarjetas:', error)
        commit('SET_ERROR', error.message)
      } finally {
        commit('SET_LOADING', false)
      }
    },
    async addCard({ commit }, cardData) {
      commit('SET_LOADING', true)
      commit('SET_ERROR', null)
      try {
        const docRef = await addDoc(collection(db, 'cards'), cardData)
        const newCard = { id: docRef.id, ...cardData }
        commit('ADD_CARD', newCard)
        return newCard
      } catch (error) {
        console.error('Error al agregar tarjeta:', error)
        commit('SET_ERROR', error.message)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },
    async updateCard({ commit }, { id, title }) {
      commit('SET_LOADING', true)
      commit('SET_ERROR', null)
      try {
        const cardRef = doc(db, 'cards', id)
        await updateDoc(cardRef, { title })
        commit('UPDATE_CARD', { id, title })
      } catch (error) {
        console.error('Error al actualizar tarjeta:', error)
        commit('SET_ERROR', error.message)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },
    async removeCard({ commit }, cardId) {
      commit('SET_LOADING', true)
      commit('SET_ERROR', null)
      try {
        await deleteDoc(doc(db, 'cards', cardId))
        commit('REMOVE_CARD', cardId)
      } catch (error) {
        console.error('Error al eliminar tarjeta:', error)
        commit('SET_ERROR', error.message)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },

    // Acciones para PANELES (Expansion Panels)
    async fetchPanelData({ commit }) {
      commit('SET_LOADING', true)
      commit('SET_ERROR', null)
      try {
        const querySnapshot = await getDocs(collection(db, 'panels'))
        const panels = []
        querySnapshot.forEach((doc) => {
          panels.push({ id: doc.id, ...doc.data() })
        })
        commit('SET_PANEL_DATA', panels)
      } catch (error) {
        console.error('Error al obtener paneles:', error)
        commit('SET_ERROR', error.message)
      } finally {
        commit('SET_LOADING', false)
      }
    },
    async addPanel({ commit }, panelData) {
      commit('SET_LOADING', true)
      commit('SET_ERROR', null)
      try {
        const docRef = await addDoc(collection(db, 'panels'), panelData)
        const newPanel = { id: docRef.id, ...panelData }
        commit('ADD_PANEL', newPanel)
        return newPanel
      } catch (error) {
        console.error('Error al agregar panel:', error)
        commit('SET_ERROR', error.message)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },
    async updatePanel({ commit }, { id, titulo, contenido }) {
      commit('SET_LOADING', true)
      commit('SET_ERROR', null)
      try {
        const panelRef = doc(db, 'panels', id)
        await updateDoc(panelRef, { titulo, contenido })
        commit('UPDATE_PANEL', { id, titulo, contenido })
      } catch (error) {
        console.error('Error al actualizar panel:', error)
        commit('SET_ERROR', error.message)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },
    async removePanel({ commit }, panelId) {
      commit('SET_LOADING', true)
      commit('SET_ERROR', null)
      try {
        await deleteDoc(doc(db, 'panels', panelId))
        commit('REMOVE_PANEL', panelId)
      } catch (error) {
        console.error('Error al eliminar panel:', error)
        commit('SET_ERROR', error.message)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    }
  },
  modules: {
  }
})
