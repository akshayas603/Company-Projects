
import {
  Users,
  ShieldCheck,
  ShieldX,
  Contact,
  Activity
} from "lucide-react";

import "./Dashboard.css";

function Dashboard({ employees }) {

  const totalEmployees = employees.length;

  const allowedEmployees = employees.filter(
    (employee) => employee.accessStatus === "ALLOWED"
  ).length;

  const deniedEmployees = employees.filter(
    (employee) => employee.accessStatus === "NOT_ALLOWED"
  ).length;

  const registeredRfid = employees.filter(
    (employee) =>
      employee.rfidNumber &&
      employee.rfidNumber.trim() !== ""
  ).length;

  const stats = [
    {
      title: "Total Employees",
      value: totalEmployees,
      description: "Registered employees",
      icon: Users,
      color: "blue"
    },
    {
      title: "Allowed Access",
      value: allowedEmployees,
      description: "Employees with access",
      icon: ShieldCheck,
      color: "green"
    },
    {
      title: "Not Allowed",
      value: deniedEmployees,
      description: "Access restricted",
      icon: ShieldX,
      color: "red"
    },
    {
      title: "Registered RFID Cards",
      value: registeredRfid,
      description: "Registered RFID cards",
      icon: Contact,
      color: "purple"
    }
  ];

  return (
    <div className="dashboard">

      <div className="page-heading">

        <div>
          <h1>Dashboard Overview</h1>

          <p>
            Monitor employee records and door access permissions.
          </p>
        </div>

        <div className="system-status">
          <span className="status-dot"></span>
          Demo System Active
        </div>

      </div>

      <div className="stats-grid">

        {stats.map((stat) => {

          const Icon = stat.icon;

          return (
            <div className="stat-card" key={stat.title}>

              <div className="stat-top">

                <span>{stat.title}</span>

                <div className={`stat-icon ${stat.color}`}>
                  <Icon size={22} />
                </div>

              </div>

              <h2>{stat.value}</h2>

              <p>{stat.description}</p>

            </div>
          );

        })}

      </div>

      <div className="dashboard-information">

        <div className="information-header">

          <div className="information-icon">
            <Activity size={21} />
          </div>

          <div>
            <h3>Access Management System</h3>
            <p>Employee door access administration</p>
          </div>

        </div>

        <div className="information-content">

          <h2>Welcome to DoorSecure</h2>

          <p>
            Manage employee information, registered RFID cards,
            device details and door access permissions from
            one centralized administration panel.
          </p>

          <p>
            Currently managing {totalEmployees} employees,
            with {allowedEmployees} employees permitted to access
            registered doors.
          </p>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;
