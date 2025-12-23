/**
=========================================================
* Material Dashboard 2 React - v2.2.0
=========================================================

* Product Page: https://www.creative-tim.com/product/material-dashboard-react
* Copyright 2023 Creative Tim (https://www.creative-tim.com)

Coded by www.creative-tim.com

 =========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
*/

/** 
  All of the routes for the Material Dashboard 2 React are added here,
  You can add a new route, customize the routes and delete the routes here.

  Once you add a new route on this file it will be visible automatically on
  the Sidenav.

  For adding a new route you can follow the existing routes in the routes array.
  1. The `type` key with the `collapse` value is used for a route.
  2. The `type` key with the `title` value is used for a title inside the Sidenav. 
  3. The `type` key with the `divider` value is used for a divider between Sidenav items.
  4. The `name` key is used for the name of the route on the Sidenav.
  5. The `key` key is used for the key of the route (It will help you with the key prop inside a loop).
  6. The `icon` key is used for the icon of the route on the Sidenav, you have to add a node.
  7. The `collapse` key is used for making a collapsible item on the Sidenav that has other routes
  inside (nested routes), you need to pass the nested routes inside an array as a value for the `collapse` key.
  8. The `route` key is used to store the route location which is used for the react router.
  9. The `href` key is used to store the external links location.
  10. The `title` key is only for the item with the type of `title` and its used for the title text on the Sidenav.
  10. The `component` key is used to store the component of its route.
*/

// Material Dashboard 2 React layouts
import Dashboard from "layouts/dashboard";
import Tables from "layouts/tables";
import Billing from "layouts/billing";
import RTL from "layouts/rtl";
import Notifications from "layouts/notifications";
import Profile from "layouts/profile";
import SignIn from "layouts/authentication/sign-in";
import SignUp from "layouts/authentication/sign-up";

import IOTDashboard from "IOT/dashboard";
import IOTSignIn from "IOT/authentication/sign-in";
import IOTSignUp from "IOT/authentication/sign-up";

import IOTTablesDht from "IOT/tables/SensorDht";
import IOTTablesLdr from "IOT/tables/SensorLdr";
import IOTTablesSoil from "IOT/tables/SensorSoil";
import IOTTablesServo from "IOT/tables/StateServo";
import IOTTablesPompa from "IOT/tables/StatePompa";
import IOTTablesLed from "IOT/tables/StateLed";
import IOTTablesSystem from "IOT/tables/SystemState";
import IOTTablesLux from "IOT/tables/ThresholdLux";
import IOTTablesTemp from "IOT/tables/ThresholdTemperature";
import IOTTablesMoist from "IOT/tables/ThresholdMoisture";
import IOTTablesUser from "IOT/tables/User";

// @mui icons
import Icon from "@mui/material/Icon";

const routes = [
  {
    type: "collapse",
    name: "IOT-Dashboard",
    key: "iot-dashboard",
    icon: <Icon fontSize="small">dashboard</Icon>,
    route: "/iot-dashboard",
    component: <IOTDashboard />,
  },
  {
    type: "collapse",
    name: "IOT-Tables-Dht",
    key: "iot-tables-dht",
    icon: <Icon fontSize="small">table_view</Icon>,
    route: "/iot-tables-dht",
    component: <IOTTablesDht />,
  },
  {
    type: "collapse",
    name: "IOT-Tables-Ldr",
    key: "iot-tables-ldr",
    icon: <Icon fontSize="small">table_view</Icon>,
    route: "/iot-tables-ldr",
    component: <IOTTablesLdr />,
  },
  {
    type: "collapse",
    name: "IOT-Tables-Soil",
    key: "iot-tables-soil",
    icon: <Icon fontSize="small">table_view</Icon>,
    route: "/iot-tables-soil",
    component: <IOTTablesSoil />,
  },
  {
    type: "collapse",
    name: "IOT-Tables-Servo",
    key: "iot-tables-servo",
    icon: <Icon fontSize="small">table_view</Icon>,
    route: "/iot-tables-servo",
    component: <IOTTablesServo />,
  },
  {
    type: "collapse",
    name: "IOT-Tables-Led",
    key: "iot-tables-led",
    icon: <Icon fontSize="small">table_view</Icon>,
    route: "/iot-tables-led",
    component: <IOTTablesLed />,
  },
  {
    type: "collapse",
    name: "IOT-Tables-Pompa",
    key: "iot-tables-pompa",
    icon: <Icon fontSize="small">table_view</Icon>,
    route: "/iot-tables-pompa",
    component: <IOTTablesPompa />,
  },
  {
    type: "collapse",
    name: "IOT-Tables-System",
    key: "iot-tables-system",
    icon: <Icon fontSize="small">table_view</Icon>,
    route: "/iot-tables-system",
    component: <IOTTablesSystem />,
  },
  {
    type: "collapse",
    name: "IOT-Tables-Temperature",
    key: "iot-tables-temperture",
    icon: <Icon fontSize="small">table_view</Icon>,
    route: "/iot-tables-temperature",
    component: <IOTTablesTemp />,
  },
  {
    type: "collapse",
    name: "IOT-Tables-Lux",
    key: "iot-tables-lux",
    icon: <Icon fontSize="small">table_view</Icon>,
    route: "/iot-tables-lux",
    component: <IOTTablesLux />,
  },
  {
    type: "collapse",
    name: "IOT-Tables-Moisture",
    key: "iot-tables-moisture",
    icon: <Icon fontSize="small">table_view</Icon>,
    route: "/iot-tables-moisture",
    component: <IOTTablesMoist />,
  },
  {
    type: "collapse",
    name: "IOT-Tables-User",
    key: "iot-tables-user",
    icon: <Icon fontSize="small">table_view</Icon>,
    route: "/iot-tables-user",
    component: <IOTTablesUser />,
  },
  {
    type: "collapse",
    name: "IOT-Sign In",
    key: "iot-sign-in",
    icon: <Icon fontSize="small">login</Icon>,
    route: "/iot-authentication/sign-in",
    component: <IOTSignIn />,
  },
  {
    route: "/iot-authentication/sign-up",
    component: <IOTSignUp />,
  },
];

export default routes;
