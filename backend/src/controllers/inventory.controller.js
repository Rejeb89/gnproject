const prisma = require('../config/prisma');
exports.getTransactions = async (req, res) => {
  try { res.json(await prisma.transaction.findMany({ orderBy: { date: 'desc' } })); }
  catch (error) { res.status(500).json({ message: error.message }); }
};
exports.addTransaction = async (req, res) => {
  try { res.status(201).json(await prisma.transaction.create({ data: req.body })); }
  catch (error) { res.status(400).json({ message: error.message }); }
};
exports.getDefinitions = async (req, res) => {
  try { res.json(await prisma.equipmentDefinition.findMany()); }
  catch (error) { res.status(500).json({ message: error.message }); }
};
exports.getSettings = async (req, res) => {
  try {
    const definitions = await prisma.equipmentDefinition.findMany();
    const settings = {};
    definitions.forEach(def => { if (def.defaultLowStockThreshold) settings[def.name] = { lowStockThreshold: def.defaultLowStockThreshold }; });
    res.json(settings);
  } catch (error) { res.status(500).json({ message: error.message }); }
};
exports.getNotifications = async (req, res) => {
  try { res.json(await prisma.appNotification.findMany({ orderBy: { timestamp: 'desc' }, take: 50 })); }
  catch (error) { res.status(500).json({ message: error.message }); }
};
exports.addNotification = async (req, res) => {
  try { res.status(201).json(await prisma.appNotification.create({ data: req.body })); }
  catch (error) { res.status(400).json({ message: error.message }); }
};
exports.markAsRead = async (req, res) => {
  try { await prisma.appNotification.update({ where: { id: req.params.id }, data: { isRead: true } }); res.json({ success: true }); }
  catch (error) { res.status(400).json({ message: error.message }); }
};
exports.markAllAsRead = async (req, res) => {
  try { await prisma.appNotification.updateMany({ data: { isRead: true } }); res.json({ success: true }); }
  catch (error) { res.status(500).json({ message: error.message }); }
};
exports.clearNotifications = async (req, res) => {
  try { await prisma.appNotification.deleteMany(); res.json({ success: true }); }
  catch (error) { res.status(500).json({ message: error.message }); }
};
exports.getEvents = async (req, res) => {
  try { res.json(await prisma.calendarEvent.findMany({ orderBy: { date: 'asc' } })); }
  catch (error) { res.status(500).json({ message: error.message }); }
};
