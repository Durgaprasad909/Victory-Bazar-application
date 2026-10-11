import React, { useState } from "react";
import { Download } from "lucide-react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import "./TakenOrders.css";

function TakenOrders() {
    const [orders, setOrders] = useState([
        {
            id: "VB1001",
            date: "10 Aug 2026, 06:30 PM",
            customer: {
                name: "Prasad",
                phone: "9876543210",
                email: "prasad@gmail.com",
                address: "Door No. 12-34, Main Road, Amalapuram, Konaseema, Andhra Pradesh - 533201"
            },
            items: [
                { name: "Dairy Milk Chocolate", quantity: 2, price: 100 },
                { name: "Good Day Biscuits", quantity: 3, price: 50 },
                { name: "Milk 1L", quantity: 2, price: 60 }
            ],
            subtotal: 470,
            deliveryCharge: 40,
            totalAmount: 510,
            payment: "UPI",
            upiId: "prasad@oksbi",
            status: "Accepted",
            downloadable: true
        },
        {
            id: "VB1002",
            date: "10 Aug 2026, 05:45 PM",
            customer: {
                name: "Rahul Kumar",
                phone: "9123456780",
                email: "rahul@gmail.com",
                address: "Flat 204, Green Residency, Kakinada, Andhra Pradesh - 533001"
            },
            items: [],
            subtotal: 0,
            deliveryCharge: 0,
            totalAmount: 0,
            payment: "Cash on Delivery",
            upiId: "",
            status: "Selected",
            downloadable: false
        },
        {
            id: "VB1003",
            date: "10 Aug 2026, 04:20 PM",
            customer: {
                name: "Suresh",
                phone: "9988776655",
                email: "suresh@gmail.com",
                address: "Main Road, Rajahmundry, Andhra Pradesh - 533101"
            },
            items: [],
            subtotal: 0,
            deliveryCharge: 0,
            totalAmount: 0,
            payment: "UPI",
            upiId: "suresh@ybl",
            status: "Shipped",
            downloadable: false
        },
        {
            id: "VB1004",
            date: "10 Aug 2026, 03:15 PM",
            customer: {
                name: "Anil",
                phone: "9012345678",
                email: "anil@gmail.com",
                address: "Market Road, Amalapuram, Andhra Pradesh - 533201"
            },
            items: [],
            subtotal: 0,
            deliveryCharge: 0,
            totalAmount: 0,
            payment: "Cash on Delivery",
            upiId: "",
            status: "Delivered",
            downloadable: false
        }
    ]);

    const handleStatusChange = (orderId, newStatus) => {
        setOrders(previousOrders =>
            previousOrders.map(order =>
                order.id === orderId
                    ? { ...order, status: newStatus }
                    : order
            )
        );
    };

    const handleDownload = order => {
        if (!order.downloadable) {
            return;
        }

        const pdf = new jsPDF({
            orientation: "portrait",
            unit: "pt",
            format: [576, 900]
        });

        const pageWidth = 576;
        const margin = 30;
        let y = 35;

        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(22);
        pdf.text("VICTORY BAZAR", pageWidth / 2, y, {
            align: "center"
        });

        y += 18;
        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(10);
        pdf.text("ONLINE GROCERY DELIVERY", pageWidth / 2, y, {
            align: "center"
        });

        y += 15;
        pdf.line(margin, y, pageWidth - margin, y);
        y += 25;

        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(14);
        pdf.text("ORDER INFORMATION", margin, y);

        y += 20;
        pdf.setFontSize(10);

        pdf.setFont("helvetica", "bold");
        pdf.text("Order ID:", margin, y);
        pdf.setFont("helvetica", "normal");
        pdf.text(order.id, 120, y);

        y += 17;
        pdf.setFont("helvetica", "bold");
        pdf.text("Order Date:", margin, y);
        pdf.setFont("helvetica", "normal");
        pdf.text(order.date, 120, y);

        y += 17;
        pdf.setFont("helvetica", "bold");
        pdf.text("Payment:", margin, y);
        pdf.setFont("helvetica", "normal");
        pdf.text(order.payment, 120, y);

        y += 17;

        if (order.payment === "UPI") {
            pdf.setFont("helvetica", "bold");
            pdf.text("UPI ID:", margin, y);
            pdf.setFont("helvetica", "normal");
            pdf.text(order.upiId, 120, y);
            y += 17;
        }

        y += 10;
        pdf.line(margin, y, pageWidth - margin, y);
        y += 25;

        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(14);
        pdf.text("DELIVER TO", margin, y);

        y += 22;
        pdf.setFontSize(11);
        pdf.text(order.customer.name, margin, y);

        y += 17;
        pdf.setFont("helvetica", "normal");
        pdf.text(`Phone: ${order.customer.phone}`, margin, y);

        y += 17;
        pdf.text(`Email: ${order.customer.email}`, margin, y);

        y += 22;
        pdf.setFont("helvetica", "bold");
        pdf.text("Delivery Address:", margin, y);

        y += 16;
        pdf.setFont("helvetica", "normal");

        const addressLines = pdf.splitTextToSize(
            order.customer.address,
            pageWidth - margin * 2
        );

        pdf.text(addressLines, margin, y);
        y += addressLines.length * 14;

        y += 20;
        pdf.line(margin, y, pageWidth - margin, y);
        y += 25;

        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(14);
        pdf.text("ITEMS ORDERED", margin, y);

        const itemRows = order.items.map((item, index) => [
            index + 1,
            item.name,
            item.quantity,
            `${item.price}`,
            `${item.price * item.quantity}`
        ]);

        autoTable(pdf, {
            startY: y + 10,
            margin: {
                left: margin,
                right: margin
            },
            head: [["#", "Item", "Qty", "Price", "Total"]],
            body: itemRows,
            theme: "grid",
            styles: {
                font: "helvetica",
                fontSize: 9,
                cellPadding: 6,
                textColor: [40, 40, 40]
            },
            headStyles: {
                fontStyle: "bold",
                textColor: [0, 0, 0]
            },
            columnStyles: {
                0: { cellWidth: 25 },
                1: { cellWidth: 270 },
                2: { cellWidth: 45 },
                3: { cellWidth: 70 },
                4: { cellWidth: 80 }
            }
        });

        y = pdf.lastAutoTable.finalY + 25;

        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(10);

        pdf.text("Subtotal:", 380, y);
        pdf.text(`${order.subtotal}`, 540, y, {
            align: "right"
        });

        y += 17;
        pdf.text("Delivery Charge:", 380, y);
        pdf.text(`${order.deliveryCharge}`, 540, y, {
            align: "right"
        });

        y += 10;
        pdf.line(370, y, 540, y);
        y += 22;

        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(13);

        pdf.text("TOTAL:", 380, y);
        pdf.text(`${order.totalAmount}`, 540, y, {
            align: "right"
        });

        y += 35;
        pdf.line(margin, y, pageWidth - margin, y);
        y += 25;

        pdf.setFontSize(10);
        pdf.text(
            "Thank you for shopping with Victory Bazar!",
            pageWidth / 2,
            y,
            {
                align: "center"
            }
        );

        y += 16;
        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(8);

        pdf.text(
            "This is a computer-generated delivery document.",
            pageWidth / 2,
            y,
            {
                align: "center"
            }
        );

        pdf.save(`Victory-Bazar-${order.id}.pdf`);
    };

    return (
        <div className="taken-orders">
            <div className="orders-title">
                <h2>Taken Orders</h2>
                <p>View and manage customer orders</p>
            </div>

            <div className="orders-card">
                <table className="orders-table">
                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>Date & Time</th>
                            <th>Total Amount</th>
                            <th>Payment</th>
                            <th>Status</th>
                            <th>Download</th>
                        </tr>
                    </thead>

                    <tbody>
                        {orders.map(order => (
                            <tr key={order.id}>
                                <td className="order-id">
                                    {order.id}
                                </td>

                                <td>
                                    {order.date}
                                </td>

                                <td className="amount">
                                    ₹{order.totalAmount}
                                </td>

                                <td>
                                    {order.payment}

                                    {order.payment === "UPI" && (
                                        <div className="upi-id">
                                            {order.upiId}
                                        </div>
                                    )}
                                </td>

                                <td>
                                    <select
                                        value={order.status}
                                        onChange={e =>
                                            handleStatusChange(
                                                order.id,
                                                e.target.value
                                            )
                                        }
                                        className={`status-select ${order.status.toLowerCase()}`}
                                    >
                                        <option value="Accepted">
                                            Accepted
                                        </option>

                                        <option value="Selected">
                                            Selected
                                        </option>

                                        <option value="Shipped">
                                            Shipped
                                        </option>

                                        <option value="Delivered">
                                            Delivered
                                        </option>
                                    </select>
                                </td>

                                <td>
                                    <button
                                        className="download-button"
                                        onClick={() =>
                                            handleDownload(order)
                                        }
                                    >
                                        <Download size={16} />
                                        Download
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default TakenOrders;