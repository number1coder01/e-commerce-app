import Order from '../models/Order.js';
import Cart from '../models/Cart.js';
import Product from '../models/product.js';

export const placeOrder = async (req, res) => {
  try {
    const { userId, address, paymentMethod = 'COD' } = req.body;

    const cart = await Cart.findOne({ userId }).populate('items.productId');
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    const orderItems = cart.items.map((item) => ({
      productId: item.productId._id,
      quantity: item.quantity,
      price: item.productId.price,
    }));

    const totalAmount = orderItems.reduce((total, item) => total + item.price * item.quantity, 0);

    for (const item of cart.items) {
      await Product.findByIdAndUpdate(item.productId._id, { $inc: { stock: -item.quantity } });
    }

    const initialStatus = paymentMethod === 'Razorpay' ? 'Pending Payment' : 'Placed';

    const order = await Order.create({
      userId,
      items: orderItems,
      address,
      totalAmount,
      paymentMethod,
      status: initialStatus,
    });

    await Cart.findOneAndUpdate({ userId }, { items: [] });

    res.status(201).json({ message: 'Order placed successfully', orderId: order._id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch orders' });
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const allowedStatuses = ['Pending Payment', 'Paid', 'Placed', 'Shipped', 'Delivered'];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status value' });
    }

    const order = await Order.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json({ message: 'Order status updated successfully', order });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to update order status' });
  }
};

export const getOrderAnalytics = async (req, res) => {
  try {
    const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

    const salesByDay = await Order.aggregate([
      { $match: { createdAt: { $gte: since } } },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
          totalSales: { $sum: '$totalAmount' },
          ordersCount: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    const analyticsMap = salesByDay.reduce((acc, item) => {
      acc[item._id] = item;
      return acc;
    }, {});

    const chartData = [];
    for (let i = 29; i >= 0; i -= 1) {
      const date = new Date(Date.now() - i * 24 * 60 * 60 * 1000);
      const dateKey = date.toISOString().slice(0, 10);
      const entry = analyticsMap[dateKey] || { totalSales: 0, ordersCount: 0 };
      chartData.push({ date: dateKey, sales: entry.totalSales, orders: entry.ordersCount });
    }

    const totalRevenue = chartData.reduce((sum, item) => sum + item.sales, 0);
    const ordersCount = chartData.reduce((sum, item) => sum + item.orders, 0);
    const lowStockCount = await Product.countDocuments({ stock: { $lte: 5 } });

    res.json({
      totalRevenue,
      ordersCount,
      lowStockCount,
      salesByDay: chartData,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch analytics' });
  }
};

export const getUserOrders = async (req, res) => {
  try {
    const userId = req.user.id;
    const orders = await Order.find({ userId }).sort({ createdAt: -1 }).populate('items.productId');
    res.json(orders);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch user orders' });
  }
};