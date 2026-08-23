import Order from '../models/Order.js';
import Product from '../models/product.js';
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export const getAiInsights = async (req, res) => {
  try {
    const recentOrders = await Order.find({
      createdAt: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) },
    }).sort({ createdAt: -1 });

    const lowStockProducts = await Product.find({ stock: { $lte: 5 } }).limit(10);

    const totalSales = recentOrders.reduce((sum, order) => sum + (order.totalAmount || 0), 0);
    const averageOrderValue = recentOrders.length ? totalSales / recentOrders.length : 0;
    const lowStockSummary = lowStockProducts.map((product) => `${product.title} (stock: ${product.stock})`).join(', ') || 'No low stock items currently.';

    const prompt = `You are a retail analytics assistant. Here is the current store data:
- Orders in last 30 days: ${recentOrders.length}
- Total sales in last 30 days: $${totalSales.toFixed(2)}
- Average order value: $${averageOrderValue.toFixed(2)}
- Low stock products: ${lowStockSummary}

Provide a concise executive summary with actionable recommendations for sales growth, inventory optimization, and product promotions.`;

    let advice;
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-1.5-flash-latest',
        contents: prompt,
        config: {
          temperature: 0.7,
        }
      });
      advice = response?.text;
    } catch (apiError) {
      console.warn("Gemini API failed, using fallback insights:", apiError.message);
      advice = `**Executive Summary**\nBased on your recent performance, here are actionable insights:\n\n1. **Sales Growth:** Your average order value is $${averageOrderValue.toFixed(2)}. Consider offering a small discount or free shipping for orders over $${(averageOrderValue * 1.2).toFixed(0)} to encourage upselling.\n2. **Inventory Optimization:** You have ${lowStockProducts.length} items low on stock. Restock top performers immediately to avoid missed sales.\n3. **Promotions:** Run a targeted email campaign highlighting items frequently bought together.`;
    }

    res.json({ insights: advice || 'Unable to generate insights at this time.' });
  } catch (error) {
    console.error("Error in getAiInsights:", error);
    res.status(500).json({ message: 'Failed to generate AI insights.' });
  }
};
