


import { defineStore } from 'pinia'

export const useStore = defineStore('Marketplace', () => {

  const state = reactive({
   
  });

 

  const clearUser =()=>{
    
  }



  const logout =()=>{
   
  }

  return {
   
    
  }

}, {persist: {
    storage: persistedState.localStorage,
  }},
)

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useStore, import.meta.hot));
}