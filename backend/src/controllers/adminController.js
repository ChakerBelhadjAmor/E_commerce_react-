const db = require('../db');

exports.getDashboard = async (req, res) => {
  try {
    const [revenue, orderCounts, productCount, userCount, lowStock] = await Promise.all([
      db.query("SELECT COALESCE(SUM(total_amount), 0) AS total_revenue FROM orders WHERE status != 'cancelled'"),
      db.query(`
        SELECT status, COUNT(*) AS count FROM orders GROUP BY status
      `),
      db.query('SELECT COUNT(*) FROM products'),
      db.query('SELECT COUNT(*) FROM users'),
      db.query('SELECT id, name, stock_quantity FROM products WHERE stock_quantity < 10 ORDER BY stock_quantity'),
    ]);

    res.json({
      total_revenue: parseFloat(revenue.rows[0].total_revenue),
      order_counts: orderCounts.rows,
      total_products: parseInt(productCount.rows[0].count),
      total_users: parseInt(userCount.rows[0].count),
      low_stock_products: lowStock.rows,
    });
  } catch (err) {
    console.error('Dashboard error:', err);
    res.status(500).json({ error: 'Failed to fetch dashboard data' });
  }
};

exports.getAllOrders = async (req, res) => {
  try {
    const result = await db.query(
      `SELECT o.*, u.name AS user_name, u.email AS user_email,
        COALESCE(json_agg(json_build_object(
          'id', oi.id, 'product_id', oi.product_id, 'quantity', oi.quantity,
          'unit_price', oi.unit_price, 'product_name', p.name
        )) FILTER (WHERE oi.id IS NOT NULL), '[]') AS items
      FROM orders o
      JOIN users u ON o.user_id = u.id
      LEFT JOIN order_items oi ON oi.order_id = o.id
      LEFT JOIN products p ON p.id = oi.product_id
      GROUP BY o.id, u.name, u.email
      ORDER BY o.created_at DESC`
    );
    res.json(result.rows);
  } catch (err) {
    console.error('Get all orders error:', err);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
};
