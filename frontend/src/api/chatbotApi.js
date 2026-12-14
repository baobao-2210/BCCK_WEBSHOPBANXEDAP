import axiosClient from './axiosClient'

export const chatbotApi = {
  sendMessage: (payload) => axiosClient.post('/chatbot/message', payload),
  getHistory: (sessionToken) => axiosClient.get(`/chatbot/history/${sessionToken}`),
}
