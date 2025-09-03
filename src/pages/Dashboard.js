// src/Dashboard.js
import React from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Table,
  ListGroup,
  Badge,
  ProgressBar,
} from "react-bootstrap";
import { Line, Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

const Dashboard = () => {
  // Line Chart Data
  const lineData = {
    labels: ["January", "February", "March", "April", "May", "June", "July"],
    datasets: [
      {
        label: "Latest Hits",
        data: [30, 60, 40, 70, 50, 90, 70],
        fill: false,
        borderColor: "aqua",
      },
      {
        label: "Popular Hits",
        data: [20, 40, 30, 60, 70, 50, 80],
        fill: false,
        borderColor: "purple",
      },
      {
        label: "Featured",
        data: [10, 30, 50, 40, 80, 60, 70],
        fill: false,
        borderColor: "pink",
      },
    ],
  };

  // Bar Chart Data
  const barData = {
    labels: ["Red", "Aqua", "Green", "Yellow", "Purple", "Orange", "Blue"],
    datasets: [
      {
        label: "# of Hits",
        data: [40, 20, 60, 30, 70, 50, 60],
        backgroundColor: [
          "red",
          "aqua",
          "green",
          "yellow",
          "purple",
          "orange",
          "blue",
        ],
      },
    ],
  };

  // Pie Chart Data
  const pieData = {
    labels: ["Used Storage", "System Storage", "Available Storage"],
    datasets: [
      {
        label: "Storage",
        data: [12.9, 6.1, 9.1],
        backgroundColor: ["#FF6384", "#36A2EB", "#FFCE56"],
      },
    ],
  };

  const notifications = [
    {
      name: "Jessica",
      message: "sent you new product updates. Check new orders.",
      time: "6h ago",
    },
    {
      name: "Oliver Too",
      message: "sent you existing product update. Read more reports.",
      time: "6h ago",
    },
    {
      name: "Victoria",
      message: "sent you order updates. Read order information.",
      time: "6h ago",
    },
  ];

  const orders = [
    {
      id: "#122349",
      status: "Moving",
      operator: "Oliver Tree",
      location: "London, UK",
      distance: "485 km",
      start: "15:00, 12 NOV 2018",
      due: "09:00, 18 NOV 2018",
    },
    {
      id: "#122348",
      status: "Pending",
      operator: "Jacob Miller",
      location: "London, UK",
      distance: "360 km",
      start: "11:30, 10 NOV 2018",
      due: "04:00, 14 NOV 2018",
    },
    {
      id: "#122347",
      status: "Cancelled",
      operator: "George Wilson",
      location: "London, UK",
      distance: "340 km",
      start: "12:00, 12 NOV 2018",
      due: "09:00, 14 NOV 2018",
    },
    {
      id: "#122346",
      status: "Moving",
      operator: "William Aung",
      location: "London, UK",
      distance: "218 km",
      start: "15:00, 10 NOV 2018",
      due: "09:00, 14 NOV 2018",
    },
  ];

  return (
    <Container
      fluid
      className=" text-white p-4"
      style={{ minHeight: "100vh", backgroundColor: "#496076" }}
    >
      <h2 className="">Dashboard</h2>

      <Row className="mb-4">
        <Col md={6}>
          <Card bg="secondary" text="white" className="mb-3">
            <Card.Body>
              <Card.Title>Latest Hits</Card.Title>
              <Line data={lineData} />
            </Card.Body>
          </Card>
        </Col>
        <Col md={6}>
          <Card bg="secondary" text="white" className="mb-3">
            <Card.Body>
              <Card.Title>Performance</Card.Title>
              <Bar data={barData} />
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={6}>
          <Card bg="secondary" text="white" className="mb-3">
            <Card.Body>
              <Card.Title>Storage Information</Card.Title>
              <Pie data={pieData} />
            </Card.Body>
          </Card>
        </Col>
        <Col md={6}>
          <Card bg="secondary" text="white" className="mb-3">
            <Card.Body>
              <Card.Title>Notification List</Card.Title>
              <ListGroup variant="flush">
                {notifications.map((note, idx) => (
                  <ListGroup.Item key={idx} className="bg-dark text-white">
                    <strong>{note.name}</strong> and others {note.message}
                    <div className="text-muted">{note.time}</div>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col>
          <Card bg="secondary" text="white">
            <Card.Body>
              <Card.Title>Orders List</Card.Title>
              <Table striped bordered hover variant="dark" responsive>
                <thead>
                  <tr>
                    <th>ORDER NO.</th>
                    <th>STATUS</th>
                    <th>OPERATORS</th>
                    <th>LOCATION</th>
                    <th>DISTANCE</th>
                    <th>START DATE</th>
                    <th>EST DELIVERY DUE</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order, idx) => (
                    <tr key={idx}>
                      <td>{order.id}</td>
                      <td>
                        <Badge
                          bg={
                            order.status === "Moving"
                              ? "success"
                              : order.status === "Pending"
                              ? "warning"
                              : "danger"
                          }
                        >
                          {order.status}
                        </Badge>
                      </td>
                      <td>{order.operator}</td>
                      <td>{order.location}</td>
                      <td>{order.distance}</td>
                      <td>{order.start}</td>
                      <td>{order.due}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Dashboard;
