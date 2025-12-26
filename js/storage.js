// Utilitários para localStorage (opcional - já está no app.js)

const Storage = {
  // Salvar dados
  save: (key, data) => {
    try {
      localStorage.setItem(key, JSON.stringify(data));
      return true;
    } catch (e) {
      console.error('Erro ao salvar:', e);
      return false;
    }
  },

  // Carregar dados
  load: (key) => {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      console.error('Erro ao carregar:', e);
      return null;
    }
  },

  // Remover dados
  remove: (key) => {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (e) {
      console.error('Erro ao remover:', e);
      return false;
    }
  },

  // Limpar tudo
  clear: () => {
    try {
      localStorage.clear();
      return true;
    } catch (e) {
      console.error('Erro ao limpar:', e);
      return false;
    }
  }
};