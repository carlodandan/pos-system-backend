// routes/sheets.js
import express from 'express';
import { google } from 'googleapis';
import { authenticateUser } from './auth.js';

const router = express.Router();

// Apply authentication to all routes
router.use(authenticateUser);

// GET — Products
router.get('/products', async (req, res) => {
  try {
    const api = google.sheets({ version: 'v4', auth: req.user.userAuth });

    const response = await api.spreadsheets.values.get({
      spreadsheetId: req.user.spreadsheetId,
      range: "Products!A2:J",
    });

    const rows = response.data.values || [];

    const products = rows.map(row => ({
      id: row[0] || "",
      name: row[1] || "",
      sku: row[2] || "",
      category: row[3] || "",
      price: parseFloat(row[4]) || 0,
      cost: parseFloat(row[5]) || 0,
      stock: parseInt(row[6]) || 0,
      supplier: row[7] || "",
      createdAt: row[8] || "",
      updatedAt: row[9] || "",
    }));

    res.json(products);

  } catch (err) {
    console.error("Fetch Products Error:", err);
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

// POST — Add product
router.post('/products', async (req, res) => {
  try {
    const api = google.sheets({ version: 'v4', auth: req.user.userAuth });

    const id = `PROD_${req.body.sku}`;
    const now = new Date().toISOString();

    const product = [
      id,
      req.body.name,
      req.body.sku,
      req.body.category,
      req.body.price.toString(),
      req.body.cost.toString(),
      req.body.stock.toString(),
      req.body.supplier,
      now,
      now
    ];

    await api.spreadsheets.values.append({
      spreadsheetId: req.user.spreadsheetId,
      range: "Products!A2:J2",
      valueInputOption: "RAW",
      requestBody: { values: [product] }
    });

    res.json({ success: true, id });

  } catch (err) {
    console.error("Add Product Error:", err);
    res.status(500).json({ error: "Failed to add product" });
  }
});

// PUT — Update product
router.put('/products/:id', async (req, res) => {
  try {
    const api = google.sheets({ version: 'v4', auth: req.user.userAuth });

    const response = await api.spreadsheets.values.get({
      spreadsheetId: req.user.spreadsheetId,
      range: "Products!A2:J",
    });

    const rows = response.data.values || [];
    const index = rows.findIndex(r => r[0] === req.params.id);

    if (index === -1) return res.status(404).json({ error: "Product not found" });

    const rowNum = index + 2;

    const updated = [
      req.params.id,
      req.body.name,
      req.body.sku,
      req.body.category,
      req.body.price.toString(),
      req.body.cost.toString(),
      req.body.stock.toString(),
      req.body.supplier,
      rows[index][8],
      new Date().toISOString()
    ];

    await api.spreadsheets.values.update({
      spreadsheetId: req.user.spreadsheetId,
      range: `Products!A${rowNum}:J${rowNum}`,
      valueInputOption: "RAW",
      requestBody: { values: [updated] }
    });

    res.json({ success: true });

  } catch (err) {
    console.error("Update Product Error:", err);
    res.status(500).json({ error: "Failed to update product" });
  }
});

// GET — Sales
router.get('/sales', async (req, res) => {
  try {
    const api = google.sheets({ version: 'v4', auth: req.user.userAuth });

    const response = await api.spreadsheets.values.get({
      spreadsheetId: req.user.spreadsheetId,
      range: "Sales!A2:M",
    });

    const rows = response.data.values || [];

    const sales = rows.map(row => ({
      id: row[0] || "",
      invoiceNumber: row[1] || "",
      items: JSON.parse(row[2] || "[]"),
      subtotal: parseFloat(row[3]) || 0,
      tax: parseFloat(row[4]) || 0,
      discount: parseFloat(row[5]) || 0,
      total: parseFloat(row[6]) || 0,
      paymentMethod: row[7] || "",
      amountPaid: parseFloat(row[8]) || 0,
      change: parseFloat(row[9]) || 0,
      cashier: row[10] || "",
      customer: row[11] || "",
      createdAt: row[12] || "",
    }));

    res.json(sales);

  } catch (err) {
    console.error("Fetch Sales Error:", err);
    res.status(500).json({ error: "Failed to fetch sales" });
  }
});

// POST — Add sale
router.post('/sales', async (req, res) => {
  try {
    const api = google.sheets({ version: 'v4', auth: req.user.userAuth });

    const id = `SALE_${Date.now()}`;

    const sale = [
      id,
      req.body.invoiceNumber,
      JSON.stringify(req.body.items),
      req.body.subtotal.toString(),
      req.body.tax.toString(),
      req.body.discount.toString(),
      req.body.total.toString(),
      req.body.paymentMethod,
      req.body.amountPaid.toString(),
      req.body.change.toString(),
      req.body.cashier,
      req.body.customer || "",
      req.body.createdAt
    ];

    await api.spreadsheets.values.append({
      spreadsheetId: req.user.spreadsheetId,
      range: "Sales!A2:M2",
      valueInputOption: "RAW",
      requestBody: { values: [sale] }
    });

    res.json({ success: true, id });

  } catch (err) {
    console.error("Add Sale Error:", err);
    res.status(500).json({ error: "Failed to add sale" });
  }
});

export { router as sheetsRouter };
