function OrdersTable({ orders }) {
  return (
    <table border="1" cellPadding="6" cellSpacing="0">
      <thead>
        <tr>
          <th>Order ID</th>
          <th>Customer</th>
          <th>Phone</th>
          <th>Product</th>
          <th>Amount</th>
          <th>Payment Status</th>
          <th>Order Status</th>
          <th>Created Time</th>
        </tr>
      </thead>
      <tbody>
        {orders.map((o) => (
          <tr key={o._id}>
            <td>{o.orderId}</td>
            <td>{o.customerName}</td>
            <td>{o.phone}</td>
            <td>{o.productName}</td>
            <td>{o.amount}</td>
            <td>{o.paymentStatus}</td>
            <td>{o.orderStatus}</td>
            <td>{new Date(o.createdAt).toLocaleString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default OrdersTable;