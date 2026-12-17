import { createRouter, createWebHistory } from "vue-router";

// Page components
import Dashboard from "../views/Dashboard.vue";
import Products from "../views/Products.vue";

const Placeholder = {
    template: '<div class="content-panel"><h2>Page coming soon</h2></div>',
};

const routes = [
    {
        path: "/",
        redirect: "/dashboard",
    },
    {
        path: "/dashboard",
        name: "Dashboard",
        component: Dashboard,
    },
    {
        path: "/products",
        name: "Products",
        component: Products,
    },
    {
        path: "/sales",
        name: "Sales",
        component: Placeholder,
    },
    {
        path: "/inventory",
        name: "Inventory",
        component: Placeholder,
    },
    {
        path: "/customers",
        name: "Customers",
        component: Placeholder,
    },
    {
        path: "/suppliers",
        name: "Suppliers",
        component: Placeholder,
    },
    {
        path: "/purchases",
        name: "Purchases",
        component: Placeholder,
    },
    {
        path: "/reports",
        name: "Reports",
        component: Placeholder,
    },
    {
        path: "/settings",
        name: "Settings",
        component: Placeholder,
    },
    {
        path: "/:pathMatch(.*)*",
        redirect: "/dashboard",
    },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;
