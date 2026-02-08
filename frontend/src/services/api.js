const API_BASE_URL = '/api';
async function apiFetch(endpoint, options = {}) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options.headers },
  });
  if (!response.ok) throw new Error('API request failed');
  return response.json();
}
export const getTransactions = () => apiFetch('/inventory/transactions');
export const getEquipmentSettings = () => apiFetch('/inventory/settings');
export const getCalendarEvents = () => apiFetch('/inventory/events');
export const getNotifications = () => apiFetch('/inventory/notifications');
export const addNotification = (n) => apiFetch('/inventory/notifications', { method: 'POST', body: JSON.stringify(n) });
export const markNotificationAsRead = (id) => apiFetch(`/inventory/notifications/${id}/read`, { method: 'POST' });
export const markAllNotificationsAsRead = () => apiFetch('/inventory/notifications/read-all', { method: 'POST' });
export const clearAllNotifications = () => apiFetch('/inventory/notifications', { method: 'DELETE' });

export function calculateStock(transactions) {
  const stockMap = new Map();
  transactions.forEach(tx => {
    const key = `${tx.equipmentName}-${tx.category || 'N/A'}`;
    const qty = stockMap.get(key) || 0;
    stockMap.set(key, tx.type === 'receive' ? qty + tx.quantity : qty - tx.quantity);
  });
  return Array.from(stockMap.entries()).map(([key, quantity]) => {
    const [name, category] = key.split('-');
    return { name, category: category === 'N/A' ? undefined : category, quantity };
  });
}
